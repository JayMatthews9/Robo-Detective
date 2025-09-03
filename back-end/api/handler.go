package main

import (
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"

	"github.com/Blazkowicz88/Robo-Detective/back-end/games"
	_ "github.com/lib/pq"
)

func getPong(c *gin.Context) {

	c.JSON(http.StatusOK, gin.H{"message": "Ping !! :p , lol"})
}

func getTextGame(c *gin.Context) {
	gameID := c.Query("id")

	game, ok := games.GetGame(gameID)
	if !ok {
		newGame, err := games.StartGame()
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{
				"message": err.Error(),
			})
			return
		}
		games.SaveGame(gameID, &newGame)
		game = &newGame
	}

	fmt.Println("Texts: ", game.Texts)

	texts := make([]string, len(game.Texts))
	for i, entry := range game.Texts {
		texts[i] = entry.Text
	}

	c.JSON(http.StatusOK, gin.H{
		"message":  texts,
		"score":    game.GetScore(),
		"slide":    game.GetCurrent(),
		"finished": game.IsFinished(),
	})
}

func postGuess(c *gin.Context) {
	var payload struct {
		AI bool `json:"ai"`
	}

	if err := c.ShouldBindJSON(&payload); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "invalid payload"})
		return
	}

	gameID := c.Query("id")

	game, ok := games.GetGame(gameID)

	if !ok {
		c.JSON(http.StatusBadRequest, gin.H{"error": "no saved game"})
		return
	}

	finished := game.Guess(payload.AI)

	c.JSON(http.StatusOK, gin.H{
		"score":    game.GetScore(),
		"finished": finished,
	})
}

func endGame(c *gin.Context) {
	gameID := c.Query("id")

	_, ok := games.GetGame(gameID)

	if !ok {
		c.JSON(http.StatusBadRequest, gin.H{"error": "no saved game"})
		return
	}

	games.EndGame(gameID)
}
