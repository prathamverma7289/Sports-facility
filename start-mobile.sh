#!/bin/bash

echo "Starting KRIDA AI Mobile App..."

echo ""
echo "[1/2] Installing mobile dependencies..."
cd mobile
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to install mobile dependencies"
    exit 1
fi
echo "✓ Mobile dependencies installed"

echo ""
echo "[2/2] Starting Expo development server..."
echo "✓ Mobile app starting..."
echo "✓ Install Expo Go on your phone and scan the QR code"
echo "✓ Make sure backend is running on http://localhost:4000"
echo ""
echo "Press Ctrl+C to stop the mobile app"
echo ""

npx expo start


