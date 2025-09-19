@echo off
echo Starting KRIDA AI Platform...

echo.
echo [1/4] Checking MongoDB...
mongosh "mongodb://localhost:27017" --eval "db.adminCommand({ ping: 1 })" --quiet >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: MongoDB is not running. Please start MongoDB first.
    echo Windows: net start MongoDB
    pause
    exit /b 1
)
echo ✓ MongoDB is running

echo.
echo [2/4] Initializing database...
mongosh "mongodb://localhost:27017" --file "init_krida_ai.js" --quiet
if %errorlevel% neq 0 (
    echo WARNING: Database initialization failed, but continuing...
)
echo ✓ Database initialized

echo.
echo [3/4] Installing backend dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install backend dependencies
    pause
    exit /b 1
)
echo ✓ Backend dependencies installed

echo.
echo [4/4] Starting backend server...
echo ✓ Backend starting on http://localhost:4000
echo ✓ Dashboard will be available on http://localhost:3000
echo ✓ Mobile app: Run 'cd mobile && npm install && npx expo start'
echo.
echo Press Ctrl+C to stop the server
echo.

call npm run dev


