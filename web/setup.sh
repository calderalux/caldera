#!/bin/bash

echo "🚀 Setting up Expajo Web App..."

# Install dependencies
echo "📦 Installing dependencies..."
pnpm install

# Check if installation was successful
if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully!"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

# Run type check
echo "🔍 Running type check..."
pnpm type-check

if [ $? -eq 0 ]; then
    echo "✅ Type check passed!"
else
    echo "⚠️  Type check failed, but continuing..."
fi

# Run linting
echo "🧹 Running linter..."
pnpm lint

if [ $? -eq 0 ]; then
    echo "✅ Linting passed!"
else
    echo "⚠️  Linting failed, but continuing..."
fi

echo ""
echo "🎉 Setup complete! You can now run:"
echo "  pnpm dev          - Start development server"
echo "  pnpm test         - Run unit tests"
echo "  pnpm test:e2e     - Run E2E tests"
echo "  pnpm storybook    - Start Storybook"
echo ""
echo "🌐 Visit http://localhost:3000 to see the app"
echo "🧪 Visit http://localhost:3000/test to see component tests"

