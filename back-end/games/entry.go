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
	AI         bool
	Difficulty string
	Points     int
	Tags       []string
}

func (e *Entry) AddTag(tag string) {
	e.Tags = append(e.Tags, tag)
}

func (e *Entry) GetDifficulty() (string, int) {
	return e.Difficulty, e.Points
}

func (e *Entry) GetTags() []string {
	return e.Tags
}

func (e *Entry) IsAI() bool {
	return e.AI
}

func (e *Entry) Setai(AI bool) {
	e.AI = AI
}

func (e *Entry) SetDifficulty(Difficulty string, Points int) {
	e.Difficulty = Difficulty
	e.Points = Points
}

func (e *Entry) SetTags(Tags []string) {
	e.Tags = Tags
}
