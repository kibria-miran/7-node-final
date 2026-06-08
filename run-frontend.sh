#!/bin/bash
# Quick start for MERN Quest

cd "$(dirname "$0")"

echo "🎮 MERN Quest - Starting..."
echo ""

# Check if backend is running
if ! pgrep -f "node server/index.js" > /dev/null; then
    echo "❌ Backend not running!"
    echo "   Run: ./start.sh first"
    exit 1
fi

# Serve frontend
echo "✅ Serving frontend on http://localhost:3000"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  Open: http://localhost:3000"
echo "  Press Ctrl+C to stop"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

cd client && python3 -m http.server 3000 --bind 127.0.0.1
