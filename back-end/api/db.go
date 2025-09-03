package main

import (
	"database/sql"
	"fmt"
	"log"
	"os"
	"sort"
	"strconv"

	"github.com/joho/godotenv"

	_ "github.com/lib/pq"
)

func connectToDB() *sql.DB {
	fmt.Println("Initiating connection with Postgres Db")
	err := godotenv.Load("../../.env")
	if err != nil {
		log.Fatalf("Error loading .env file: %v", err)
	}

	user := os.Getenv("POSTGRES_USER")
	password := os.Getenv("POSTGRES_PASSWORD")
	host := "172.25.0.10"
	port := "5432"
	dbname := "postgres"
	sslmode := "disable"

	connStr := fmt.Sprintf("postgres://%s:%s@%s:%s/%s?sslmode=%s",
		user, password, host, port, dbname, sslmode)

	db, err := sql.Open("postgres", connStr)
	if err != nil {
		log.Fatal("Error opening database: ", err)
	}

	err = db.Ping()
	if err != nil {
		log.Fatal("Error connecting to database: ", err)
	}

	fmt.Println("Successfully connected!")
	return db
}

func FetchCombinedStats(db *sql.DB, startYear, endYear int) ([]YearlyInternetStats, error) {
	query := `
        SELECT 
            ia."Year",
            s."State_Name",
            ia."With_Internet",
            ia."Total_Households",
            ia."With_Internet_Percentage"
        FROM "Internet_Access" ia
        JOIN "State" s ON ia."State_id" = s."State_id"
        WHERE ia."Year" BETWEEN $1 AND $2
        ORDER BY ia."Year" DESC, s."State_Name";
    `

	rows, err := db.Query(query, startYear, endYear)
	if err != nil {
		return nil, fmt.Errorf("failed to query database: %w", err)
	}
	defer rows.Close()

	groupedStats := make(map[string][]StateInternetData)

	for rows.Next() {
		var (
			year                   int
			stateName              string
			withInternet           int
			totalHouseholds        int
			withInternetPercentage float64
		)

		err := rows.Scan(
			&year,
			&stateName,
			&withInternet,
			&totalHouseholds,
			&withInternetPercentage,
		)
		if err != nil {
			return nil, fmt.Errorf("failed to scan row: %w", err)
		}

		yearStr := strconv.Itoa(year)

		groupedStats[yearStr] = append(groupedStats[yearStr], StateInternetData{
			State:                  stateName,
			WithInternet:           withInternet,
			TotalHouseholds:        totalHouseholds,
			WithInternetPercentage: withInternetPercentage,
		})
	}

	if err := rows.Err(); err != nil {
		return nil, fmt.Errorf("error during row iteration: %w", err)
	}

	// Convert the map into a sorted slice of YearlyInternetStats
	var finalStats []YearlyInternetStats
	for year, data := range groupedStats {
		finalStats = append(finalStats, YearlyInternetStats{
			Year: year,
			Data: data,
		})
	}

	// Sort the final slice by year descending (optional but matches your format)
	sort.SliceStable(finalStats, func(i, j int) bool {
    return finalStats[i].Year < finalStats[j].Year
})


	return finalStats, nil
}

func getColorForStatus(status string) string {
    switch status {
    case "Yes":
        return "green.6"
    case "No":
        return "red.6"
    case "Don't know":
        return "gray.6"
    default:
        return "blue.6" // fallback color
    }
}

func FetchOnlineSafetyStats(db *sql.DB) (*OnlineSafetyStats, error) {
    // Query Cyberbullying data
    cyberbullyingQuery := `
        SELECT s."State_Name", c."Cyberbullying", c."Percentage"
        FROM "Children_Cyberbullying" c
        JOIN "State" s ON s."State_id" = c."State_id"
    `
    cyberRows, err := db.Query(cyberbullyingQuery)
    if err != nil {
        return nil, fmt.Errorf("cyberbullying query failed: %w", err)
    }
    defer cyberRows.Close()

    cyberResults := make(map[string][]ChartSegment)
    for cyberRows.Next() {
        var stateName, status string
        var percentage float64

        if err := cyberRows.Scan(&stateName, &status, &percentage); err != nil {
            return nil, fmt.Errorf("cyberbullying scan failed: %w", err)
        }

        color := getColorForStatus(status)
        cyberResults[stateName] = append(cyberResults[stateName], ChartSegment{
            Name:  status,
            Value: percentage,
            Color: color,
        })
    }
    if err := cyberRows.Err(); err != nil {
        return nil, fmt.Errorf("cyberbullying rows error: %w", err)
    }

    // Query Inappropriate Material data
    inappropriateQuery := `
        SELECT s."State_Name", i."Exposure_Status", i."Percentage"
        FROM "Inappropriate_Material" i
        JOIN "State" s ON s."State_id" = i."State_id"
    `
    inappropriateRows, err := db.Query(inappropriateQuery)
    if err != nil {
        return nil, fmt.Errorf("inappropriate material query failed: %w", err)
    }
    defer inappropriateRows.Close()

    inappropriateResults := make(map[string][]ChartSegment)
    for inappropriateRows.Next() {
        var stateName, status string
        var percentage float64

        if err := inappropriateRows.Scan(&stateName, &status, &percentage); err != nil {
            return nil, fmt.Errorf("inappropriate material scan failed: %w", err)
        }

        color := getColorForStatus(status)
        inappropriateResults[stateName] = append(inappropriateResults[stateName], ChartSegment{
            Name:  status,
            Value: percentage,
            Color: color,
        })
    }
    if err := inappropriateRows.Err(); err != nil {
        return nil, fmt.Errorf("inappropriate material rows error: %w", err)
    }

    return &OnlineSafetyStats{
        CyberBullying:         cyberResults,
        InappropriateMaterial: inappropriateResults,
    }, nil
}
