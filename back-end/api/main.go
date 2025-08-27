package main

import (
	_ "github.com/lib/pq"
)

func main() {


	r := setupRouter()
	// Listen and Server in 0.0.0.0:8080

	// Ping test
	r.GET("/ping", getPong)

	// Test comment 2

	r.Run(":8080")
}