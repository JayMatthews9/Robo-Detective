package datamanagement

import (
	"fmt"
	"log"
	"sort"
	"strconv"
)

func FetchCombinedStats(db DBQuerier, startYear, endYear int) ([]YearlyInternetStats, error) {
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
		return nil, fmt.Errorf(queryFailed, err)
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
			return nil, fmt.Errorf(rowScanFail, err)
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
		return nil, fmt.Errorf(rowIterFail, err)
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

func FetchChildrenInternetUsageData(db DBQuerier) (map[string][]ChildrenScreenTimeEntry, error) {
	query := `SELECT * FROM "Children_InternetUseHours"`

	rows, err := db.Query(query)
	if err != nil {
		return nil, fmt.Errorf(queryFailed, err)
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

func FetchChildrenMobileAccessByCategory(db DBQuerier) (map[string]map[int][]ChildrenMobileAccessEntry, error) {
	query := `
        SELECT
            c."Category_id",
            c."Category_Type",
            c."Category_Value",
            a."Year",
            a."Access_Percentage"
        FROM "Children_Mobile_Access" AS a
        INNER JOIN "Category" AS c
            ON c."Category_id" = a."Category_id"
        ORDER BY a."Year", c."Category_Type", c."Category_Value";
    `

	rows, err := db.Query(query)
	if err != nil {
		return nil, fmt.Errorf(queryFailed, err)
	}
	defer rows.Close()

	// Group by CategoryType -> Year -> []Entry
	groupedResults := make(map[string]map[int][]ChildrenMobileAccessEntry)

	for rows.Next() {
		var entry ChildrenMobileAccessEntry
		err := rows.Scan(
			&entry.CategoryID,
			&entry.CategoryType,
			&entry.CategoryValue,
			&entry.Year,
			&entry.AccessPercentage,
		)
		if err != nil {
			return nil, fmt.Errorf(rowScanFail, err)
		}

		// Initialize maps if needed
		if groupedResults[entry.CategoryType] == nil {
			groupedResults[entry.CategoryType] = make(map[int][]ChildrenMobileAccessEntry)
		}

		// Append entry
		groupedResults[entry.CategoryType][entry.Year] = append(
			groupedResults[entry.CategoryType][entry.Year],
			entry,
		)
	}

	if err = rows.Err(); err != nil {
		return nil, fmt.Errorf(rowIterFail, err)
	}

	return groupedResults, nil
}

func FetchChildrenMobileUsageByCategory(db DBQuerier) ([]ChildrenMobileUsageEntry, error) {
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
		return nil, fmt.Errorf(queryFailed, err)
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
			return nil, fmt.Errorf(rowScanFail, err)
		}

		results = append(results, entry)
	}

	if err = rows.Err(); err != nil {
		return nil, fmt.Errorf(rowIterFail, err)
	}

	return results, nil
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

func FetchOnlineSafetyStats(db DBQuerier) (*OnlineSafetyStats, error) {
	cyberResults, err := FetchCyberbullying(db)
	if err != nil {
		return nil, err
	}

	inappropriateResults, err := FetchInappropriateContent(db)
	if err != nil {
		return nil, err
	}

	return &OnlineSafetyStats{
		CyberBullying:         cyberResults,
		InappropriateMaterial: inappropriateResults,
	}, nil
}

func FetchCyberbullying(db DBQuerier) (map[string][]ChartSegment, error) {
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

	return cyberResults, nil
}

func FetchInappropriateContent(db DBQuerier) (map[string][]ChartSegment, error) {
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

	return inappropriateResults, nil
}

func FetchRadarPlotStats(db DBQuerier, childID int) ([]RadarStat, error) {
	query := `
    SELECT 
        m.code AS module_code,
        COALESCE(SUM(qr.points_awarded), 0) AS total_points,
        COALESCE(COUNT(qr.response_id), 0) AS total_questions,
        CASE 
            WHEN COUNT(qr.response_id) > 0 
            THEN ROUND((SUM(qr.points_awarded)::NUMERIC / COUNT(qr.response_id)), 2)
            ELSE 0
        END AS avg_points_per_question
    FROM module m
    LEFT JOIN challenge c ON c.module_id = m.module_id
    LEFT JOIN question_response qr ON qr.challenge_id = c.challenge_id 
        AND qr.child_id = $1
    WHERE m.code IN ('M-TEXT', 'M-IMAGES', 'M-PASS')
    GROUP BY m.code, m.module_id
    ORDER BY m.code;
    `

	rows, err := db.Query(query, childID)
	if err != nil {
		return nil, fmt.Errorf(queryFailed, err)
	}
	defer rows.Close()

	var stats []RadarStat
	for rows.Next() {
		var stat RadarStat
		err := rows.Scan(
			&stat.ModuleCode,
			&stat.TotalPoints,
			&stat.TotalQuestions,
			&stat.AvgPointsPerQuestion,
		)
		if err != nil {
			return nil, fmt.Errorf(rowScanFail, err)
		}
		stats = append(stats, stat)
	}

	if err = rows.Err(); err != nil {
		return nil, fmt.Errorf(rowIterFail, err)
	}

	// Log for debugging
	log.Printf("Fetched %d module stats for child %d", len(stats), childID)
	for _, stat := range stats {
		log.Printf("  - %s: %d points, %d questions, %.2f avg",
			stat.ModuleCode, stat.TotalPoints, stat.TotalQuestions, stat.AvgPointsPerQuestion)
	}

	return stats, nil
}
