@echo off
rem Relative text launcher. Git changes require confirmation inside the GUI.
setlocal
chcp 65001 >nul
set "jobs_source=%~dp0.Git仓库管理"
if exist "%jobs_source%\NUL" attrib +h "%jobs_source%" >nul 2>nul
powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -File "%jobs_source%\WindowsOS\launch.ps1" -Repository "%~dp0."
exit /b %errorlevel%
