package games

import (
	"encoding/json"
	"os"
	"testing"

	"github.com/stretchr/testify/assert"
)

func newEntry(ai bool, difficulty string, points int, tags []string) *Entry {
	return &Entry{
		AI:         ai,
		Difficulty: difficulty,
		Points:     points,
		Tags:       tags,
	}
}

func newTextEntry(ai bool, difficulty string, points int, tags []string, text string) *TextEntry {
	return &TextEntry{
		Entry: *newEntry(ai, difficulty, points, tags),
		Text:  text,
	}
}

// entry tests
func TestAddTag(t *testing.T) {
	entry := newEntry(true, "Medium", 10, []string{"tag1"})
	entry.AddTag("tag2")

	assert.Equal(t, 2, len(entry.Tags))
	assert.Contains(t, entry.Tags, "tag2")
}

func TestGetDifficulty(t *testing.T) {
	entry := newEntry(true, "Easy", 5, nil)
	difficulty, points := entry.GetDifficulty()

	assert.Equal(t, "Easy", difficulty)
	assert.Equal(t, 5, points)
}

func TestGetTags(t *testing.T) {
	entry := newEntry(false, "Hard", 20, []string{"tag1", "tag2"})
	tags := entry.GetTags()

	assert.Equal(t, 2, len(tags))
	assert.Contains(t, tags, "tag1")
	assert.Contains(t, tags, "tag2")
}

func TestIsAI(t *testing.T) {
	entry := newEntry(true, "Medium", 10, nil)
	assert.True(t, entry.IsAI())

	entry.Setai(false)
	assert.False(t, entry.IsAI())
}

func TestSetDifficulty(t *testing.T) {
	entry := newEntry(false, "Easy", 5, nil)
	entry.SetDifficulty("Hard", 15)

	assert.Equal(t, "Hard", entry.Difficulty)
	assert.Equal(t, 15, entry.Points)
}

func TestSetTags(t *testing.T) {
	entry := newEntry(false, "Easy", 5, []string{"tag1"})
	entry.SetTags([]string{"tag2", "tag3"})

	assert.Equal(t, 2, len(entry.Tags))
	assert.Contains(t, entry.Tags, "tag2")
	assert.Contains(t, entry.Tags, "tag3")
}

// guesser tests
func TestAddProgress(t *testing.T) {
	game := NewGame()

	game.AddProgress("tag1", true)
	progress, _ := game.GetProgressByTag("tag1")

	assert.Equal(t, 1, progress.Successes)
	assert.Equal(t, 0, progress.Failures)

	game.AddProgress("tag1", false)
	progress, _ = game.GetProgressByTag("tag1")

	assert.Equal(t, 1, progress.Successes)
	assert.Equal(t, 1, progress.Failures)
}

func TestAddScore(t *testing.T) {
	game := NewGame()
	game.AddScore(10)
	assert.Equal(t, 10, game.GetScore())

	game.AddScore(5)
	assert.Equal(t, 15, game.GetScore())
}

func TestGetCurrent(t *testing.T) {
	game := NewGame()
	game.current = 3
	assert.Equal(t, 3, game.GetCurrent())
}

func TestTextGuess(t *testing.T) {
	entry1 := newTextEntry(true, "Easy", 10, []string{"tag1"}, "Text 1")
	entry2 := newTextEntry(false, "Hard", 20, []string{"tag2"}, "Text 2")
	textGame := NewTextGame()
	textGame.Texts = []TextEntry{*entry1, *entry2}

	textGame.Guess(true)
	assert.Equal(t, 10, textGame.GetScore())
	assert.Equal(t, 1, len(textGame.GetProgress()))

	textGame.Guess(false)
	assert.Equal(t, 30, textGame.GetScore())
}

func TestTextIsFinished(t *testing.T) {
	entry1 := newTextEntry(true, "Easy", 10, []string{"tag1"}, "Text 1")
	entry2 := newTextEntry(false, "Hard", 20, []string{"tag2"}, "Text 2")
	textGame := NewTextGame()
	textGame.Texts = []TextEntry{*entry1, *entry2}

	assert.False(t, textGame.IsFinished())

	textGame.Guess(true)
	textGame.Guess(false)

	assert.True(t, textGame.IsFinished())
}

// store tests
func TestSaveGame(t *testing.T) {
	game := NewTextGame()
	SaveGame("game1", game)

	storedGame, ok := GetGame("game1")
	assert.True(t, ok)
	assert.Equal(t, game, storedGame)

	EndGame("game1")
	storedGame, ok = GetGame("game1")
	assert.False(t, ok)
	assert.Nil(t, storedGame)
}

func TestNotFound(t *testing.T) {
	_, ok := GetGame("non-existing")
	assert.False(t, ok)
}

func TestLoadTextEntries(t *testing.T) {
	fileName := "./test-data/texts.json"
	entries := []TextEntry{
		*newTextEntry(true, "Easy", 10, []string{"tag1"}, "Text 1"),
		*newTextEntry(false, "Medium", 15, []string{"tag2"}, "Text 2"),
	}

	file, err := os.Create(fileName)
	assert.NoError(t, err)
	defer file.Close()

	encoder := json.NewEncoder(file)
	err = encoder.Encode(entries)
	assert.NoError(t, err)

	loadedEntries, err := LoadTextEntries(fileName)
	assert.NoError(t, err)
	assert.Equal(t, len(entries), len(loadedEntries))
	assert.Equal(t, entries[0].Text, loadedEntries[0].Text)
	assert.Equal(t, entries[1].Text, loadedEntries[1].Text)
}
