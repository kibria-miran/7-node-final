#!/bin/bash
# MERN Quest - Start Script

echo "🎮 Starting MERN Quest..."

# Start MongoDB if not running
if ! pgrep -x mongod > /dev/null; then
    echo "📦 Starting MongoDB..."
    mongod --dbpath ~/mongodb-data --port 27017 --bind_ip 127.0.0.1 --nojournal --nounixsocket > ~/mongodb.log 2>&1 &
    sleep 2
fi

# Check MongoDB
if pgrep -x mongod > /dev/null; then
    echo "✅ MongoDB running"
else
    echo "❌ MongoDB failed to start"
    exit 1
fi

# Start backend
echo "🚀 Starting backend server..."
cd "$(dirname "$0")"
node server/index.js &
BACKEND_PID=$!

sleep 2

if ps -p $BACKEND_PID > /dev/null; then
    echo "✅ Backend running on http://localhost:5000"
else
    echo "❌ Backend failed to start"
    exit 1
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  MERN Quest v2 - Ready!"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  Backend:  http://localhost:5000"
echo "  MongoDB:  mongodb://localhost:27017"
echo ""
echo "  Start frontend:"
echo "  cd client && python3 -m http.server 3000"
echo ""
echo "  Stop servers:"
echo "  pkill -f 'node server/index.js'"
echo "  pkill -f 'mongod.*27017'"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
