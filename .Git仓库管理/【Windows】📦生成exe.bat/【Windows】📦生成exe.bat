@echo off
rem Resolve a supported local Python and delegate confirmation and build to Python.
setlocal DisableDelayedExpansion
set "builder=%~dp0..\JobsGitManager\scriptsuild.pyuild.py"
if not exist "%builder%" goto missing_builder
where py.exe >nul 2>nul
if errorlevel 1 goto python_fallback
for %%V in (3.13 3.14 3.12 3.11) do (
    py.exe -%%V -c "import sys; sys.exit(sys.version_info[:2] != tuple(map(int, '%%V'.split('.'))))" >nul 2>nul
    if not errorlevel 1 (
        set "build_python_version=%%V"
        goto build_py
    )
)
:python_fallback
where python.exe >nul 2>nul
if errorlevel 1 goto missing_python
python.exe -c "import sys; sys.exit(not ((3, 11) <= sys.version_info[:2] < (3, 15)))" >nul 2>nul
if errorlevel 1 goto missing_python
python.exe "%builder%" %*
goto end
:build_py
py.exe -%build_python_version% "%builder%" %*
:end
set "build_result=%errorlevel%"
if not "%build_result%"=="0" if "%~1"=="" pause
endlocal & exit /b %build_result%
:missing_builder
>&2 echo The Git manager build script is missing.
if "%~1"=="" pause
endlocal & exit /b 1
:missing_python
>&2 echo A working Python 3.11 through 3.14 is required.
if "%~1"=="" pause
endlocal & exit /b 1
