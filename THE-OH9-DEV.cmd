@echo off
title THE OH9 Development Server
cd /d "%~dp0v2"

where npm >nul 2>nul
if errorlevel 1 (
  echo Node.js or npm could not be found.
  echo Install Node.js and try again.
  pause
  exit /b 1
)

echo Starting THE OH9 at http://localhost:3000
start "" http://localhost:3000
npm run dev

echo.
echo The development server has stopped.
pause
