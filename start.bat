@echo off
echo ========================================
echo Employee Gift Portal - Quick Start
echo ========================================
echo.
echo Starting JSON Server on port 3000...
echo Open http://localhost:3000 to see the API
start cmd /k "json-server --watch db.json --port 3000"
echo.
echo Waiting 3 seconds before starting dev server...
timeout /t 3
echo.
echo Starting React Dev Server...
echo Open http://localhost:5173 in your browser
start cmd /k "npm run dev"
echo.
echo Both servers are starting. Please wait...
echo Press any key to close this window.
pause
