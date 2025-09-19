#!/bin/bash

echo "Starting KRIDA AI Dashboard..."

echo ""
echo "[1/2] Installing dashboard dependencies..."
cd dashboard
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to install dashboard dependencies"
    exit 1
fi
echo "✓ Dashboard dependencies installed"

echo ""
echo "[2/2] Starting dashboard..."
echo "✓ Dashboard starting on http://localhost:3000"
echo "✓ Make sure backend is running on http://localhost:4000"
echo ""
echo "Press Ctrl+C to stop the dashboard"
echo ""

npm run dev


