package main

import (
	"database/sql"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"

	"github.com/Blazkowicz88/Robo-Detective/back-end/games"

	_ "github.com/lib/pq"
)

func getPong(c *gin.Context) {

	c.JSON(http.StatusOK, gin.H{"message": "Ping !! :p , lol"})
}

func getGame(db dataManagement) gin.HandlerFunc {
	return func(c *gin.Context) {
		var params GameQuery

        if err := c.ShouldBindJSON(&params); err != nil {
            c.JSON(http.StatusBadRequest, gin.H{"error": "Missing or invalid 'game_id' or 'module' field"})
            return
        }

        challengeID := params.ID
        module := params.Module

		results, err := db.FetchChallengeQuestions(challengeID, module)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Opps some error on DB"})
			return
		}

        var publicResults []PublicQuestion
        for _, q := range results {
            publicResults = append(publicResults, PublicQuestion{
                QuestionOrder: q.QuestionOrder,
                TextContent:   q.Content,
                ChallengeID:   q.ChallengeID,
                Explanation:   q.Explanation,
                Tips:          q.Tips, // Now it's already []Tip
            })
        }

        c.JSON(http.StatusOK, publicResults)
    }
}

/*
startSession creates a temporary child profile under the shared "guest_parent" account.
It generates a random, human-readable display name, inserts a new record in the `child_profile` table,
and returns the child ID and display name as JSON.

This endpoint is intended for ephemeral sessions, such as guest users or quick play scenarios.
The generated display name is guaranteed to be unique per parent, retrying up to 5 times if necessary.

Response JSON example:
{
    "child_id": 123,
    "display_name": "BraveFox42"
}

Errors:
- 500 if the guest parent does not exist in the database
- 500 if a unique display name cannot be generated
- 500 if there is any other database failure

run the following on pgadmin beforehand so that this endpoint works

INSERT INTO parent_user (username, password_hash)
VALUES ('guest_parent', 'dummy_hash')  -- password is irrelevant here
ON CONFLICT (username) DO NOTHING;

INSERT INTO child_profile (parent_id, display_name)
SELECT parent_id, 'TestChild'
FROM parent_user
WHERE username = 'guest_parent'
ON CONFLICT (parent_id, display_name) DO NOTHING;

*/

func startSession(db dataManagement) gin.HandlerFunc {
	return func(c *gin.Context) {
		// 1. Get guest_parent's parent_id
		var parentID, err = db.FetchParentID()

		if err == sql.ErrNoRows {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "guest parent not found in DB"})
			return
		} else if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}

		// 2. Try to create a child profile with a unique display name
		var childID int64
		var displayName string
		childID, displayName, err = db.CreateChild(parentID)

		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		}

		c.JSON(http.StatusOK, gin.H{
			"child_id":     childID,
			"display_name": displayName,
		})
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

func handleTextGuess(db dataManagement) gin.HandlerFunc {
	return func(c *gin.Context) {
		var params TextGameGuess
		if err := c.ShouldBindJSON(&params); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request body"})
			return
		}

		// Fetch all questions once
		questions, err := db.FetchChallengeQuestions(params.ChallengeID, params.ModuleID)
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
		err = db.SaveQuestionResponse(params.ChildID, params.ChallengeID, q.QuestionOrder, map[bool]string{true: "ai", false: "real"}[params.IsAI], correct, points)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Could not save response"})
			return
		}

		// Calculate total points so far
		totalPoints, err := db.GetTotalPoints(params.ChildID, params.ChallengeID)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Could not fetch total points"})
			return
		}

		// Check if last question
		isLast := (params.QuestionNumber >= len(questions))
		err = db.UpdateProgress(params.ChildID, params.ModuleID, params.ChallengeID, params.QuestionNumber+1, isLast)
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

func handlePwdGuess(db *sql.DB) gin.HandlerFunc {
    return func(c *gin.Context) {
        var params TextPwdGameGuess
        if err := c.ShouldBindJSON(&params); err != nil {
            c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request body"})
            return
        }

        questions, err := FetchChallengeQuestions(db, params.ChallengeID, params.ModuleID)
        if err != nil || params.QuestionNumber < 1 || params.QuestionNumber > len(questions) {
            c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid question number"})
            return
        }

        q := questions[params.QuestionNumber-1]

        // Map numeric pwd_strength to string
        strengthMap := map[int]string{
            1: "very_weak",
            2: "weak",
            3: "okay",
            4: "strong",
            5: "very_strong",
        }

        userStrength, ok := strengthMap[params.PwdStrength]
        if !ok {
            c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid pwd_strength value"})
            return
        }

        // Compare user's guess with correct answer from DB
        correct := (q.Answer == userStrength)
        points := 0
        if correct {
            points = q.PointsMax
        }

        // USE q.ChallengeID from the fetched question instead of params.ChallengeID
        err = SaveQuestionResponse(db, params.ChildID, q.ChallengeID, q.QuestionOrder, userStrength, correct, points, params.ModuleID)
        if err != nil {
            log.Printf("SaveQuestionResponse error: %v", err)
            c.JSON(http.StatusInternalServerError, gin.H{"error": fmt.Sprintf("Could not save response: %v", err)})
            return
        }

        totalPoints, err := GetTotalPoints(db, params.ChildID)
        if err != nil {
            c.JSON(http.StatusInternalServerError, gin.H{"error": "Could not fetch total points"})
            return
        }

        isLast := (params.QuestionNumber >= len(questions))
        // Also use q.ChallengeID here
        err = UpdateProgress(db, params.ChildID, params.ModuleID, q.ChallengeID, params.QuestionNumber+1, isLast)
        if err != nil {
            c.JSON(http.StatusInternalServerError, gin.H{"error": "Could not update progress"})
            return
        }

        c.JSON(http.StatusOK, gin.H{
            "correct":        correct,
            "points_awarded": points,
            "totalPoints":    totalPoints,
            "finished":       isLast,
        })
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

func getRadarPlotData(db *sql.DB) gin.HandlerFunc {
    return func(c *gin.Context) {
        var requestParams RadarPlotParams
        if err := c.ShouldBindQuery(&requestParams); err != nil {
            c.JSON(http.StatusBadRequest, gin.H{"error": "child_id is required"})
            return
        }

        childID := requestParams.ChildID

        results, err := FetchRadarPlotStats(db, childID)
        if err != nil {
            log.Printf("Error fetching radar stats for child %d: %v", childID, err)
            c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch radar data"})
            return
        }

        // Log the results for debugging
        log.Printf("Radar data for child %d: %+v", childID, results)

        c.JSON(http.StatusOK, results)
    }
}

func GetAnalyticsByYearRange(db dataManagement) gin.HandlerFunc {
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

		results, err := db.FetchCombinedStats(statParams.StartYear, statParams.EndYear)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Opps some error on DB"})
			return
		}

		c.JSON(http.StatusOK, results)
	}
}

func GetAnalyticsByState(db dataManagement) gin.HandlerFunc {
	return func(c *gin.Context) {

		results, err := db.FetchOnlineSafetyStats()
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Opps some error on DB"})
			return
		}

		c.JSON(http.StatusOK, results)
	}
}

func GetChildrenInternetUsageData(db dataManagement) gin.HandlerFunc {
	return func(c *gin.Context) {

		results, err := db.FetchChildrenInternetUsageData()
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Opps some error on DB"})
			return
		}

		c.JSON(http.StatusOK, results)
	}
}

func GetChildrenMobileUsageByCategory(db dataManagement) gin.HandlerFunc {
	return func(c *gin.Context) {

		results, err := db.FetchChildrenMobileUsageByCategory()
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Opps some error on DB"})
			return
		}

		c.JSON(http.StatusOK, results)
	}
}

func GetChildrenMobileAcessByCategory(db dataManagement) gin.HandlerFunc {
	return func(c *gin.Context) {

		results, err := db.FetchChildrenMobileAccessByCategory()
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Opps some error on DB"})
			return
		}

		c.JSON(http.StatusOK, results)
	}
}

func getModules(db dataManagement) gin.HandlerFunc {
	return func(c *gin.Context) {
		var req ModuleRequest
		if err := c.BindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		modules, err := db.FetchModules(req.ChildID)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}

		c.JSON(http.StatusOK, modules)
	}
}

func GetChallenges(db dataManagement) gin.HandlerFunc {
	return func(c *gin.Context) {
		moduleCode := c.Param("module") // e.g., M-TEXT, M-IMAGE, M-PASS

		challenges, err := db.FetchChallenges(moduleCode)
		if err != nil {
			if err.Error() == "module not found" {
				c.JSON(http.StatusNotFound, gin.H{"error": "Module not found"})
			} else {
				c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			}
			return
		}

		c.JSON(http.StatusOK, challenges)
	}
}

func GetLatestChallenges(db dataManagement) gin.HandlerFunc {
	return func(c *gin.Context) {
		challenges, err := db.FetchLatestChallenges()
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}

		c.JSON(http.StatusOK, challenges)
	}
}

func getLeaderBoard(db dataManagement) gin.HandlerFunc {
	return func(c *gin.Context) {
		// Get current session/user ID from query parameter
		childIDStr := c.Query("child_id")
		if childIDStr == "" {
			c.JSON(http.StatusBadRequest, gin.H{"error": "child_id is required"})
			return
		}

		childID, err := strconv.ParseInt(childIDStr, 10, 64)
		if err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "invalid child_id"})
			return
		}

		// Fetch leaderboard
		leaderboard, err := db.FetchLeaderboard(childID)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}

		c.JSON(http.StatusOK, leaderboard)
	}
}
