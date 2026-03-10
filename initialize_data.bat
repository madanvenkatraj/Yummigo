@echo off
echo Initializing Food Delivery Database...
echo.

echo Checking if backend is running...
curl -s http://localhost:8081/api/data/status > nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Backend server is not running on port 8081
    echo Please start the backend server first using start_all.bat
    pause
    exit /b 1
)

echo Backend server is running.
echo.

echo Initializing data...
curl -X POST http://localhost:8081/api/data/initialize

echo.
echo Checking data status...
curl -X GET http://localhost:8081/api/data/status

echo.
echo Data initialization completed!
echo.
echo You can now:
echo - Access categories at: http://localhost:8081/api/categories
echo - Access food items at: http://localhost:8081/api/food/list
echo - View images at: http://localhost:8081/images/
echo.
pause 