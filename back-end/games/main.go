package games

import (
	"encoding/json"
	"fmt"
	"os"
)

func LoadTextEntries(filename string) ([]TextEntry, error) {
	file, err := os.Open(filename)
	if err != nil {
		return nil, err
	}
	defer file.Close()

	var entries []TextEntry
	decoder := json.NewDecoder(file)
	if err := decoder.Decode(&entries); err != nil {
		return nil, err
	}

	return entries, nil
}

func StartGame() (TextGame, error) {

	entries, err := LoadTextEntries("./test-data/texts.json")

	if err != nil {
		fmt.Println("Error loading text entries:", err)
		return TextGame{}, err
	}

	textGuess := NewTextGame()

	textGuess.Texts = entries

	return *textGuess, nil

	/* for textGuess.current < len(textGuess.Texts) {
		entry := textGuess.Texts[textGuess.current]
		fmt.Println(entry.Text)
		fmt.Println("Is this AI? (y/n): ")

		var input string
		fmt.Scan(&input)

		ai := strings.TrimSpace(strings.ToLower(input)) == "y"

		textGuess.Guess(ai)
	}
	fmt.Println("Final score:", textGuess.GetScore())
	fmt.Println("Progress:", textGuess.GetProgress()) */
}
