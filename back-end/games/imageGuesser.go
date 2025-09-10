package games

type ImageGame struct {
	Game
	Images []TextEntry
}

func (i *ImageGame) Guess(ai bool) bool {
	entry := i.Images[i.current]
	_, points := entry.GetDifficulty()

	if entry.IsAI() == ai {
		i.score += points
	}

	for _, tag := range entry.GetTags() {
		i.AddProgress(tag, entry.IsAI() == ai)
	}
	i.current++

	return i.IsFinished()
}

func (i *ImageGame) IsFinished() bool {
	return i.current >= len(i.Images)
}

func NewImageGame() *ImageGame {
	return &ImageGame{
		Game: *NewGame(),
	}
}
