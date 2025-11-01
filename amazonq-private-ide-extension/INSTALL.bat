@echo off
echo Installing Amazon Q Private IDE Extension...
cd /d D:\cursor-multi-ai-extension\amazonq-private-ide-extension
call npm install
call npm run build
echo.
echo Extension built successfully!
echo Package: amazon-q-extension.zip
echo.
timeout /t 3 /nobreak >nul
