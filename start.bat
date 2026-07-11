@echo off
cd /d "%~dp0"

echo.
echo  Lifecor Consumer Portal
echo  =======================
echo.

where node >nul 2>nul
if %errorlevel% neq 0 (
  echo ERROR: Node.js is not installed.
  echo Download from https://nodejs.org/ and try again.
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo Installing dependencies...
  call npm install
  if %errorlevel% neq 0 (
    echo ERROR: npm install failed.
    pause
    exit /b 1
  )
)

echo.
echo Starting dev server...
echo Open http://localhost:3000 in your browser
echo Press Ctrl+C to stop
echo.

call npm run dev

pause
