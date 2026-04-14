@echo off
echo Starting AI Use Cases Viewer...
echo.
echo The application will be available at: http://localhost:5000
echo.
echo Press Ctrl+C to stop the server
echo.
python app.py
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ERROR: Failed to start the application!
    echo.
    echo Possible issues:
    echo - Python is not installed or not in PATH
    echo - Dependencies not installed ^(run install.bat first^)
    echo - Excel file is missing from data folder
    echo.
)
pause
