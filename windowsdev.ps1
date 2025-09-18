$ErrorActionPreference = "Stop"

$PROJECT_ROOT = Split-Path -Parent $MyInvocation.MyCommand.Path

if (Get-Command docker-compose -ErrorAction SilentlyContinue) {
    $DOCKER_COMPOSE = "docker-compose"
} elseif (& docker compose version 2>$null) {
    $DOCKER_COMPOSE = "docker compose"
} else {
    Write-Host "Neither docker-compose nor docker compose found in PATH"
    exit 1
}

Write-Host "Starting Docker Compose."
Set-Location "$PROJECT_ROOT/docker"
& $DOCKER_COMPOSE down
& $DOCKER_COMPOSE -f docker-compose.yaml --env-file ../.env up -d

Write-Host "Opening backend API in new window."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PROJECT_ROOT/back-end/api'; go run ."

Write-Host "Opening frontend in new window."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PROJECT_ROOT/front-end'; npm install; npm run dev"

Write-Host "Dev environment is running (Docker + Backend + Frontend)."