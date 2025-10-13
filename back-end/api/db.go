package main

import (
	"database/sql"
	"fmt"
	"log"
	"os"

	"github.com/joho/godotenv"

	_ "github.com/lib/pq"
)

func connectToDB() (*sql.DB, error) {
	fmt.Println("Initiating connection with Postgres Db")
	err := godotenv.Load("../../.env")
	if err != nil {
		log.Fatalf("Error loading .env file: %v", err)
		return nil, err
	}

	user := os.Getenv("POSTGRES_USER")
	password := os.Getenv("POSTGRES_PASSWORD")
	host := "localhost"
	port := "5433"
	dbname := "postgres"
	sslmode := "disable"

	connStr := fmt.Sprintf("postgres://%s:%s@%s:%s/%s?sslmode=%s",
		user, password, host, port, dbname, sslmode)

	db, err := sql.Open("postgres", connStr)
	if err != nil {
		log.Fatal("Error opening database: ", err)
		return nil, err
	}

	err = db.Ping()
	if err != nil {
		log.Fatal("Error connecting to database: ", err)
		return nil, err
	}

	fmt.Println("Successfully connected!")
	return db, nil
}
