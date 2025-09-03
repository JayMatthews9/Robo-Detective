package main

import (
	"database/sql"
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

func GetAnalyticsByYearRange(db *sql.DB) gin.HandlerFunc {
	return func(c *gin.Context) {
		var statParams SearchForStats
		if err := c.ShouldBindQuery(&statParams); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "Incorrect format"})
			return
		}

		startYear := statParams.StartYear
		endYear := statParams.EndYear

		// Validate that startYear and endYear are within range
		if startYear < 2009 || startYear > 2017 {
			c.JSON(http.StatusBadRequest, gin.H{"error": "start_year must be between 2009 and 2017"})
			return
		}

		if endYear < 2009 || endYear > 2017 {
			c.JSON(http.StatusBadRequest, gin.H{"error": "end_year must be between 2009 and 2017"})
			return
		}

		// Optionally, check startYear <= endYear
		if startYear > endYear {
			c.JSON(http.StatusBadRequest, gin.H{"error": "start_year cannot be greater than end_year"})
			return
		}

		results, err := FetchCombinedStats(db, statParams.StartYear, statParams.EndYear)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Opps some error on DB"})
			return
		}

		c.JSON(http.StatusOK, results)
	}
}


func GetAnalyticsByState(db *sql.DB) gin.HandlerFunc {
	return func(c *gin.Context) {
		
		results, err := FetchOnlineSafetyStats(db)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Opps some error on DB"})
			return
		}

		c.JSON(http.StatusOK, results)
	}
}

