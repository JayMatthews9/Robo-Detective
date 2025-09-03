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
    CyberBullying      map[string][]ChartSegment `json:"cyberBullying"`
    InappropriateMaterial map[string][]ChartSegment `json:"inappropriateMaterial"`
}