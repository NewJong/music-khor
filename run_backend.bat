@echo off
chcp 65001 >nul
title KhorMusic backend :4444
cd /d "%~dp0bdexpressjs"
where node >nul 2>nul || (echo Node.js is not installed: https://nodejs.org ^(LTS^) & pause & exit /b)
if not exist "node_modules" (
  echo [setup] npm install, the first time takes a few minutes...
  call npm install || (echo npm install FAILED & pause & exit /b)
)
echo Open: http://localhost:4444/bdmusic (API)
call node server.js
pause
