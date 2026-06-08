#!/bin/bash
# MERN Quest - One command to run everything

cd "$(dirname "$0")"

echo "🎮 MERN Quest - Starting All Services"
echo ""

# Start MongoDB
if ! pgrep -f "mongod.*27017" > /dev/null; then
    echo "📦 Starting MongoDB..."
    mongod --dbpath ~/mongodb-data --port 27017 --bind_ip 127.0.0.1 --nojournal --nounixsocket > ~/mongodb.log 2>&1 &
    sleep 2
fi

# Start backend
if ! pgrep -f "node server/index.js" > /dev/null; then
    echo "🚀 Starting backend..."
    node server/index.js > /tmp/mernquest-backend.log 2>&1 &
    sleep 2
fi

# Start frontend
echo "🌐 Starting frontend..."
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  🎮 MERN QUEST IS READY!"
echo ""
echo "  Open: http://localhost:3000"
echo ""
echo "  Backend:  http://localhost:5000"
echo "  MongoDB:  mongodb://localhost:27017"
echo ""
echo "  Press Ctrl+C to stop frontend"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

cd client && python3 -m http.server 3000 --bind 127.0.0.1
