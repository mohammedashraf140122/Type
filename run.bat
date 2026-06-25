@echo off
cd /d "%~dp0"
echo Installing dependencies...
call npm install
if errorlevel 1 (
  echo npm install failed. Make sure Node.js is installed: https://nodejs.org
  pause
  exit /b 1
)
echo.
echo Running assignment15...
call npm start
echo.
pause
