@echo off
rem Start the Git panel for this repository. Git writes require GUI confirmation.
setlocal DisableDelayedExpansion
set "jobs_engine=%SystemRoot%\System32\WindowsPowerShell\v1.0\powershell.exe"
if not exist "%jobs_engine%" goto missing_engine
set "jobs_codepage="
for /f "tokens=2 delims=:" %%C in ('chcp') do for /f %%N in ("%%C") do set "jobs_codepage=%%N"
if not defined jobs_codepage goto codepage_failed
chcp 65001 >nul
if errorlevel 1 goto codepage_failed
set "jobs_source=%~dp0.Git仓库管理"
chcp %jobs_codepage% >nul
if errorlevel 1 goto codepage_failed
set "jobs_script=%jobs_source%\WindowsOS\launch.ps1"
if not exist "%jobs_script%" goto missing_script
attrib +h "%jobs_source%" >nul 2>nul
if errorlevel 1 >&2 echo The Git manager source directory could not be hidden.
"%jobs_engine%" -NoLogo -NoProfile -ExecutionPolicy Bypass -File "%jobs_script%" -Repository "%~dp0." %*
endlocal & exit /b %errorlevel%
:missing_engine
>&2 echo Windows PowerShell was not found at the system location.
endlocal & exit /b 1
:missing_script
>&2 echo The Git manager PowerShell launcher is missing.
endlocal & exit /b 1
:codepage_failed
>&2 echo The console code page could not be saved, set, or restored.
endlocal & exit /b 1
