@echo off
set NODE_OPTIONS=--use-system-ca %NODE_OPTIONS%
"%~dp0.tools\node-v26.15.0-win-x64\node.exe" "%~dp0node_modules\vite\bin\vite.js" %*
