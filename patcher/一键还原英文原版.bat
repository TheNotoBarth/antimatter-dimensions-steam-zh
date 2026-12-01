@echo off
setlocal
chcp 65001 >nul
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0install-windows.ps1" -Restore %*
set "installerExitCode=%ERRORLEVEL%"
echo(
pause
exit /b %installerExitCode%
