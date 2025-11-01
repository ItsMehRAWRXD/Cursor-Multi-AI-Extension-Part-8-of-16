@echo off
echo Fixing Cursor crash...

REM Kill any running Cursor processes
taskkill /f /im cursor.exe 2>nul
taskkill /f /im "Cursor.exe" 2>nul

REM Clear Cursor cache
if exist "%APPDATA%\Cursor" (
    rmdir /s /q "%APPDATA%\Cursor\logs" 2>nul
    rmdir /s /q "%APPDATA%\Cursor\CachedData" 2>nul
    del "%APPDATA%\Cursor\storage.json" 2>nul
)

REM Clear workspace state
if exist "%APPDATA%\Cursor\User\workspaceStorage" (
    rmdir /s /q "%APPDATA%\Cursor\User\workspaceStorage"
)

REM Start Cursor in safe mode
start "" "C:\Users\%USERNAME%\AppData\Local\Programs\cursor\Cursor.exe" --disable-extensions --disable-gpu

echo Cursor started in safe mode