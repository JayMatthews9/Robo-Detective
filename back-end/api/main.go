package main

import (
	_ "github.com/lib/pq"
)

func main() {

	// db := connectToDB()
	// defer db.Close() // Close when main exits

	r := setupRouter()
	// Listen and Server in 0.0.0.0:8080

	// Ping test
	r.GET("/ping", getPong)

	// // Game logic
	// r.GET("/api/textgame", getTextGame(db))
	// r.POST("/api/textgame/guess", handleGuess(db))
	// // r.POST("/api/textgame/end", endGame)

	// //Analytics Logic

	// r.GET("/api/analytics/house-hould-internet", GetAnalyticsByYearRange(db))
	// r.GET("/api/analytics/online-safety", GetAnalyticsByState(db))

	// Challenge Logic
	r.GET("/api/challenges/:module", GetChallenges)

	r.Run(":8080")
}
