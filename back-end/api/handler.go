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

func getTextGame(db *sql.DB) gin.HandlerFunc {
	return func(c *gin.Context) {
		var params TextGameQuery

		if err := c.ShouldBindQuery(&params); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "Missing or invalid 'id' query parameter"})
			return
		}

		challengeID := params.ID

		results, err := FetchChallengeQuestions(db, challengeID)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Opps some error on DB"})
			return
		}

		var publicResults []PublicQuestion
		for _, q := range results {
			publicResults = append(publicResults, PublicQuestion{
				QuestionOrder: q.QuestionOrder,
				TextContent:   q.TextContent,
				ChallengeID:   q.ChallengeID,
			})
		}

		// Session Management
		// game, ok := games.GetGame(challengeID)
		// if !ok {
		// 	newGame, err := games.StartGame()
		// 	if err != nil {
		// 		c.JSON(http.StatusInternalServerError, gin.H{
		// 			"message": err.Error(),
		// 		})
		// 		return
		// 	}
		// 	games.SaveGame(challengeID, &newGame)
		// 	game = &newGame
		// }

		// texts := make([]string, len(game.Texts))
		// for i, entry := range game.Texts {
		// 	texts[i] = entry.Text
		// }

		// c.JSON(http.StatusOK, gin.H{
		// 	"message":  texts,
		// 	"score":    game.GetScore(),
		// 	"slide":    game.GetCurrent(),
		// 	"finished": game.IsFinished(),
		// })

		c.JSON(http.StatusOK, publicResults)

	}
}

// func postGuess(c *gin.Context) {
// 	var payload struct {
// 		AI bool `json:"ai"`
// 	}

// 	if err := c.ShouldBindJSON(&payload); err != nil {
// 		c.JSON(http.StatusBadRequest, gin.H{"error": "invalid payload"})
// 		return
// 	}

// 	gameID := c.Query("id")

// 	game, ok := games.GetGame(gameID)

// 	if !ok {
// 		c.JSON(http.StatusBadRequest, gin.H{"error": "no saved game"})
// 		return
// 	}

// 	finished := game.Guess(payload.AI)

// 	c.JSON(http.StatusOK, gin.H{
// 		"score":    game.GetScore(),
// 		"finished": finished,
// 	})
// }

func handleGuess(db *sql.DB) gin.HandlerFunc {
	return func(c *gin.Context) {
		var params TextGameGuess
		if err := c.ShouldBindJSON(&params); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request body"})
			return
		}

		// Fetch all questions once
		questions, err := FetchChallengeQuestions(db, params.ChallengeID)
		if err != nil || params.QuestionNumber < 1 || params.QuestionNumber > len(questions) {
			c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid question number"})
			return
		}

		q := questions[params.QuestionNumber-1]
		correct := (q.Answer == "ai" && params.IsAI) || (q.Answer == "real" && !params.IsAI)
		points := 0
		if correct {
			points = q.PointsMax
		}

		// Save this question response
		err = SaveQuestionResponse(db, params.ChildID, params.ChallengeID, q.QuestionOrder, map[bool]string{true: "ai", false: "real"}[params.IsAI], correct, points)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Could not save response"})
			return
		}

		// Calculate total points so far
		totalPoints, err := GetTotalPoints(db, params.ChildID, params.ChallengeID)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Could not fetch total points"})
			return
		}

		// Check if last question
		isLast := (params.QuestionNumber >= len(questions))
		err = UpdateProgress(db, params.ChildID, params.ModuleID, params.ChallengeID, params.QuestionNumber+1, isLast)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Could not update progress"})
			return
		}
		result := gin.H{
			"correct":        correct,
			"points_awarded": points,
			"totalPoints":    totalPoints,
			"finished":       isLast,
		}

		c.JSON(http.StatusOK, result)
	}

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
		if startYear < 2009 || startYear > 2025 {
			c.JSON(http.StatusBadRequest, gin.H{"error": "start_year must be between 2009 and 2017"})
			return
		}

		if endYear < 2009 || endYear > 2025 {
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

func GetChildrenInternetUsageData(db *sql.DB) gin.HandlerFunc {
	return func(c *gin.Context) {

		results, err := FetchChildrenInternetUsageData(db)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Opps some error on DB"})
			return
		}

		c.JSON(http.StatusOK, results)
	}
}

func GetChildrenMobileUsageByCategory(db *sql.DB) gin.HandlerFunc {
	return func(c *gin.Context) {

		results, err := FetchChildrenMobileUsageByCategory(db)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Opps some error on DB"})
			return
		}

		c.JSON(http.StatusOK, results)
	}
}


func GetChildrenMobileAcessByCategory(db *sql.DB) gin.HandlerFunc {
	return func(c *gin.Context) {

		results, err := FetchChildrenMobileAccessByCategory(db)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Opps some error on DB"})
			return
		}

		c.JSON(http.StatusOK, results)
	}
}

func GetChallenges(c *gin.Context) {
	module := c.Param("module")

	var ChallengesByModule = map[string][]Challenge{
		"text": {
			{
				Title: "WALL·E’s Easy Words",
				Image: "https://m.media-amazon.com/images/M/MV5BMjE4MTcwMTM1Nl5BMl5BanBnXkFtZTcwMTIwMzMzMw@@._V1_.jpg",
				Desc:  "Help WALL·E find easy robot words!",
				Href:  "/challenges/text/easy",
			},
			{
				Title: "R2-D2’s Word Puzzle",
				Image: "https://imgix.bustle.com/uploads/image/2022/7/15/b111c704-dfd2-460d-a482-8b772782e339-1487160686-r2-d2.jpeg?w=400&h=300&fit=crop&crop=focalpoint&dpr=2&fp-x=0.596&fp-y=0.1866",
				Desc:  "Solve word puzzles with R2-D2!",
				Href:  "/challenges/text/medium",
			},
			{
				Title: "C-3PO’s Hard Challenge",
				Image: "https://images3.alphacoders.com/641/641532.jpg",
				Desc:  "Beat the hard robot word challenge with C-3PO!",
				Href:  "/challenges/text/hard",
			},
		},
		"image": {
			{
				Title: "WALL·E’s Easy Image Hunt",
				Image: "https://m.media-amazon.com/images/M/MV5BMjE4MTcwMTM1Nl5BMl5BanBnXkFtZTcwMTIwMzMzMw@@._V1_.jpg",
				Desc:  "Help WALL·E spot real vs AI pictures in an easy challenge!",
				Href:  "/challenges/image/easy",
			},
			{
				Title: "R2-D2’s Picture Puzzle",
				Image: "https://imgix.bustle.com/uploads/image/2022/7/15/b111c704-dfd2-460d-a482-8b772782e339-1487160686-r2-d2.jpeg?w=400&h=300&fit=crop&crop=focalpoint&dpr=2&fp-x=0.596&fp-y=0.1866",
				Desc:  "Solve fun image puzzles with R2-D2 and spot AI tricks!",
				Href:  "/challenges/image/medium",
			},
			{
				Title: "C-3PO’s Hard Picture Quest",
				Image: "https://images3.alphacoders.com/641/641532.jpg",
				Desc:  "Master the hardest image challenges with C-3PO!",
				Href:  "/challenges/image/hard",
			},
		},
		"passwords": {}, // Add password challenges later
	}
	challenges, ok := ChallengesByModule[module]
	if !ok {
		c.JSON(http.StatusNotFound, gin.H{"error": "Module not found"})
		return
	}

	c.JSON(http.StatusOK, challenges)
}
