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
	r.GET("/api/textgame", getTextGame(db))
	r.POST("/api/textgame/guess", handleGuess(db))
	// r.POST("/api/textgame/end", endGame)

	//Analytics Logic

	r.GET("/api/analytics/house-hould-internet", GetAnalyticsByYearRange(db))
	r.GET("/api/analytics/online-safety", GetAnalyticsByState(db))
	r.GET("/api/analytics/children_internet_usage", GetChildrenInternetUsageData(db))
	r.GET("/api/analytics/children_mobile_usage_by_category", GetChildrenMobileUsageByCategory(db))
	r.GET("/api/analytics/children_mobile_access_rates_by_category" , GetChildrenMobileAcessByCategory(db))

	// Challenge Logic
	r.GET("/api/challenges/:module", GetChallenges)

	r.Run(":8080")
}
