#!/usr/bin/env bash
set -e

echo "=== Starting backend ==="
cd backend
mvn spring-boot:run &
BACKEND_PID=$!
cd ..

echo "=== Starting frontend ==="
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..

# Optional: Run Haskell main program (comment out if not needed)
if [ -d "Re-Implementations/todo-haskell" ]; then
    echo "=== Running Haskell main ==="
    cd Re-Implementations/todo-haskell
    stack run &
    HASKELL_PID=$!
    cd ..
fi

echo "Backend PID: $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"
[ -n "$HASKELL_PID" ] && echo "Haskell PID: $HASKELL_PID"

echo "Application is running. Press Ctrl+C to stop."
wait
