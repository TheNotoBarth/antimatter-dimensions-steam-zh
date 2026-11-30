@echo off
chcp 65001 >nul
title 《反物质维度》Steam 源码级完全汉化 - 一键还原英文原版
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0install-windows.ps1" -Restore
echo.
pause
