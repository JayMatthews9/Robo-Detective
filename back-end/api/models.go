package main

// Analytics

// Internet Access
type SearchForStats struct {
	StartYear int `form:"start_year"`
	EndYear   int `form:"end_year"`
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

type TextGameQuery struct {
	ID int `form:"game_id" binding:"required"`
}

type PublicQuestion struct {
	QuestionOrder int
	TextContent   string
	ChallengeID   int
}

type TextGameQuestion struct {
	QuestionOrder int    `json:"question_order"`
	TextContent   string `json:"text_content"`
	PointsMax     int    `json:"points_max"`
	Answer        string `json:"answer"`
	ChallengeID   int    `json:"challenge_id"`
}

type TextGameGuess struct {
	ChildID        int  `json:"child_id"`
	ChallengeID    int  `json:"challenge_id"`
	ModuleID       int  `json:"module_id"`
	QuestionNumber int  `json:"question_number"`
	IsAI           bool `json:"ai"` // "ai" maps to IsAI field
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
  CategoryType   string 
  CategoryValue  string  
  Year           int
  Activity       string
  UsagePercent   float64
}

// Children Mobile Access ByCategory
type ChildrenMobileAccessEntry struct {
    Year                   int
    StateID                int
    StateName              string
    WithInternet           int
    TotalHouseholds        int
    WithInternetPercentage float64
}

