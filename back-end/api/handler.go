package main

import (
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
		game = games.NewTextGame()
		games.SaveGame(gameID, game)
	}

	texts := make([]string, len(game.Texts))
	for i, entry := range game.Texts {
		texts[i] = entry.Text
	}

	c.JSON(http.StatusOK, gin.H{
		"message": texts,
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

	game.Guess(payload.AI)
}
