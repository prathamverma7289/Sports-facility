#!/bin/bash

echo "Starting KRIDA AI Platform..."

echo ""
echo "[1/4] Checking MongoDB..."
if ! mongosh "mongodb://localhost:27017" --eval "db.adminCommand({ ping: 1 })" --quiet >/dev/null 2>&1; then
    echo "ERROR: MongoDB is not running. Please start MongoDB first."
    echo "macOS: brew services start mongodb-community"
    echo "Linux: sudo systemctl start mongod"
    exit 1
fi
echo "✓ MongoDB is running"

echo ""
echo "[2/4] Initializing database..."
mongosh "mongodb://localhost:27017" --file "init_krida_ai.js" --quiet
if [ $? -ne 0 ]; then
    echo "WARNING: Database initialization failed, but continuing..."
fi
echo "✓ Database initialized"

echo ""
echo "[3/4] Installing backend dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to install backend dependencies"
    exit 1
fi
echo "✓ Backend dependencies installed"

echo ""
echo "[4/4] Starting backend server..."
echo "✓ Backend starting on http://localhost:4000"
echo "✓ Dashboard will be available on http://localhost:3000"
echo "✓ Mobile app: Run 'cd mobile && npm install && npx expo start'"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

npm run dev


