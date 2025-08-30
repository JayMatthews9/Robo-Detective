package games

type Guesser interface {
	AddProgress(string, int, bool)
	AddScore(int)
	GetProgress() map[string]Progress
	GetProgressByTag(string) (Progress, bool)
	GetScore() int
	Guess(bool) bool
}

type Progress struct {
	Successes int
	Failures  int
}

type Game struct {
	prog  map[string]Progress
	score int
}

func NewGame() *Game {
	return &Game{
		prog: make(map[string]Progress),
	}
}

func (g *Game) AddProgress(tag string, val int, success bool) {
	prog := g.prog[tag]
	if success {
		prog.Successes += val
	} else {
		prog.Failures += val
	}
	g.prog[tag] = prog
}

func (g *Game) AddScore(score int) {
	g.score += score
}

func (g *Game) GetProgress() map[string]Progress {
	return g.prog
}

func (g *Game) GetProgressByTag(tag string) (Progress, bool) {
	prog, ok := g.prog[tag]
	return prog, ok
}

func (g *Game) GetScore() int {
	return g.score
}

func (g *Game) Guess(ai bool) bool {
	return false
}
