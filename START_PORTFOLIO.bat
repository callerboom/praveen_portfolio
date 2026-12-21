@echo off
title Praveen S - Portfolio Dev Server
cd /d "%~dp0"
echo Starting Praveen S Portfolio at http://127.0.0.1:5173/ ...
echo Keep this window open while viewing the site. Press Ctrl+C to stop.
echo.
start "" "http://127.0.0.1:5173/"
call npm.cmd run dev -- --port 5173 --host 127.0.0.1
pause
