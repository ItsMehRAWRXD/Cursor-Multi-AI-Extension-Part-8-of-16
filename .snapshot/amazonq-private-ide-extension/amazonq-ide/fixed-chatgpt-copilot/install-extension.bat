@echo off
echo Installing Fixed ChatGPT Copilot Extension...

REM Find VS Code extensions directory
set "VSCODE_EXTENSIONS=%USERPROFILE%\.vscode\extensions"
set "CURSOR_EXTENSIONS=%USERPROFILE%\.cursor\extensions"

REM Check if directories exist
if exist "%VSCODE_EXTENSIONS%" (
    echo Found VS Code extensions directory: %VSCODE_EXTENSIONS%
    set "TARGET_DIR=%VSCODE_EXTENSIONS%\fixed-chatgpt-copilot"
)

if exist "%CURSOR_EXTENSIONS%" (
    echo Found Cursor extensions directory: %CURSOR_EXTENSIONS%
    set "TARGET_DIR=%CURSOR_EXTENSIONS%\fixed-chatgpt-copilot"
)

if not defined TARGET_DIR (
    echo No extensions directory found. Please install manually.
    echo.
    echo Manual installation:
    echo 1. Copy this entire folder to your VS Code/Cursor extensions directory
    echo 2. Restart VS Code/Cursor
    pause
    exit /b 1
)

REM Copy extension files
echo Copying extension to: %TARGET_DIR%
xcopy /E /I /Y "%CD%" "%TARGET_DIR%"

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ✅ Extension installed successfully!
    echo.
    echo Next steps:
    echo 1. Restart VS Code/Cursor
    echo 2. Press Ctrl+Shift+P and type "Configure API Key"
    echo 3. Enter your OpenAI API key
    echo 4. Press Ctrl+Shift+G to test
    echo.
) else (
    echo.
    echo ❌ Installation failed!
    echo.
    echo Manual installation:
    echo 1. Copy this entire folder to: %TARGET_DIR%
    echo 2. Restart VS Code/Cursor
    echo.
)

pause
