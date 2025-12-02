#!/bin/bash
# SkillNova Project Setup Script

echo "🚀 Setting up SkillNova Project..."
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Check if successful
if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully!"
    echo ""
    echo "🎉 SkillNova is ready to run!"
    echo ""
    echo "Available commands:"
    echo "  npm run dev      - Start development server"
    echo "  npm run build    - Build for production"
    echo "  npm run preview  - Preview production build"
    echo "  npm run lint     - Run ESLint"
    echo ""
    echo "👉 Run: npm run dev"
else
    echo "❌ Installation failed. Please try again."
    exit 1
fi
