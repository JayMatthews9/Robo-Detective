package games

import (
	"fmt"
	"math/big"
	"unicode"
)

func EstimateTime(password PasswordTime, speed float64) string {
	var entropy = calculateEntrophy(password.Password)
	var length = int64(len(password.Password))
	//Removing password from ram ASAP
	password.Password = ""

	//Using big due to exponentials possibly causing overflow
	attempts := new(big.Int).Exp(big.NewInt(entropy), big.NewInt(length), nil)
	averageAttempts := new(big.Int).Div(attempts, big.NewInt(2))
	seconds := new(big.Float).Quo(new(big.Float).SetInt(averageAttempts), big.NewFloat(speed))

	return convertTime(*seconds)
}

func calculateEntrophy(password string) int64 {
	var hasLower, hasUpper, hasDigit, hasSymbol bool
	for _, ch := range password {
		switch {
		case unicode.IsLower(ch):
			hasLower = true
		case unicode.IsUpper(ch):
			hasUpper = true
		case unicode.IsDigit(ch):
			hasDigit = true
		default:
			hasSymbol = true
		}
		if hasLower && hasUpper && hasDigit && hasSymbol {
			break
		}
	}

	var entropy = int64(0)
	if hasLower {
		entropy += lowercaseSize
	}
	if hasUpper {
		entropy += uppercaseSize
	}
	if hasDigit {
		entropy += digitSize
	}
	if hasSymbol {
		entropy += symbolSize
	}

	return entropy
}

const (
	lowercaseSize = 26
	uppercaseSize = 26
	digitSize     = 10
	symbolSize    = 33

	maxSeconds = 120
	maxMinutes = 120
	maxHours   = 48
	maxDays    = 14
	maxWeeks   = 8
	maxMonths  = 24
)

func convertTime(seconds big.Float) string {
	minute := big.NewFloat(60.0)
	hour := new(big.Float).Mul(minute, big.NewFloat(60.0))
	day := new(big.Float).Mul(hour, big.NewFloat(24.0))
	week := new(big.Float).Mul(day, big.NewFloat(7.0))
	month := new(big.Float).Mul(day, big.NewFloat(30.4))
	year := new(big.Float).Mul(day, big.NewFloat(365.25))

	if seconds.Cmp(big.NewFloat(1.0)) < 0 {
		return "Instantly"
	}

	if seconds.Cmp(big.NewFloat(maxSeconds)) < 0 {
		result, _ := seconds.Int64()
		return fmt.Sprintf("%d seconds", result)
	}

	minutes := new(big.Float).Quo(&seconds, minute)
	if minutes.Cmp(big.NewFloat(maxMinutes)) < 0 {
		result, _ := minutes.Int64()
		return fmt.Sprintf("%d minutes", result)
	}

	hours := new(big.Float).Quo(&seconds, hour)
	if hours.Cmp(big.NewFloat(maxHours)) < 0 {
		result, _ := hours.Int64()
		return fmt.Sprintf("%d hours", result)
	}

	days := new(big.Float).Quo(&seconds, day)
	if days.Cmp(big.NewFloat(maxDays)) < 0 {
		result, _ := days.Int64()
		return fmt.Sprintf("%d days", result)
	}

	weeks := new(big.Float).Quo(&seconds, week)
	if weeks.Cmp(big.NewFloat(maxWeeks)) < 0 {
		result, _ := weeks.Int64()
		return fmt.Sprintf("%d weeks", result)
	}

	months := new(big.Float).Quo(&seconds, month)
	if months.Cmp(big.NewFloat(maxMonths)) < 0 {
		result, _ := months.Int64()
		return fmt.Sprintf("%d months", result)
	}

	years := new(big.Float).Quo(&seconds, year)
	result, _ := years.Int64()
	return fmt.Sprintf("%d years", result)
}
