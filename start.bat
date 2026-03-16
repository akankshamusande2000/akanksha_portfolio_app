@echo off
echo.
echo ========================================
echo Akanksha Musande - Portfolio Setup
echo ========================================
echo.

if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
    echo Dependencies installed successfully!
) else (
    echo Dependencies already installed.
)

echo.
echo Starting development server...
echo Portfolio will open at: http://localhost:3000
echo.
call npm start
pause
