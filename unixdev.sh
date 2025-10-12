set -e

PROJECT_ROOT="$(cd "$(dirname "$0")" && pwd)"

if command -v docker-compose &>/dev/null; then
  DOCKER_COMPOSE="docker-compose"
elif docker compose version &>/dev/null; then
  DOCKER_COMPOSE="docker compose"
else
  echo "Neither docker-compose nor docker compose found in PATH"
  exit 1
fi

open_terminal() {
  local title=$1
  local cmd=$2

  if command -v gnome-terminal &>/dev/null; then
    gnome-terminal -- bash -c "cd '$PROJECT_ROOT'; echo '$title'; $cmd; exec bash" &
  elif command -v xterm &>/dev/null; then
    xterm -T "$title" -e "bash -c \"cd '$PROJECT_ROOT'; $cmd; exec bash\"" &
  elif command -v konsole &>/dev/null; then
    konsole -e bash -c "cd '$PROJECT_ROOT'; $cmd; exec bash" &
  elif [[ "$OSTYPE" == "darwin"* ]]; then
    osascript -e "tell application \"Terminal\" to do script \"cd $PROJECT_ROOT; echo '$title'; $cmd\"" &
  else
    echo "No supported terminal emulator found, running in current shell"
    bash -c "cd '$PROJECT_ROOT'; echo '$title'; $cmd" &
  fi
}

echo "Starting Docker Compose."
cd "$PROJECT_ROOT/docker"
$DOCKER_COMPOSE down
$DOCKER_COMPOSE -f docker-compose.yaml --env-file ../.env up -d
cd ../..

echo "Starting Backend API."
open_terminal "Backend API" "cd back-end/api && go run ."

echo "Starting Frontend."
open_terminal "Frontend" "cd front-end && npm install && npm run dev"

wait