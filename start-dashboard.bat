@echo off
echo Starting KRIDA AI Dashboard...

echo.
echo [1/2] Installing dashboard dependencies...
cd dashboard
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dashboard dependencies
    pause
    exit /b 1
)
echo ✓ Dashboard dependencies installed

echo.
echo [2/2] Starting dashboard...
echo ✓ Dashboard starting on http://localhost:3000
echo ✓ Make sure backend is running on http://localhost:4000
echo.
echo Press Ctrl+C to stop the dashboard
echo.

call npm run dev


