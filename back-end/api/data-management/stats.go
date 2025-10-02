package datamanagement

import (
	"fmt"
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

	// Sort the final slice by year descending
	sort.SliceStable(finalStats, func(i, j int) bool {
		return finalStats[i].Year < finalStats[j].Year
	})

	return finalStats, nil
}

func FetchChildrenInternetUsageData(db DBQuerier) (map[string][]ChildrenScreenTimeEntry, error) {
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

func FetchChildrenMobileAccessByCategory(db DBQuerier) (map[int][]ChildrenMobileAccessEntry, error) {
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
		return nil, fmt.Errorf(queryFailed, err)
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
			return nil, fmt.Errorf(rowScanFail, err)
		}

		// Append entry into map under the correct year
		groupedResults[entry.Year] = append(groupedResults[entry.Year], entry)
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
