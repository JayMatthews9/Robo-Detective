package main

import (
	"database/sql"

	datamanagement "github.com/Blazkowicz88/Robo-Detective/back-end/data-management"
	"github.com/Blazkowicz88/Robo-Detective/back-end/games"
)

type gamesInterface interface {
	EstimateTime(password games.PasswordTime, speed float64) string
}

type gameStruct struct {
}

func (g gameStruct) EstimateTime(password games.PasswordTime, speed float64) string {
	return games.EstimateTime(password, speed)
}

type dataManagement interface {
	FetchChallengeQuestions(challengeID int, module string) ([]datamanagement.GameQuestion, error)
	FetchParentID() (int64, error)
	CreateChild(parentID int64) (int64, string, error)
	SaveQuestionResponse(childID int, challengeID int, cqID int, selectedLabel string, isCorrect bool, points int, moduleCode string) error
	GetTotalPoints(childID int) (int, error)
	UpdateProgress(childID int, moduleCode string, challengeID int, questionIndex int, isComplete bool) error
	FetchCombinedStats(startYear int, endYear int) ([]datamanagement.YearlyInternetStats, error)
	FetchOnlineSafetyStats() (*datamanagement.OnlineSafetyStats, error)
	FetchChildrenInternetUsageData() (map[string][]datamanagement.ChildrenScreenTimeEntry, error)
	FetchChildrenMobileUsageByCategory() ([]datamanagement.ChildrenMobileUsageEntry, error)
	FetchChildrenMobileAccessByCategory() (map[string]map[int][]datamanagement.ChildrenMobileAccessEntry, error)
	FetchModules(childID int64) ([]datamanagement.Module, error)
	FetchChallenges(moduleCode string) ([]datamanagement.ChallengeResponse, error)
	FetchLatestChallenges() ([]datamanagement.LatestChallenge, error)
	FetchLeaderboard(currentChildID int64) ([]datamanagement.LeaderboardEntry, error)
	FetchRadarPlotStats(childID int) ([]datamanagement.RadarStat, error)
}

type sqlDB struct {
	DB *sql.DB
}

// CreateChild implements dataManagement.
func (s sqlDB) CreateChild(parentID int64) (int64, string, error) {
	return datamanagement.CreateChild(s.DB, parentID)
}

// FetchChallengeQuestions implements dataManagement.
func (s sqlDB) FetchChallengeQuestions(challengeID int, module string) ([]datamanagement.GameQuestion, error) {
	return datamanagement.FetchChallengeQuestions(s.DB, challengeID, module)
}

// FetchChallenges implements dataManagement.
func (s sqlDB) FetchChallenges(moduleCode string) ([]datamanagement.ChallengeResponse, error) {
	return datamanagement.FetchChallenges(s.DB, moduleCode)
}

// FetchChildrenInternetUsageData implements dataManagement.
func (s sqlDB) FetchChildrenInternetUsageData() (map[string][]datamanagement.ChildrenScreenTimeEntry, error) {
	return datamanagement.FetchChildrenInternetUsageData(s.DB)
}

// FetchChildrenMobileAccessByCategory implements dataManagement.
func (s sqlDB) FetchChildrenMobileAccessByCategory() (map[string]map[int][]datamanagement.ChildrenMobileAccessEntry, error) {
	return datamanagement.FetchChildrenMobileAccessByCategory(s.DB)
}

// FetchChildrenMobileUsageByCategory implements dataManagement.
func (s sqlDB) FetchChildrenMobileUsageByCategory() ([]datamanagement.ChildrenMobileUsageEntry, error) {
	return datamanagement.FetchChildrenMobileUsageByCategory(s.DB)
}

// FetchCombinedStats implements dataManagement.
func (s sqlDB) FetchCombinedStats(startYear int, endYear int) ([]datamanagement.YearlyInternetStats, error) {
	return datamanagement.FetchCombinedStats(s.DB, startYear, endYear)
}

// FetchLatestChallenges implements dataManagement.
func (s sqlDB) FetchLatestChallenges() ([]datamanagement.LatestChallenge, error) {
	return datamanagement.FetchLatestChallenges(s.DB)
}

// FetchLeaderboard implements dataManagement.
func (s sqlDB) FetchLeaderboard(currentChildID int64) ([]datamanagement.LeaderboardEntry, error) {
	return datamanagement.FetchLeaderboard(s.DB, currentChildID)
}

// FetchModules implements dataManagement.
func (s sqlDB) FetchModules(childID int64) ([]datamanagement.Module, error) {
	return datamanagement.FetchModules(s.DB, childID)
}

// FetchOnlineSafetyStats implements dataManagement.
func (s sqlDB) FetchOnlineSafetyStats() (*datamanagement.OnlineSafetyStats, error) {
	return datamanagement.FetchOnlineSafetyStats(s.DB)
}

// FetchParentID implements dataManagement.
func (s sqlDB) FetchParentID() (int64, error) {
	return datamanagement.FetchParentID(s.DB)
}

// GetTotalPoints implements dataManagement.
func (s sqlDB) GetTotalPoints(childID int) (int, error) {
	return datamanagement.GetTotalPoints(s.DB, childID)
}

// SaveQuestionResponse implements dataManagement.
func (s sqlDB) SaveQuestionResponse(childID int, challengeID int, cqID int, selectedLabel string, isCorrect bool, points int, moduleCode string) error {
	return datamanagement.SaveQuestionResponse(s.DB, childID, challengeID, cqID, selectedLabel, isCorrect, points, moduleCode)
}

// UpdateProgress implements dataManagement.
func (s sqlDB) UpdateProgress(childID int, moduleCode string, challengeID int, questionIndex int, isComplete bool) error {
	return datamanagement.UpdateProgress(s.DB, childID, moduleCode, challengeID, questionIndex, isComplete)
}

func (s sqlDB) FetchRadarPlotStats(childID int) ([]datamanagement.RadarStat, error) {
	return datamanagement.FetchRadarPlotStats(s.DB, childID)
}
