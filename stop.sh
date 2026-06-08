#!/bin/bash
# MERN Quest - Stop Script

echo "🛑 Stopping MERN Quest..."

# Stop backend
if pgrep -f "node server/index.js" > /dev/null; then
    pkill -f "node server/index.js"
    echo "✅ Backend stopped"
fi

# Stop MongoDB
if pgrep -f "mongod.*27017" > /dev/null; then
    pkill -f "mongod.*27017"
    echo "✅ MongoDB stopped"
fi

if pgrep -f "python3 -m http.server" > /dev/null; then
    pkill -f "python3 -m http.server"
    echo "✅ Frontend stopped"
fi

echo "✅ All services stopped"
