@echo off
echo =======================================================
echo         SchemeSense AI Full Working Project
echo =======================================================
echo.
echo Starting Backend Database server...
start "SchemeSense Server" cmd /k "node server.js"
echo.
echo Waiting 3 seconds for it to start completely...
timeout /t 3 /nobreak >nul
echo.
echo Opening the beautiful frontend in your default browser...
start http://localhost:3000
exit
