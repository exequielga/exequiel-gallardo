@echo off
setlocal
title Exequiel Gallardo - Mi trayectoria
cd /d "%~dp0"
where node >nul 2>nul || (echo Instale Node.js 22. & pause & exit /b 1)
call npm run build || (pause & exit /b 1)
call npm run preview -- --open
set "RESULTADO=%ERRORLEVEL%"
if not "%RESULTADO%"=="0" pause
exit /b %RESULTADO%
