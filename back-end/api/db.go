package main

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"log"
	"os"
	"sort"
	"strconv"
	"strings"

	"github.com/joho/godotenv"
	"golang.org/x/text/cases"
	"golang.org/x/text/language"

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

var challengeTitles = map[string]map[string][]string{
	"M-TEXT": {
		"easy": {
			"📝 Spot the Robot Writer",
			"🤖 AI or Human? Easy Mode",
			"✍️ Writing Detective Basics",
			"🔍 Text Truth Finder",
			"📖 Real Words Challenge",
		},
		"medium": {
			"🎯 AI Text Hunter",
			"🧠 Smart Writing Detective",
			"📚 The Great Text Mystery",
			"🔎 Advanced Word Sleuth",
			"💭 Thinking Cap Challenge",
		},
		"hard": {
			"🏆 Master Text Detective",
			"🎓 Expert AI Spotter",
			"⚡ Ultimate Writing Quiz",
			"🌟 Text Champion Challenge",
			"🔥 Pro Detective Mode",
		},
	},
	"M-IMAGES": {
		"easy": {
			"🖼️ Real or Fake? Picture Puzzle",
			"👀 Image Detective Starter",
			"🎨 Spot the AI Art",
			"📷 Photo Truth Game",
			"🌈 Picture Perfect Quiz",
		},
		"medium": {
			"🎭 Advanced Image Hunter",
			"🔍 Smart Picture Detective",
			"🎪 The Great Image Mystery",
			"🌟 Photo Expert Challenge",
			"🧩 Image Puzzle Master",
		},
		"hard": {
			"🏅 Ultimate Image Detective",
			"🎯 Pro AI Art Spotter",
			"⚡ Champion Picture Quiz",
			"🔥 Expert Vision Challenge",
			"👑 Image Master Level",
		},
	},
	"M-PASS": {
		"easy": {
			"🔐 Password Power Starter",
			"🛡️ Safe Password Basics",
			"🔑 Strong Lock Challenge",
			"⭐ Password Protector",
			"🚀 Security Superhero Start",
		},
		"medium": {
			"🎯 Password Strength Pro",
			"💪 Super Secure Challenge",
			"🧠 Smart Password Builder",
			"🌟 Advanced Lock Master",
			"🔒 Security Expert Quiz",
		},
		"hard": {
			"🏆 Ultimate Password Genius",
			"⚡ Mega Security Challenge",
			"👑 Password Champion Mode",
			"🔥 Expert Lock Breaker",
			"💎 Master Security Quest",
		},
	},
}

// Function to get title by module, difficulty, and display order
func GetChallengeTitle(moduleCode, difficulty string, displayOrder int) string {
	if titles, ok := challengeTitles[moduleCode]; ok {
		if difficultyTitles, ok := titles[difficulty]; ok {
			// Use modulo to cycle through titles if there are more challenges than titles
			index := (displayOrder - 1) % len(difficultyTitles)
			return difficultyTitles[index]
		}
	}
	// Fallback to generic title
	return fmt.Sprintf("%s Challenge %d", 
		cases.Title(language.Und).String(strings.ToLower(moduleCode[2:])), 
		displayOrder)
}

func FetchRadarPlotStats(db *sql.DB, childID int) ([]RadarStat, error) {
    query := `
    SELECT 
    m.code AS module_code,
    m.name AS module_name,
    
    -- Accuracy (% correct answers)
    ROUND(
        (SUM(CASE WHEN qr.is_correct THEN 1 ELSE 0 END)::NUMERIC / COUNT(*) * 100), 
        1
    ) AS accuracy,
    
    -- Skill Level (weighted by difficulty: easy=33%, medium=66%, hard=100%)
    ROUND(
        AVG(
            CASE 
                WHEN c.difficulty = 'easy' AND qr.is_correct THEN 33
                WHEN c.difficulty = 'medium' AND qr.is_correct THEN 66
                WHEN c.difficulty = 'hard' AND qr.is_correct THEN 100
                ELSE 0
            END
        ),
        1
    ) AS skill_level,
    
    -- Speed (average points per question as % of max)
    ROUND(
        (AVG(qr.points_awarded) / MAX(c.points_max) * 100),
        1
    ) AS speed,
    
    -- Consistency (inverse of variance, normalized to 0-100)
    ROUND(
        GREATEST(0, 100 - (STDDEV(qr.points_awarded) / NULLIF(AVG(qr.points_awarded), 0) * 100)),
        1
    ) AS consistency,
    
    -- Metadata
    COUNT(*) AS total_questions,
    SUM(CASE WHEN qr.is_correct THEN 1 ELSE 0 END) AS correct_answers,
    SUM(qr.points_awarded) AS total_points
    
FROM question_response qr
JOIN challenge c ON c.challenge_id = qr.challenge_id
JOIN module m ON m.module_id = c.module_id
WHERE qr.child_id = $1
GROUP BY m.code, m.name, m.module_id
ORDER BY m.code;
    `

    rows, err := db.Query(query, childID)
    if err != nil {
        return nil, fmt.Errorf("query error: %w", err)
    }
    defer rows.Close()

    var stats []RadarStat
    for rows.Next() {
        var stat RadarStat
        err := rows.Scan(&stat.ModuleCode, &stat.TotalPoints, &stat.TotalQuestions, &stat.AvgPointsPerQuestion)
        if err != nil {
            return nil, fmt.Errorf("scan error: %w", err)
        }
        stats = append(stats, stat)
    }

    if err = rows.Err(); err != nil {
        return nil, fmt.Errorf("rows error: %w", err)
    }

    return stats, nil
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

func FetchChildrenMobileAccessByCategory(db *sql.DB) (map[string]map[int][]ChildrenMobileAccessEntry, error) {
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
        return nil, fmt.Errorf("query failed: %w", err)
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
            return nil, fmt.Errorf("row scan failed: %w", err)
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

func FetchChallengeQuestions(db *sql.DB, challengeID int, module string) ([]GameQuestion, error) {
    query := `
    SELECT
        cq.display_order AS question_order,
        COALESCE(ti.text_content, pi.password_text, ii.content_url) AS content,
        c.points_max,
        COALESCE(
            ti.label_real_ai::text,
            pi.strength_label::text,
            ii.label_real_ai::text
        ) AS answer,
        cq.challenge_id,
        COALESCE(pi.explanation, ti.explanation, ii.explanation) AS explanation,
        COALESCE(pi.tips, ti.tips, ii.tips) AS tips
    FROM challenge_question cq
    JOIN challenge c ON cq.challenge_id = c.challenge_id
    JOIN module m ON c.module_id = m.module_id
    LEFT JOIN text_item ti ON cq.text_item_id = ti.text_item_id
    LEFT JOIN password_item pi ON cq.password_item_id = pi.password_item_id
    LEFT JOIN image_item ii ON cq.image_item_id = ii.image_item_id
    WHERE m.code = $1
      AND c.challenge_id = $2
    ORDER BY cq.display_order;
    `

    rows, err := db.Query(query, module, challengeID)
    if err != nil {
        return nil, err
    }
    defer rows.Close()

    var questions []GameQuestion

    for rows.Next() {
        var q GameQuestion
        var explanation, tipsJSON sql.NullString
        
        if err := rows.Scan(
            &q.QuestionOrder, 
            &q.Content, 
            &q.PointsMax, 
            &q.Answer, 
            &q.ChallengeID,
            &explanation,
            &tipsJSON,
        ); err != nil {
            return nil, err
        }
        
        // Handle explanation
        if explanation.Valid {
            q.Explanation = explanation.String
        }
        
        // Parse tips JSON string into []Tip
        if tipsJSON.Valid && tipsJSON.String != "" {
            var tips []Tip
            if err := json.Unmarshal([]byte(tipsJSON.String), &tips); err != nil {
                // If parsing fails, set empty array
                q.Tips = []Tip{}
            } else {
                q.Tips = tips
            }
        } else {
            q.Tips = []Tip{} // Empty array if no tips
        }
        
        questions = append(questions, q)
    }

    if err = rows.Err(); err != nil {
        return nil, err
    }

    return questions, nil
}

func GetTotalPoints(db *sql.DB, childID int) (int, error) {
	var total int
	query := `
		SELECT COALESCE(SUM(points_awarded), 0)
		FROM question_response
		WHERE child_id = $1;
	`
	err := db.QueryRow(query, childID).Scan(&total)
	return total, err
}

func SaveQuestionResponse(db *sql.DB, childID int, challengeID int, cqID int, selectedLabel string, isCorrect bool, points int, moduleCode string) error {
    // Step 1: Check if there's already a correct response for this child, question, AND module
    var existingCorrect bool
    queryCheck := `
        SELECT EXISTS (
            SELECT 1
            FROM question_response
            WHERE child_id = $1 AND challenge_id = $2 AND cq_id = $3 AND module_code = $4 AND is_correct = TRUE
        )
    `
    err := db.QueryRow(queryCheck, childID, challengeID, cqID, moduleCode).Scan(&existingCorrect)
    if err != nil {
        return err
    }

    // Step 2: If already answered correctly for this module, skip saving new response
    if existingCorrect {
        return nil
    }

    // Step 3: Insert the response including module_code
    queryInsert := `
        INSERT INTO question_response (child_id, challenge_id, cq_id, selected_label, is_correct, points_awarded, module_code)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
    `
    _, err = db.Exec(queryInsert, childID, challengeID, cqID, selectedLabel, isCorrect, points, moduleCode)
    return err
}



func UpdateProgress(db *sql.DB, childID int, moduleCode string, challengeID int, questionIndex int, isComplete bool) error {
    // Step 1: Look up numeric module_id from code
    var moduleID int64
    err := db.QueryRow("SELECT module_id FROM module WHERE code=$1", moduleCode).Scan(&moduleID)
    if err != nil {
        if err == sql.ErrNoRows {
            return fmt.Errorf("invalid module code: %s", moduleCode)
        }
        return err
    }

    // Step 2: Fetch current progress status
    var currentStatus string
    queryStatus := `
        SELECT status
        FROM child_module_progress
        WHERE child_id = $1 AND module_id = $2
    `
    err = db.QueryRow(queryStatus, childID, moduleID).Scan(&currentStatus)
    if err != nil && err != sql.ErrNoRows {
        return err
    }

    // Step 3: Do not update if already completed
    if currentStatus == "completed" {
        return nil
    }

    // Step 4: Determine new status
    status := "in_progress"
    if isComplete {
        status = "completed"
    }

    // Step 5: Update progress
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



func FetchModules(db *sql.DB, childID int64) ([]Module, error) {
    rows, err := db.Query(`
        SELECT 
            m.code,
            m.name,
            m.description,
            CASE 
                WHEN mu.child_id IS NOT NULL OR m.is_default_unlocked THEN 'unlocked'
                ELSE 'locked'
            END AS status
        FROM module m
        LEFT JOIN module_unlock mu 
               ON m.module_id = mu.module_id AND mu.child_id = $1
        ORDER BY m.display_order`, childID)
    if err != nil {
        return nil, err
    }
    defer rows.Close()

    modules := []Module{}

    moduleMeta := map[string]map[string]string{
        "M-PASS": {
            "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIbyBzTSirfYrKd2xJN_rF37eK4ak4crhPMg&s",
            "href":  "/challenges/M-PASS",
        },
        "M-TEXT": {
            "image": "https://helios-i.mashable.com/imagery/articles/05ysPoZ4XsaTphnWgwY0g4v/hero-image.fill.size_1248x702.v1729539125.jpg",
            "href":  "/challenges/M-TEXT",
        },
        "M-IMAGES": {
            "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXZUplQ3k-cxMQa6qpTNDG9u-UiS5OQt7oTg&s",
            "href":  "/challenges/M-IMAGES",
        },
    }

    for rows.Next() {
        var code, name, desc, status string
        if err := rows.Scan(&code, &name, &desc, &status); err != nil {
            return nil, err
        }

        meta := moduleMeta[code]

        modules = append(modules, Module{
            Title:  name,
            Desc:   desc,
            Image:  meta["image"],
            Href:   meta["href"],
            Status: status,
        })
    }

    return modules, nil
}

// FetchChallenges fetches all challenges for a given module code
func FetchChallenges(db *sql.DB, moduleCode string) ([]ChallengeResponse, error) {
    // 1. Get module_id for the given code
    var moduleID int64
    err := db.QueryRow(`SELECT module_id FROM module WHERE code = $1`, moduleCode).Scan(&moduleID)
    if err == sql.ErrNoRows {
        return nil, fmt.Errorf("module not found")
    } else if err != nil {
        return nil, err
    }

    // 2. Get all challenges for that module, ordered by display_order
    rows, err := db.Query(`
        SELECT 
            challenge_id, 
            display_order, 
            challenge_type, 
            difficulty
        FROM challenge
        WHERE module_id = $1
        ORDER BY display_order
    `, moduleID)
    if err != nil {
        return nil, err
    }
    defer rows.Close()

    // 3. Images per module (rotate if more challenges than images)
    moduleImages := map[string][]string{
        "M-TEXT": {
            "https://helios-i.mashable.com/imagery/articles/05ysPoZ4XsaTphnWgwY0g4v/hero-image.fill.size_1248x702.v1729539125.jpg",
            "https://images.unsplash.com/photo-1557804506-669a67965ba0",
            "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
            "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2",
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
            "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e",
            "https://images.unsplash.com/photo-1472214103451-9374bd1c798e",
            "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
            "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
            "https://images.unsplash.com/photo-1517694712202-14dd9538aa97",
        },
        "M-IMAGES": {
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXZUplQ3k-cxMQa6qpTNDG9u-UiS5OQt7oTg&s",
            "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d",
            "https://images.unsplash.com/photo-1516117172878-fd2c41f4a759",
            "https://images.unsplash.com/photo-1532009324734-20a7a5813719",
            "https://images.unsplash.com/photo-1524429656589-6633a470097c",
            "https://images.unsplash.com/photo-1530224264768-7ff8c1789d79",
            "https://images.unsplash.com/photo-1519985176271-adb1088fa94c",
            "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
            "https://images.unsplash.com/photo-1516117172878-fd2c41f4a759",
        },
        "M-PASS": {
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNYCa7NFdnN3h1t9otxc2jU9fhUfQP4Iwpug&s",
            "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
            "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
            "https://images.unsplash.com/photo-1517694712202-14dd9538aa97",
            "https://images.unsplash.com/photo-1557804506-669a67965ba0",
            "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
            "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2",
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
            "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e",
            "https://images.unsplash.com/photo-1472214103451-9374bd1c798e",
        },
    }

    challenges := []ChallengeResponse{}
    images := moduleImages[moduleCode]

    for rows.Next() {
        var challengeID int64
        var displayOrder int
        var challengeType, difficulty string
        if err := rows.Scan(&challengeID, &displayOrder, &challengeType, &difficulty); err != nil {
            return nil, err
        }

        // Pick image
        image := images[displayOrder%len(images)]

        

        // Build title, description, href
        title := GetChallengeTitle(moduleCode, difficulty, displayOrder)
        
        desc := fmt.Sprintf("Complete the %s %s challenge.", strings.ToLower(moduleCode[2:]), difficulty)
        href := fmt.Sprintf("/challenges/%s/%s-%d", moduleCode, strings.ToLower(difficulty), challengeID)

        challenges = append(challenges, ChallengeResponse{
            ModuleID:     moduleID,       // <--- new field
            DisplayOrder: displayOrder,   // <--- new field
            ChallengeID:  challengeID,    // optional if needed
            Title:        title,
            Image:        image,
            Desc:         desc,
            Href:         href,
        })
    }

    return challenges, nil
}

// FetchLatestChallenges queries the DB and returns a slice of challenges
func FetchLatestChallenges(db *sql.DB) ([]LatestChallenge, error) {
    rows, err := db.Query(`
        SELECT c.challenge_id, m.code as module_code, c.challenge_type, c.difficulty, c.display_order
FROM challenge c
JOIN module m ON c.module_id = m.module_id
ORDER BY c.challenge_id  DESC  
LIMIT 4;

    `)
    if err != nil {
        return nil, err
    }
    defer rows.Close()

    var challenges []LatestChallenge
    for rows.Next() {
        var ch LatestChallenge
        // Scan into struct fields
        if err := rows.Scan(&ch.ChallengeID, &ch.ModuleCode, &ch.Title, &ch.Difficulty, &ch.DisplayOrder); err != nil {
            return nil, err
        }
        // Build a simple description
        ch.Title = GetChallengeTitle(ch.ModuleCode, ch.Difficulty, ch.DisplayOrder)
        ch.Description = fmt.Sprintf("Complete the %s %s challenge", ch.ModuleCode, ch.Difficulty)
        challenges = append(challenges, ch)
    }

    return challenges, nil
}


func FetchLeaderboard(db *sql.DB, currentChildID int64) ([]LeaderboardEntry, error) {
	// 1. Get leaderboard with correct answers % and ranks
	query := `
	WITH session_scores AS (
	SELECT
		qr.child_id,
		SUM(qr.points_awarded) AS total_points,
		COUNT(DISTINCT qr.challenge_id) AS challenges_played,
		MAX(qr.responded_at) AS last_activity_at,
		COUNT(*) AS total_questions,
		SUM(CASE WHEN qr.is_correct THEN 1 ELSE 0 END) AS correct_answers
	FROM question_response qr
	GROUP BY qr.child_id
),

target_child_time AS (
	SELECT last_activity_at AS target_time
	FROM session_scores
	WHERE child_id = $1
),

filtered AS (
	SELECT 
		ss.*
	FROM session_scores ss
	CROSS JOIN target_child_time t
	WHERE 
		ss.child_id = $1 OR
		(ss.last_activity_at BETWEEN t.target_time - INTERVAL '1 hour' AND t.target_time + INTERVAL '1 hour')
),

ranked_filtered AS (
	SELECT
		*,
		RANK() OVER (ORDER BY total_points DESC) AS rank
	FROM filtered
)

SELECT
	child_id,
	total_points,
	challenges_played,
	last_activity_at,
	rank,
	correct_answers,
	total_questions,
	CASE 
		WHEN total_questions > 0 THEN (correct_answers::float / total_questions) * 100
		ELSE 0
	END AS accuracy
FROM ranked_filtered
ORDER BY rank
LIMIT 40;


	`

	rows, err := db.Query(query , currentChildID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var leaderboard []LeaderboardEntry

	for rows.Next() {
		var entry LeaderboardEntry
		if err := rows.Scan(
			&entry.ChildID,
			&entry.TotalPoints,
			&entry.ChallengesPlayed,
			&entry.LastActivityAt,
			&entry.Rank,
			&entry.CorrectAnswers,
			&entry.TotalQuestions,
			&entry.Accuracy,
		); err != nil {
			return nil, err
		}
		leaderboard = append(leaderboard, entry)
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	return leaderboard, nil
}