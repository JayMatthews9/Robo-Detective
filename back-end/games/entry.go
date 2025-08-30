package games

type Comparer interface {
	AddTag(string)
	GetDifficulty() (string, int)
	GetTags() []string
	IsAI() bool
	Setai(bool)
	SetDifficulty(string, int)
	SetTags([]string)
}

type Entry struct {
	ai         bool
	difficulty string
	points     int
	tags       []string
}

func (e *Entry) AddTag(tag string) {
	e.tags = append(e.tags, tag)
}

func (e *Entry) GetDifficulty() (string, int) {
	return e.difficulty, e.points
}

func (e *Entry) GetTags() []string {
	return e.tags
}

func (e *Entry) IsAI() bool {
	return e.ai
}

func (e *Entry) Setai(ai bool) {
	e.ai = ai
}

func (e *Entry) SetDifficulty(difficulty string, points int) {
	e.difficulty = difficulty
	e.points = points
}

func (e *Entry) SetTags(tags []string) {
	e.tags = tags
}
