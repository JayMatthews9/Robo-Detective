package main

import "time"

// Analytics

// Internet Access
type SearchForStats struct {
	StartYear int `form:"start_year"`
	EndYear   int `form:"end_year"`
}

type RadarPlotParams struct {
	ChildID int `form:"child_id"`
}

type RadarStat struct {
    ModuleCode           string  `json:"ModuleCode"`
    TotalPoints          int     `json:"TotalPoints"`
    TotalQuestions       int     `json:"TotalQuestions"`
    AvgPointsPerQuestion float64 `json:"AvgPointsPerQuestion"`
}


type StateInternetData struct {
	State                  string  `json:"state"`
	WithInternet           int     `json:"With_Internet"`
	TotalHouseholds        int     `json:"Total_Households"`
	WithInternetPercentage float64 `json:"With_Internet_Percentage"`
}

type YearlyInternetStats struct {
	Year string              `json:"year"`
	Data []StateInternetData `json:"data"`
}

// Online safety concern

type ChartSegment struct {
	Name  string  `json:"name"`
	Value float64 `json:"value"`
	Color string  `json:"color"`
}

type OnlineSafetyStats struct {
	CyberBullying         map[string][]ChartSegment `json:"cyberBullying"`
	InappropriateMaterial map[string][]ChartSegment `json:"inappropriateMaterial"`
}

// Text Game

type GameQuery struct {
	ID     int    `json:"game_id" binding:"required"`
	Module string `json:"module" binding:"required"` 
}

type Tip struct {
    Text      string `json:"text"`
    Highlight string `json:"highlight,omitempty"`
}

type GameQuestion struct {
    QuestionOrder int    `json:"question_order"`
    Content       string `json:"content"`
    PointsMax     int    `json:"points_max"`
    Answer        string `json:"answer"`
    ChallengeID   int    `json:"challenge_id"`
    Explanation   string `json:"explanation"`
    Tips          []Tip  `json:"tips"` // Changed from string to []Tip
}

type PublicQuestion struct {
    QuestionOrder int    `json:"question_order"`
    TextContent   string `json:"text_content"`
    ChallengeID   int    `json:"challenge_id"`
    Explanation   string `json:"explanation"`
    Tips          []Tip  `json:"tips"` // Changed from string to []Tip
}


type TextGameGuess struct {
	ChildID        int  `json:"child_id"`
	ChallengeID    int  `json:"challenge_id"`
	ModuleID       string  `json:"module_id"`
	QuestionNumber int  `json:"question_number"`
	IsAI           bool `json:"ai"` // "ai" maps to IsAI field
}

type TextPwdGameGuess struct {
	ChildID        int  `json:"child_id"`
	ChallengeID    int  `json:"challenge_id"`
	ModuleID       string  `json:"module_id"`
	QuestionNumber int  `json:"question_number"`
	PwdStrength           int `json:"strength_value"` // "ai" maps to IsAI field
}


// Challenge Information

type Challenge struct {
	Title string `json:"title"`
	Image string `json:"image"`
	Desc  string `json:"desc"`
	Href  string `json:"href"`
}

// Children Internet Usage

type ChildrenScreenTimeEntry struct {
	AgeGroup   string `json:"ageGroup"`
	ScreenTime string `json:"screenTime"`
	Count      int    `json:"count"`
}

// Children Mobile Usage

type ChildrenMobileUsageEntry struct {
	CategoryType  string  `json:"categoryType"`
	CategoryValue string  `json:"categoryValue"`
	Year          int     `json:"year"`
	Activity      string  `json:"activity"`
	UsagePercent  float64 `json:"usagePercent"`
}

// Children Mobile Access ByCategory
type ChildrenMobileAccessEntry struct {
    CategoryID         int     `json:"categoryId"`
    CategoryType       string  `json:"categoryType"`
    CategoryValue      string  `json:"categoryValue"`
    Year               int     `json:"year"`
    AccessPercentage   float64 `json:"accessPercentage"`
}


// Modules

type Module struct {
    Title  string `json:"title"`
    Desc   string `json:"desc"`
    Image  string `json:"image"`
    Href   string `json:"href"`
    Status string `json:"status"` // optional if you want locked/unlocked info
}

type ModuleRequest struct {
    ChildID int64 `json:"child_id"`
}

// Challeneges

type ChallengeResponse struct {
    ModuleID     int64  `json:"module_id"`
    DisplayOrder int    `json:"display_order"`
    ChallengeID  int64  `json:"challenge_id"`
    Title        string `json:"title"`
    Image        string `json:"image"`
    Desc         string `json:"desc"`
    Href         string `json:"href"`
}


// Latest Challeneges
type LatestChallenge struct {
    ChallengeID  int    `json:"challenge_id"`
    ModuleCode   string `json:"module_code"`
    Title        string `json:"title"`
    Description  string `json:"description"`
    Difficulty   string `json:"difficulty"`
    DisplayOrder int    `json:"display_order"`
}


// Leaderboard

type LeaderboardEntry struct {
	ChildID          int64
	TotalPoints      int
	ChallengesPlayed int
	LastActivityAt   time.Time
	Rank             int
	CorrectAnswers   int
	TotalQuestions   int
	Accuracy         float64 
}
