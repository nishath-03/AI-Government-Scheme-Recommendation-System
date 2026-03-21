@echo off
color 0b
echo =======================================================
echo          SchemeSense AI Project Launcher
echo =======================================================
echo.
echo 1) Starting Backend Express/SQLite Setup...
start "SchemeSense API Server" cmd /k "node server.js"
echo.
echo 2) Providing 3 seconds for database initialization...
timeout /t 3 /nobreak >nul
echo.
echo 3) Opening your beautiful Frontend UI...
start http://localhost:3000
echo.
echo Started Successfully!
echo Important: Keep the other black API window open while using the app!
echo.
pause
