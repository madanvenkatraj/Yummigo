Write-Host "Initializing Food Delivery Database..." -ForegroundColor Green
Write-Host ""

# Check if backend is running
Write-Host "Checking if backend is running..." -ForegroundColor Yellow
try {
    $statusResponse = Invoke-RestMethod -Uri "http://localhost:8081/api/data/status" -Method Get
    Write-Host "Backend server is running." -ForegroundColor Green
} catch {
    Write-Host "Error: Backend server is not running on port 8081" -ForegroundColor Red
    Write-Host "Please start the backend server first using start_all.ps1" -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""

# Initialize data
Write-Host "Initializing data..." -ForegroundColor Yellow
try {
    $initResponse = Invoke-RestMethod -Uri "http://localhost:8081/api/data/initialize" -Method Post
    Write-Host "Data initialization response:" -ForegroundColor Cyan
    $initResponse | ConvertTo-Json -Depth 3
} catch {
    Write-Host "Error initializing data:" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
}

Write-Host ""

# Check data status
Write-Host "Checking data status..." -ForegroundColor Yellow
try {
    $statusResponse = Invoke-RestMethod -Uri "http://localhost:8081/api/data/status" -Method Get
    Write-Host "Data status:" -ForegroundColor Cyan
    $statusResponse | ConvertTo-Json -Depth 3
} catch {
    Write-Host "Error checking data status:" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
}

Write-Host ""
Write-Host "Data initialization completed!" -ForegroundColor Green
Write-Host ""
Write-Host "You can now:" -ForegroundColor Yellow
Write-Host "- Access categories at: http://localhost:8081/api/categories" -ForegroundColor White
Write-Host "- Access food items at: http://localhost:8081/api/food/list" -ForegroundColor White
Write-Host "- View images at: http://localhost:8081/images/" -ForegroundColor White
Write-Host ""

Read-Host "Press Enter to exit" 