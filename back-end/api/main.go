package main

import (
	"log"

	_ "github.com/lib/pq"
)

func main() {
	db, err := connectToDB()
	if err != nil {
		log.Fatal(err)
	}
	defer db.Close() // Close when main exits
	sqlDB := sqlDB{
		DB: db,
	}

	r := setupRouter()
	// Listen and Server in 0.0.0.0:8080

	// Ping test
	r.GET("/ping", getPong)

	// Game logic

	// Creating Temp User
	r.GET("/api/session-start", startSession(sqlDB))

	r.POST("/api/getModules", getModules(sqlDB))

	// Challenge Logic
	r.GET("/api/challenges/:module", GetChallenges(sqlDB))

	r.GET("/api/latestChallenges", GetLatestChallenges(sqlDB))
	r.POST("/api/game", getGame(sqlDB))
	r.POST("/api/game/guess", handleTextGuess(sqlDB))
	r.POST("/api/game/pwd-guess", handlePwdGuess(sqlDB))

	// r.POST("/api/textgame/end", endGame)

	//Analytics Logic

	r.GET("/api/radar-plot", getRadarPlotData(sqlDB))

	r.GET("/api/analytics/house-hould-internet", GetAnalyticsByYearRange(sqlDB))
	r.GET("/api/analytics/online-safety", GetAnalyticsByState(sqlDB))
	r.GET("/api/analytics/children_internet_usage", GetChildrenInternetUsageData(sqlDB))
	r.GET("/api/analytics/children_mobile_usage_by_category", GetChildrenMobileUsageByCategory(sqlDB))
	r.GET("/api/analytics/children_mobile_access_rates_by_category", GetChildrenMobileAcessByCategory(sqlDB))

	// Leaderboard

	r.GET("/api/dashboard/leaderboard", getLeaderBoard(sqlDB))

	g := gameStruct{}
	//takes in a password string returns a string with the time to crack
	r.POST("/api/passwordEstimate", estimatePassword(g))

	r.Run(":8080")
}
