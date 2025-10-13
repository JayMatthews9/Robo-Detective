package datamanagement

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"strings"

	"golang.org/x/text/cases"
	"golang.org/x/text/language"
)

func FetchChallengeQuestions(db DBQuerier, challengeID int, module string) ([]GameQuestion, error) {
	query := `
    SELECT
        cq.display_order AS question_order,
        COALESCE(ti.text_content, pi.password_text, ii.content_url) AS content,
        c.points_max,
        COALESCE(
            ti.label_real_ai::text,
            pi.strength_label::text,
            ii.label_real_ai::text
        ) AS answer,
        cq.challenge_id,
        COALESCE(pi.explanation, ti.explanation, ii.explanation) AS explanation,
        COALESCE(pi.tips, ti.tips, ii.tips) AS tips
    FROM challenge_question cq
    JOIN challenge c ON cq.challenge_id = c.challenge_id
    JOIN module m ON c.module_id = m.module_id
    LEFT JOIN text_item ti ON cq.text_item_id = ti.text_item_id
    LEFT JOIN password_item pi ON cq.password_item_id = pi.password_item_id
    LEFT JOIN image_item ii ON cq.image_item_id = ii.image_item_id
    WHERE m.code = $1
      AND c.challenge_id = $2
    ORDER BY cq.display_order;
    `

	rows, err := db.Query(query, module, challengeID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var questions []GameQuestion

	for rows.Next() {
		var q GameQuestion
		var explanation, tipsJSON sql.NullString

		if err := rows.Scan(
			&q.QuestionOrder,
			&q.Content,
			&q.PointsMax,
			&q.Answer,
			&q.ChallengeID,
			&explanation,
			&tipsJSON,
		); err != nil {
			return nil, err
		}

		// Handle explanation
		if explanation.Valid {
			q.Explanation = explanation.String
		}

		// Parse tips JSON string into []Tip
		if tipsJSON.Valid && tipsJSON.String != "" {
			var tips []Tip
			if err := json.Unmarshal([]byte(tipsJSON.String), &tips); err != nil {
				// If parsing fails, set empty array
				q.Tips = []Tip{}
			} else {
				q.Tips = tips
			}
		} else {
			q.Tips = []Tip{} // Empty array if no tips
		}

		questions = append(questions, q)
	}

	if err = rows.Err(); err != nil {
		return nil, err
	}

	return questions, nil
}

func GetTotalPoints(db DBQuerier, childID int) (int, error) {
	var total int
	query := `
		SELECT COALESCE(SUM(points_awarded), 0)
		FROM question_response
		WHERE child_id = $1;
	`
	err := db.QueryRow(query, childID).Scan(&total)
	return total, err
}

func SaveQuestionResponse(db DBQuerier, childID int, challengeID int, cqID int, selectedLabel string, isCorrect bool, points int, moduleCode string) error {
	// Step 1: Check if there's already a correct response for this child, question, AND module
	var existingCorrect bool
	queryCheck := `
        SELECT EXISTS (
            SELECT 1
            FROM question_response
            WHERE child_id = $1 AND challenge_id = $2 AND cq_id = $3 AND module_code = $4 AND is_correct = TRUE
        )
    `
	err := db.QueryRow(queryCheck, childID, challengeID, cqID, moduleCode).Scan(&existingCorrect)
	if err != nil {
		return err
	}

	// Step 2: If already answered correctly for this module, skip saving new response
	if existingCorrect {
		return nil
	}

	// Step 3: Insert the response including module_code
	queryInsert := `
        INSERT INTO question_response (child_id, challenge_id, cq_id, selected_label, is_correct, points_awarded, module_code)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
    `
	_, err = db.Exec(queryInsert, childID, challengeID, cqID, selectedLabel, isCorrect, points, moduleCode)
	return err
}

func UpdateProgress(db DBQuerier, childID int, moduleCode string, challengeID int, questionIndex int, isComplete bool) error {
	// Step 1: Look up numeric module_id from code
	var moduleID int64
	err := db.QueryRow("SELECT module_id FROM module WHERE code=$1", moduleCode).Scan(&moduleID)
	if err != nil {
		if err == sql.ErrNoRows {
			return fmt.Errorf("invalid module code: %s", moduleCode)
		}
		return err
	}

	// Step 2: Fetch current progress status
	var currentStatus string
	queryStatus := `
        SELECT status
        FROM child_module_progress
        WHERE child_id = $1 AND module_id = $2
    `
	err = db.QueryRow(queryStatus, childID, moduleID).Scan(&currentStatus)
	if err != nil && err != sql.ErrNoRows {
		return err
	}

	// Step 3: Do not update if already completed
	if currentStatus == "completed" {
		return nil
	}

	// Step 4: Determine new status
	status := "in_progress"
	if isComplete {
		status = "completed"
	}

	// Step 5: Update progress
	queryUpdate := `
        UPDATE child_module_progress
        SET current_question_index = $1,
            status = $2,
            challenge_id = $3,
            last_saved_at = now()
        WHERE child_id = $4 AND module_id = $5
    `
	_, err = db.Exec(queryUpdate, questionIndex, status, challengeID, childID, moduleID)
	return err
}

func FetchModules(db DBQuerier, childID int64) ([]Module, error) {
	rows, err := db.Query(`
        SELECT 
            m.code,
            m.name,
            m.description,
            CASE 
                WHEN mu.child_id IS NOT NULL OR m.is_default_unlocked THEN 'unlocked'
                ELSE 'locked'
            END AS status
        FROM module m
        LEFT JOIN module_unlock mu 
               ON m.module_id = mu.module_id AND mu.child_id = $1
        ORDER BY m.display_order`, childID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	modules := []Module{}

	moduleMeta := map[string]map[string]string{
		"M-PASS": {
			"image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIbyBzTSirfYrKd2xJN_rF37eK4ak4crhPMg&s",
			"href":  "/challenges/M-PASS",
		},
		"M-TEXT": {
			"image": "https://helios-i.mashable.com/imagery/articles/05ysPoZ4XsaTphnWgwY0g4v/hero-image.fill.size_1248x702.v1729539125.jpg",
			"href":  "/challenges/M-TEXT",
		},
		"M-IMAGES": {
			"image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXZUplQ3k-cxMQa6qpTNDG9u-UiS5OQt7oTg&s",
			"href":  "/challenges/M-IMAGES",
		},
	}

	for rows.Next() {
		var code, name, desc, status string
		if err := rows.Scan(&code, &name, &desc, &status); err != nil {
			return nil, err
		}

		meta := moduleMeta[code]

		modules = append(modules, Module{
			Title:  name,
			Desc:   desc,
			Image:  meta["image"],
			Href:   meta["href"],
			Status: status,
		})
	}

	return modules, nil
}

// FetchChallenges fetches all challenges for a given module code
func FetchChallenges(db DBQuerier, moduleCode string) ([]ChallengeResponse, error) {
	// 1. Get module_id for the given code
	var moduleID int64
	err := db.QueryRow(`SELECT module_id FROM module WHERE code = $1`, moduleCode).Scan(&moduleID)
	if err == sql.ErrNoRows {
		return nil, fmt.Errorf("module not found")
	} else if err != nil {
		return nil, err
	}

	// 2. Get all challenges for that module, ordered by display_order
	rows, err := db.Query(`
        SELECT 
            challenge_id, 
            display_order, 
            challenge_type, 
            difficulty
        FROM challenge
        WHERE module_id = $1
        ORDER BY display_order
    `, moduleID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	// 3. Images per module (rotate if more challenges than images)
	moduleImages := map[string][]string{
		"M-TEXT": {
			"https://helios-i.mashable.com/imagery/articles/05ysPoZ4XsaTphnWgwY0g4v/hero-image.fill.size_1248x702.v1729539125.jpg",
			"https://images.unsplash.com/photo-1557804506-669a67965ba0",
			"https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
			"https://images.unsplash.com/photo-1515378791036-0648a3ef77b2",
			"https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
			"https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e",
			"https://images.unsplash.com/photo-1472214103451-9374bd1c798e",
			"https://images.unsplash.com/photo-1498050108023-c5249f4df085",
			"https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
			"https://images.unsplash.com/photo-1517694712202-14dd9538aa97",
		},
		"M-IMAGES": {
			"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXZUplQ3k-cxMQa6qpTNDG9u-UiS5OQt7oTg&s",
			"https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d",
			"https://images.unsplash.com/photo-1516117172878-fd2c41f4a759",
			"https://images.unsplash.com/photo-1532009324734-20a7a5813719",
			"https://images.unsplash.com/photo-1524429656589-6633a470097c",
			"https://images.unsplash.com/photo-1530224264768-7ff8c1789d79",
			"https://images.unsplash.com/photo-1519985176271-adb1088fa94c",
			"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
			"https://images.unsplash.com/photo-1516117172878-fd2c41f4a759",
		},
		"M-PASS": {
			"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNYCa7NFdnN3h1t9otxc2jU9fhUfQP4Iwpug&s",
			"https://images.unsplash.com/photo-1498050108023-c5249f4df085",
			"https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
			"https://images.unsplash.com/photo-1517694712202-14dd9538aa97",
			"https://images.unsplash.com/photo-1557804506-669a67965ba0",
			"https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
			"https://images.unsplash.com/photo-1515378791036-0648a3ef77b2",
			"https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
			"https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e",
			"https://images.unsplash.com/photo-1472214103451-9374bd1c798e",
		},
	}

	challenges := []ChallengeResponse{}
	images := moduleImages[moduleCode]

	for rows.Next() {
		var challengeID int64
		var displayOrder int
		var challengeType, difficulty string
		if err := rows.Scan(&challengeID, &displayOrder, &challengeType, &difficulty); err != nil {
			return nil, err
		}

		// Pick image
		image := images[displayOrder%len(images)]

		// Build title, description, href
		title := GetChallengeTitle(moduleCode, difficulty, displayOrder)

		desc := fmt.Sprintf("Complete the %s %s challenge.", strings.ToLower(moduleCode[2:]), difficulty)
		href := fmt.Sprintf("/challenges/%s/%s-%d", moduleCode, strings.ToLower(difficulty), challengeID)

		challenges = append(challenges, ChallengeResponse{
			ModuleID:     moduleID,     // <--- new field
			DisplayOrder: displayOrder, // <--- new field
			ChallengeID:  challengeID,  // optional if needed
			Title:        title,
			Image:        image,
			Desc:         desc,
			Href:         href,
		})
	}

	return challenges, nil
}

var challengeTitles = map[string]map[string][]string{
	"M-TEXT": {
		"easy": {
			"📝 Spot the Robot Writer",
			"🤖 AI or Human? Easy Mode",
			"✍️ Writing Detective Basics",
			"🔍 Text Truth Finder",
			"📖 Real Words Challenge",
		},
		"medium": {
			"🎯 AI Text Hunter",
			"🧠 Smart Writing Detective",
			"📚 The Great Text Mystery",
			"🔎 Advanced Word Sleuth",
			"💭 Thinking Cap Challenge",
		},
		"hard": {
			"🏆 Master Text Detective",
			"🎓 Expert AI Spotter",
			"⚡ Ultimate Writing Quiz",
			"🌟 Text Champion Challenge",
			"🔥 Pro Detective Mode",
		},
	},
	"M-IMAGES": {
		"easy": {
			"🖼️ Real or Fake? Picture Puzzle",
			"👀 Image Detective Starter",
			"🎨 Spot the AI Art",
			"📷 Photo Truth Game",
			"🌈 Picture Perfect Quiz",
		},
		"medium": {
			"🎭 Advanced Image Hunter",
			"🔍 Smart Picture Detective",
			"🎪 The Great Image Mystery",
			"🌟 Photo Expert Challenge",
			"🧩 Image Puzzle Master",
		},
		"hard": {
			"🏅 Ultimate Image Detective",
			"🎯 Pro AI Art Spotter",
			"⚡ Champion Picture Quiz",
			"🔥 Expert Vision Challenge",
			"👑 Image Master Level",
		},
	},
	"M-PASS": {
		"easy": {
			"🔐 Password Power Starter",
			"🛡️ Safe Password Basics",
			"🔑 Strong Lock Challenge",
			"⭐ Password Protector",
			"🚀 Security Superhero Start",
		},
		"medium": {
			"🎯 Password Strength Pro",
			"💪 Super Secure Challenge",
			"🧠 Smart Password Builder",
			"🌟 Advanced Lock Master",
			"🔒 Security Expert Quiz",
		},
		"hard": {
			"🏆 Ultimate Password Genius",
			"⚡ Mega Security Challenge",
			"👑 Password Champion Mode",
			"🔥 Expert Lock Breaker",
			"💎 Master Security Quest",
		},
	},
}

// Function to get title by module, difficulty, and display order
func GetChallengeTitle(moduleCode, difficulty string, displayOrder int) string {
	if titles, ok := challengeTitles[moduleCode]; ok {
		if difficultyTitles, ok := titles[difficulty]; ok {
			// Use modulo to cycle through titles if there are more challenges than titles
			index := (displayOrder - 1) % len(difficultyTitles)
			return difficultyTitles[index]
		}
	}
	// Fallback to generic title
	return fmt.Sprintf("%s Challenge %d",
		cases.Title(language.Und).String(strings.ToLower(moduleCode[2:])),
		displayOrder)
}

// FetchLatestChallenges queries the DB and returns a slice of challenges
func FetchLatestChallenges(db DBQuerier) ([]LatestChallenge, error) {
	rows, err := db.Query(`
        SELECT c.challenge_id, m.code as module_code, c.challenge_type, c.difficulty, c.display_order
		FROM challenge c
		JOIN module m ON c.module_id = m.module_id
		ORDER BY c.challenge_id  DESC  
		LIMIT 4;
		`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var challenges []LatestChallenge
	for rows.Next() {
		var ch LatestChallenge
		// Scan into struct fields
		if err := rows.Scan(&ch.ChallengeID, &ch.ModuleCode, &ch.Title, &ch.Difficulty, &ch.DisplayOrder); err != nil {
			return nil, err
		}
		// Build a simple description
		ch.Title = GetChallengeTitle(ch.ModuleCode, ch.Difficulty, ch.DisplayOrder)
		ch.Description = fmt.Sprintf("Complete the %s %s challenge", ch.ModuleCode, ch.Difficulty)
		challenges = append(challenges, ch)
	}

	return challenges, nil
}

func FetchLeaderboard(db DBQuerier, currentChildID int64) ([]LeaderboardEntry, error) {
	// 1. Get leaderboard with correct answers % and ranks
	query := `
	WITH session_scores AS (
	SELECT
		qr.child_id,
		SUM(qr.points_awarded) AS total_points,
		COUNT(DISTINCT qr.challenge_id) AS challenges_played,
		MAX(qr.responded_at) AS last_activity_at,
		COUNT(*) AS total_questions,
		SUM(CASE WHEN qr.is_correct THEN 1 ELSE 0 END) AS correct_answers
	FROM question_response qr
	GROUP BY qr.child_id
),

target_child_time AS (
	SELECT last_activity_at AS target_time
	FROM session_scores
	WHERE child_id = $1
),

filtered AS (
	SELECT 
		ss.*
	FROM session_scores ss
	CROSS JOIN target_child_time t
	WHERE 
		ss.child_id = $1 OR
		(ss.last_activity_at BETWEEN t.target_time - INTERVAL '1 hour' AND t.target_time + INTERVAL '1 hour')
),

ranked_filtered AS (
	SELECT
		*,
		RANK() OVER (ORDER BY total_points DESC) AS rank
	FROM filtered
)

SELECT
	child_id,
	total_points,
	challenges_played,
	last_activity_at,
	rank,
	correct_answers,
	total_questions,
	CASE 
		WHEN total_questions > 0 THEN (correct_answers::float / total_questions) * 100
		ELSE 0
	END AS accuracy
FROM ranked_filtered
ORDER BY rank
LIMIT 40;


	`

	rows, err := db.Query(query, currentChildID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var leaderboard []LeaderboardEntry

	for rows.Next() {
		var entry LeaderboardEntry
		if err := rows.Scan(
			&entry.ChildID,
			&entry.TotalPoints,
			&entry.ChallengesPlayed,
			&entry.LastActivityAt,
			&entry.Rank,
			&entry.CorrectAnswers,
			&entry.TotalQuestions,
			&entry.Accuracy,
		); err != nil {
			return nil, err
		}
		leaderboard = append(leaderboard, entry)
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	return leaderboard, nil
}
