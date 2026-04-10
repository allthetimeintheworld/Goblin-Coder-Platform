#!/bin/bash
# Quick Start Script for Goblin Coder Interview Platform MVP
# Run this to start the development server

echo "🚀 Starting Goblin Coder Interview Platform..."
echo ""
echo "📍 Project Location: /home/j/Desktop/goblin-coder-interview-platform"
echo ""

cd /home/j/Desktop/goblin-coder-platform

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo ""
fi

# Check if tailwindcss-animate is installed
if ! grep -q "tailwindcss-animate" package.json; then
    echo "📦 Installing tailwindcss-animate..."
    npm install tailwindcss-animate
    echo ""
fi

echo "✅ All dependencies installed!"
echo ""
echo "🌐 Starting development server..."
echo "   Visit: http://localhost:3000"
echo ""
echo "📄 Available routes:"
echo "   • http://localhost:3000 - Home page"
echo "   • http://localhost:3000/problems - Problem list"
echo "   • http://localhost:3000/problems/is-unique - Problem 1"
echo "   • http://localhost:3000/problems/check-permutation - Problem 2"
echo "   • http://localhost:3000/problems/urlify - Problem 3"
echo "   • http://localhost:3000/leaderboard - Leaderboard"
echo "   • http://localhost:3000/login - Login page"
echo ""
echo "Press Ctrl+C to stop the server"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

npm run dev
