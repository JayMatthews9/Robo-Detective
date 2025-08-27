package main

import (
	"net/http"

	"github.com/gin-gonic/gin"

	_ "github.com/lib/pq"
)


func getPong(c *gin.Context) {

	c.JSON(http.StatusOK, gin.H{"message": "Ping !! :p , lol"})
}