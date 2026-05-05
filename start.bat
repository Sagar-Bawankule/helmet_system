@echo off
REM Smart Helmet Dashboard - Quick Start Script

echo.
echo ==========================================
echo Smart Helmet Dashboard - Start Script
echo ==========================================
echo.

REM Check if MongoDB is running
echo Checking MongoDB...
tasklist /FI "IMAGENAME eq mongod.exe" 2>NUL | find /I /N "mongod.exe">NUL
if "%ERRORLEVEL%"=="0" (
    echo MongoDB is running ✓
) else (
    echo WARNING: MongoDB is not running!
    echo Please start MongoDB with: mongod
    echo.
)

REM Start Backend
echo.
echo Starting Backend Server...
cd backend
start cmd /k "npm install && npm run dev"
cd ..

REM Wait a bit for backend to start
timeout /t 3 /nobreak

REM Start Frontend
echo.
echo Starting Frontend Server...
cd frontend
start cmd /k "npm install && npm start"
cd ..

echo.
echo ==========================================
echo Services Starting:
echo - Backend: http://localhost:5000
echo - Frontend: http://localhost:3000
echo - MongoDB: mongodb://localhost:27017/helmet_project
echo ==========================================
echo.
pause
