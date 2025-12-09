# Recipe Generator Setup Script for Windows
Write-Host "================================" -ForegroundColor Cyan
Write-Host "Recipe Generator Setup" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
Write-Host "Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js is installed: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js is not installed. Please install Node.js from https://nodejs.org/" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "================================" -ForegroundColor Cyan
Write-Host "Installing Server Dependencies" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Set-Location -Path "server"
npm install

if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Server dependencies installed successfully!" -ForegroundColor Green
} else {
    Write-Host "✗ Failed to install server dependencies" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "================================" -ForegroundColor Cyan
Write-Host "Installing Client Dependencies" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Set-Location -Path "..\client"
npm install

if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Client dependencies installed successfully!" -ForegroundColor Green
} else {
    Write-Host "✗ Failed to install client dependencies" -ForegroundColor Red
    exit 1
}

Set-Location -Path ".."

Write-Host ""
Write-Host "================================" -ForegroundColor Cyan
Write-Host "Setup Complete!" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next Steps:" -ForegroundColor Yellow
Write-Host "1. Configure server/.env with your GitHub OAuth and OpenAI API credentials" -ForegroundColor White
Write-Host "2. Open two terminals:" -ForegroundColor White
Write-Host "   Terminal 1: cd server && npm start" -ForegroundColor Cyan
Write-Host "   Terminal 2: cd client && npm start" -ForegroundColor Cyan
Write-Host "3. Open http://localhost:3000 in your browser" -ForegroundColor White
Write-Host ""
Write-Host "For detailed instructions, see README.md or QUICKSTART.md" -ForegroundColor Yellow
Write-Host ""
