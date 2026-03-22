#!/bin/bash
# Ham Shack Clock Start Script

# Ensure we are in the script's directory
DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" &> /dev/null && pwd )"
cd "$DIR"

echo "Starting Ham Shack Clock Service..."
cd backend
python3 main.py &
BACKEND_PID=$!

echo "Ham Shack Clock backend is running on http://localhost:8000"
echo "Press [CTRL+C] to stop."

# Wait for services to be ready
sleep 3

# Optional: Launch Chromium in Kiosk Mode
# chromium-browser --kiosk http://localhost:8000 &

trap "kill $BACKEND_PID; exit" INT TERM
wait
