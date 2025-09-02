package games

import "fmt"

type TextGame struct {
	Game
	Texts []TextEntry
}

func (t *TextGame) Guess(ai bool) bool {
	entry := t.Texts[t.current]
	_, points := entry.GetDifficulty()

	fmt.Println(entry.IsAI(), ai)

	if entry.IsAI() == ai {
		t.score += points
	}

	for _, tag := range entry.GetTags() {
		t.AddProgress(tag, entry.IsAI() == ai)
	}
	t.current++

	return t.IsFinished()
}

func (t *TextGame) IsFinished() bool {
	return t.current >= len(t.Texts)
}

func NewTextGame() *TextGame {
	return &TextGame{
		Game: *NewGame(),
	}
}
