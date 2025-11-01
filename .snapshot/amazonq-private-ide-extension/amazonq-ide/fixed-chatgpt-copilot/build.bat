@echo off
echo Building Fixed ChatGPT Copilot Extension...

REM Create out directory if it doesn't exist
if not exist "out" mkdir out

REM Install dependencies
echo Installing dependencies...
npm install

REM Compile TypeScript
echo Compiling TypeScript...
npx tsc

REM Check if compilation was successful
if %ERRORLEVEL% EQU 0 (
    echo.
    echo ✅ Build successful!
    echo.
    echo To install the extension:
    echo 1. Copy the entire 'fixed-chatgpt-copilot' folder to your VS Code extensions directory
    echo 2. Or press F5 in VS Code to run the extension in development mode
    echo.
    echo Extension location: %CD%
) else (
    echo.
    echo ❌ Build failed! Check the errors above.
    echo.
)

pause
