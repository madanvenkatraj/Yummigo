@echo off
echo Starting Food Delivery Application...
echo.

echo Starting Backend Server...
start "Backend Server" cmd /k "cd backend\backend && mvn spring-boot:run"

echo Waiting for backend to start...
timeout /t 10 /nobreak > nul

echo Starting Frontend...
start "Frontend" cmd /k "cd frontend && npm install && npm run dev"

echo Starting Admin Panel...
start "Admin Panel" cmd /k "cd admin && npm install && npm run dev"

echo.
echo All services are starting...
echo.
echo Backend: http://localhost:8081
echo Frontend: http://localhost:5173
echo Admin Panel: http://localhost:5174
echo.
echo Press any key to exit this window...
pause > nul 