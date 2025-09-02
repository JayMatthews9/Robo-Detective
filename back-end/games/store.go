package games

import "sync"

var (
	gameStore = make(map[string]*TextGame)
	mu        sync.Mutex
)

func SaveGame(id string, game *TextGame) {
	mu.Lock()
	defer mu.Unlock()
	gameStore[id] = game
}

func GetGame(id string) (*TextGame, bool) {
	mu.Lock()
	defer mu.Unlock()
	g, ok := gameStore[id]
	return g, ok
}

func EndGame(id string) {
	mu.Lock()
	defer mu.Unlock()
	delete(gameStore, id)
}
