$ErrorActionPreference = "Stop"

$PROJECT_ROOT = Split-Path -Parent $MyInvocation.MyCommand.Path

Write-Host "Starting Docker Compose."
Set-Location "$PROJECT_ROOT/docker"
docker compose down
docker compose up -d

Write-Host "Opening backend API in new window."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PROJECT_ROOT/back-end/api'; go run ."

Write-Host "Opening frontend in new window."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PROJECT_ROOT/front-end'; npm install; npm run dev"

Write-Host "Dev environment is running (Docker + Backend + Frontend)."