Write-Host "🚀 Setting up Expajo Web App..." -ForegroundColor Green

# Install dependencies
Write-Host "📦 Installing dependencies..." -ForegroundColor Yellow
pnpm install

# Check if installation was successful
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Dependencies installed successfully!" -ForegroundColor Green
} else {
    Write-Host "❌ Failed to install dependencies" -ForegroundColor Red
    exit 1
}

# Run type check
Write-Host "🔍 Running type check..." -ForegroundColor Yellow
pnpm type-check

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Type check passed!" -ForegroundColor Green
} else {
    Write-Host "⚠️  Type check failed, but continuing..." -ForegroundColor Yellow
}

# Run linting
Write-Host "🧹 Running linter..." -ForegroundColor Yellow
pnpm lint

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Linting passed!" -ForegroundColor Green
} else {
    Write-Host "⚠️  Linting failed, but continuing..." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "🎉 Setup complete! You can now run:" -ForegroundColor Green
Write-Host "  pnpm dev          - Start development server" -ForegroundColor Cyan
Write-Host "  pnpm test         - Run unit tests" -ForegroundColor Cyan
Write-Host "  pnpm test:e2e     - Run E2E tests" -ForegroundColor Cyan
Write-Host "  pnpm storybook    - Start Storybook" -ForegroundColor Cyan
Write-Host ""
Write-Host "🌐 Visit http://localhost:3000 to see the app" -ForegroundColor Magenta
Write-Host "🧪 Visit http://localhost:3000/test to see component tests" -ForegroundColor Magenta

