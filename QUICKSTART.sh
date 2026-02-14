#!/bin/bash
# Quick Start Guide for Dr. Maya Reynolds Website

echo "======================================"
echo "Dr. Maya Reynolds Website"
echo "Quick Start Guide"
echo "======================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed."
    echo "Please install Node.js 18.17 or later from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo ""
echo "======================================"
echo "✨ Setup Complete!"
echo "======================================"
echo ""
echo "🚀 To start the development server, run:"
echo "   npm run dev"
echo ""
echo "Then open:"
echo "   http://localhost:3000"
echo ""
echo "📚 For more information, see:"
echo "   - README.md (overview and features)"
echo "   - DEPLOYMENT.md (detailed setup and deployment)"
echo ""
echo "📝 Next steps:"
echo "   1. Update therapist information in components/"
echo "   2. Add office photos to public/"
echo "   3. Customize colors in tailwind.config.ts"
echo "   4. Update contact info in Footer.tsx"
echo "   5. Deploy to Vercel or your hosting provider"
echo ""
