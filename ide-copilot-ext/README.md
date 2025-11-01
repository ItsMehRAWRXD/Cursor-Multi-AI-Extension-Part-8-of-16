# IDE Copilot Monitor Extension

Copilot-style browser extension that monitors IDE health and bridges to Cursor.

## Quick Install

1. Open `chrome://extensions` or `edge://extensions`
2. Enable "Developer mode"
3. Click "Load unpacked"
4. Select the `ide-copilot-ext` folder
5. Pin the extension to toolbar

## Features

- **Traffic Light Dashboard** - Real-time IDE health status
- **Console Error Monitoring** - Captures and displays IDE errors
- **WebSocket Bridge** - Connects IDE to Cursor for auto-fixes
- **Auto-Fix Button** - One-click problem resolution

## Status Indicators

- ✅ IDE WebSocket - Backend connection
- ✅ Cursor Bridge - Cursor IDE connection  
- ✅ Ollama Local - Local AI models
- ✅ Python Server - HTTP server status

## Usage

1. Open your IDE at `http://localhost:3000` (or any localhost port)
2. Click the extension icon to see live status
3. Red indicators show problems
4. Click "Auto-fix 🔧" to resolve issues automatically

## Configuration

The extension monitors all localhost ports automatically. To customize:

- Edit `manifest.json` host_permissions for specific ports
- Modify `background.js` websocket URLs for your setup
- Update `content-script.js` matches for different IDE URLs

## Auto-Fix Integration

When connected to Cursor, the extension can:
- Remove duplicate script tags
- Restart backend services  
- Add missing health endpoints
- Fix common IDE configuration issues

Works with Cursor's websocket API on port 3001.