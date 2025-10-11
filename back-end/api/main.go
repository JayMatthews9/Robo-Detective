package main

import (
	_ "github.com/lib/pq"
)

func main() {

	db := connectToDB()
	defer db.Close() // Close when main exits

	r := setupRouter()
	// Listen and Server in 0.0.0.0:8080

	// Ping test
	r.GET("/ping", getPong)

	// Game logic

	// Creating Temp User
	r.GET("/api/session-start", startSession(db))

	r.POST("/api/getModules", getModules(db))

	// Challenge Logic
	r.GET("/api/challenges/:module", GetChallenges(db))

	r.GET("/api/latestChallenges", GetLatestChallenges(db))

	r.POST("/api/game", getGame(db))
	r.POST("/api/game/guess", handleTextGuess(db))
	r.POST("/api/game/pwd-guess", handlePwdGuess(db))

	// r.POST("/api/textgame/end", endGame)

	//Analytics Logic

	// r.GET("/api/radar-plot" , getRadarPlotData(db))

	r.GET("/api/analytics/house-hould-internet", GetAnalyticsByYearRange(db))
	r.GET("/api/analytics/online-safety", GetAnalyticsByState(db))
	r.GET("/api/analytics/children_internet_usage", GetChildrenInternetUsageData(db))
	r.GET("/api/analytics/children_mobile_usage_by_category", GetChildrenMobileUsageByCategory(db))
	r.GET("/api/analytics/children_mobile_access_rates_by_category", GetChildrenMobileAcessByCategory(db))

	// Leaderboard

	r.GET("/api/dashboard/leaderboard", getLeaderBoard(db))

	r.Run(":8080")
}
