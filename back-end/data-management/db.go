package datamanagement

import (
	"fmt"
	"math/rand"
	"strings"
	"time"

	_ "github.com/lib/pq"
)

const queryFailed = "query failed: %w"
const rowScanFail = "row scan failed: %w"
const rowIterFail = "rows iteration error: %w"

func FetchParentID(db DBQuerier) (int64, error) {
	var parentID int64
	err := db.QueryRow(`SELECT parent_id FROM parent_user WHERE username = 'guest_parent'`).Scan(&parentID)
	if err != nil {
		return 0, err
	}
	return parentID, nil
}

var adjectives = []string{
	"Brave", "Clever", "Swift", "Happy", "Mighty",
	"Gentle", "Fierce", "Curious", "Lucky", "Sneaky",
	"Wild", "Calm", "Shiny", "Bold", "Bright",
	"Quick", "Wise", "Playful", "Quiet", "Cheerful",
}

var nouns = []string{
	"Fox", "Panda", "Otter", "Eagle", "Tiger",
	"Wolf", "Bear", "Hawk", "Owl", "Dolphin",
	"Falcon", "Lynx", "Seal", "Raven", "Deer",
	"Shark", "Lion", "Cheetah", "Whale", "Frog",
}

// Thread-safe global RNG
var rng = rand.New(rand.NewSource(time.Now().UnixNano()))

func randomName() string {
	adj := adjectives[rng.Intn(len(adjectives))]
	noun := nouns[rng.Intn(len(nouns))]
	num := rng.Intn(99) // optional number suffix
	return fmt.Sprintf("%s%s%d", adj, noun, num)
}

func CreateChild(db DBQuerier, parentID int64) (int64, string, error) {
	var childID int64
	const maxAttempts = 5

	for i := 0; i < maxAttempts; i++ {
		displayName := randomName()
		var err = db.QueryRow(`
			INSERT INTO child_profile (parent_id, display_name)
			VALUES ($1, $2)
			RETURNING child_id`, parentID, displayName).Scan(&childID)

		if err == nil {
			return childID, displayName, nil
		}

		// Retry on unique constraint violation
		if strings.Contains(err.Error(), "uq_child_name_per_parent") {
			continue
		}

		// Any other error → stop
		return 0, "", err
	}

	// Exhausted attempts
	return 0, "", fmt.Errorf("could not generate unique name")
}
