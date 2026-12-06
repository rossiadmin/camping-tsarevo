@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js is not installed. Download the LTS version from https://nodejs.org and run this file again. & pause & exit /b)
if not exist node_modules call npm install
start "" http://localhost:4321
call npm run dev
