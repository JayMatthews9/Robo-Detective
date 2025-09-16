set -e

PROJECT_ROOT="$(cd "$(dirname "$0")" && pwd)"

open_terminal() {
  local title=$1
  local cmd=$2

  if command -v gnome-terminal &>/dev/null; then
    gnome-terminal -- bash -c "cd '$PROJECT_ROOT'; echo '$title'; $cmd; exec bash"
  elif command -v xterm &>/dev/null; then
    xterm -T "$title" -e "bash -c \"cd '$PROJECT_ROOT'; $cmd; exec bash\""
  elif command -v konsole &>/dev/null; then
    konsole -e bash -c "cd '$PROJECT_ROOT'; $cmd; exec bash"
  elif [[ "$OSTYPE" == "darwin"* ]]; then
    osascript -e "tell application \"Terminal\" to do script \"cd $PROJECT_ROOT; echo '$title'; $cmd\""
  else
    echo "⚠️ No supported terminal emulator found, running in current shell"
    eval "cd '$PROJECT_ROOT'; $cmd"
  fi
}

echo "Starting Docker Compose."
cd docker
docker compose down
docker compose up -d
cd ../..

echo "Starting Backend API."
open_terminal "Backend API" "cd back-end/api && go run ."

echo "Starting Frontend."
open_terminal "Frontend" "cd front-end && npm install && npm run dev"

wait