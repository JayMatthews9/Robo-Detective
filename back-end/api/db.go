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
		return "green.7" // bright green, positive
	case "No":
		return "blue.7" // warm orange instead of red
	case "Don't know":
		return "yellow.6" // bright yellow, friendly and visible
	default:
		return "blue.7" // fallback blue
	}
}

func FetchChildrenInternetUsageData(db *sql.DB) (map[string][]ChildrenScreenTimeEntry, error) {
	query := `SELECT * FROM "Children_InternetUseHours"`

	rows, err := db.Query(query)
	if err != nil {
		return nil, fmt.Errorf("query failed: %w", err)
	}
	defer rows.Close()

	// Map to store results grouped by age group
	results := make(map[string][]ChildrenScreenTimeEntry)

	for rows.Next() {
		var ageGroup, screenTime string
		var count int

		err := rows.Scan(&ageGroup, &screenTime, &count)
		if err != nil {
			return nil, fmt.Errorf("row scan failed: %w", err)
		}

		entry := ChildrenScreenTimeEntry{
			AgeGroup:   ageGroup,
			ScreenTime: screenTime,
			Count:      count,
		}

		results[ageGroup] = append(results[ageGroup], entry)
	}

	if err = rows.Err(); err != nil {
		return nil, fmt.Errorf("rows iteration error: %w", err)
	}

	return results, nil
}

func FetchChildrenMobileAccessByCategory(db *sql.DB) (map[int][]ChildrenMobileAccessEntry, error) {
    query := `
        SELECT 
            ia."Year",
            s."State_id",
            s."State_Name",
            ia."With_Internet",
            ia."Total_Households",
            ia."With_Internet_Percentage"
        FROM "Internet_Access" ia
        JOIN "State" s ON ia."State_id" = s."State_id"
        ORDER BY ia."Year", s."State_Name";
    `

    rows, err := db.Query(query)
    if err != nil {
        return nil, fmt.Errorf("query failed: %w", err)
    }
    defer rows.Close()

    // Change from [] to map[int][]ChildrenMobileAccessEntry
    groupedResults := make(map[int][]ChildrenMobileAccessEntry)

    for rows.Next() {
        var entry ChildrenMobileAccessEntry
        err := rows.Scan(
            &entry.Year,
            &entry.StateID,
            &entry.StateName,
            &entry.WithInternet,
            &entry.TotalHouseholds,
            &entry.WithInternetPercentage,
        )
        if err != nil {
            return nil, fmt.Errorf("row scan failed: %w", err)
        }

        // Append entry into map under the correct year
        groupedResults[entry.Year] = append(groupedResults[entry.Year], entry)
    }

    if err = rows.Err(); err != nil {
        return nil, fmt.Errorf("rows iteration error: %w", err)
    }

    return groupedResults, nil
}


func FetchChildrenMobileUsageByCategory(db *sql.DB) ([]ChildrenMobileUsageEntry, error) {
	query := `
		SELECT
			c."Category_Type",
			c."Category_Value",
			u."Year",
			u."Activity",
			u."Usage_Percentage"
		FROM "Children_Mobile_Usage" AS u
		INNER JOIN "Category" AS c ON c."Category_id" = u."Category_id"
		ORDER BY u."Year", c."Category_Type", c."Category_Value", u."Activity";
	`

	rows, err := db.Query(query)
	if err != nil {
		return nil, fmt.Errorf("query failed: %w", err)
	}
	defer rows.Close()

	var results []ChildrenMobileUsageEntry

	for rows.Next() {
		var entry ChildrenMobileUsageEntry
		err := rows.Scan(
			&entry.CategoryType,
			&entry.CategoryValue,
			&entry.Year,
			&entry.Activity,
			&entry.UsagePercent,
		)
		if err != nil {
			return nil, fmt.Errorf("row scan failed: %w", err)
		}

		results = append(results, entry)
	}

	if err = rows.Err(); err != nil {
		return nil, fmt.Errorf("rows iteration error: %w", err)
	}

	return results, nil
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

func FetchChallengeQuestions(db *sql.DB, challengeID int) ([]TextGameQuestion, error) {
	query := `
	SELECT
	  cq.display_order AS question_order,
	  ti.text_content,
	  c.points_max,
	  ti.label_real_ai AS answer,
	  cq.challenge_id
	FROM challenge_question cq
	JOIN challenge c ON cq.challenge_id = c.challenge_id
	JOIN text_item ti ON cq.text_item_id = ti.text_item_id
	WHERE cq.challenge_id = $1
	ORDER BY cq.display_order;
	`

	rows, err := db.Query(query, challengeID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var questions []TextGameQuestion

	for rows.Next() {
		var q TextGameQuestion
		err := rows.Scan(&q.QuestionOrder, &q.TextContent, &q.PointsMax, &q.Answer, &q.ChallengeID)
		if err != nil {
			return nil, err
		}
		questions = append(questions, q)
	}

	if err = rows.Err(); err != nil {
		return nil, err
	}

	return questions, nil
}

func GetTotalPoints(db *sql.DB, childID int, challengeID int) (int, error) {
	var total int
	query := `
		SELECT COALESCE(SUM(points_awarded), 0)
		FROM question_response
		WHERE child_id = $1 AND challenge_id = $2
	`
	err := db.QueryRow(query, childID, challengeID).Scan(&total)
	return total, err
}

func SaveQuestionResponse(db *sql.DB, childID int, challengeID int, cqID int, selectedLabel string, isCorrect bool, points int) error {
	// Step 1: Check if there's already a correct response for this child and question
	var existingCorrect bool
	queryCheck := `
        SELECT EXISTS (
            SELECT 1
            FROM question_response
            WHERE child_id = $1 AND challenge_id = $2 AND cq_id = $3 AND is_correct = TRUE
        )
    `
	err := db.QueryRow(queryCheck, childID, challengeID, cqID).Scan(&existingCorrect)
	if err != nil {
		return err
	}

	// Step 2: If already answered correctly, do NOT save new points or response
	if existingCorrect {
		// Optional: you might want to save the attempt but with zero points or skip entirely
		// For now, just skip saving to prevent point inflation
		return nil
	}

	// Step 3: Otherwise, insert the response as usual
	queryInsert := `
        INSERT INTO question_response (child_id, challenge_id, cq_id, selected_label, is_correct, points_awarded)
        VALUES ($1, $2, $3, $4, $5, $6)
    `
	_, err = db.Exec(queryInsert, childID, challengeID, cqID, selectedLabel, isCorrect, points)
	return err
}

func UpdateProgress(db *sql.DB, childID int, moduleID int, challengeID int, questionIndex int, isComplete bool) error {
	// First, fetch the current status
	var currentStatus string
	queryStatus := `
        SELECT status
        FROM child_module_progress
        WHERE child_id = $1 AND module_id = $2
    `
	err := db.QueryRow(queryStatus, childID, moduleID).Scan(&currentStatus)
	if err != nil && err != sql.ErrNoRows {
		return err // some error other than no rows
	}

	// If already completed, do not update progress
	if currentStatus == "completed" {
		return nil
	}

	// Determine new status
	status := "in_progress"
	if isComplete {
		status = "completed"
	}

	queryUpdate := `
        UPDATE child_module_progress
        SET current_question_index = $1,
            status = $2,
            challenge_id = $3,
            last_saved_at = now()
        WHERE child_id = $4 AND module_id = $5
    `
	_, err = db.Exec(queryUpdate, questionIndex, status, challengeID, childID, moduleID)
	return err
}
