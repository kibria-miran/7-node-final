#!/bin/bash
# MERN Quest v2 Setup Script

echo "🎮 MERN Quest v2 - Complete Setup"
echo "=================================="
echo ""

# Check MongoDB
echo "📦 Checking MongoDB..."
if pgrep -x mongod > /dev/null; then
    echo "✅ MongoDB is running"
else
    echo "⚠️  MongoDB not running"
    echo ""
    echo "Install MongoDB:"
    echo "  Ubuntu/Debian: sudo apt install -y mongodb"
    echo "  Arch: sudo pacman -S mongodb"
    echo ""
    echo "Start MongoDB:"
    echo "  sudo systemctl start mongodb"
    exit 1
fi

# Run migration
echo ""
echo "🔄 Migrating lessons.json to MongoDB..."
node scripts/migrate.js

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Migration complete!"
    echo ""
    echo "🚀 Starting development server..."
    echo "   Backend  → http://localhost:5000"
    echo "   Frontend → http://localhost:3000"
    echo ""
    npm run dev
else
    echo "❌ Migration failed. Check MongoDB connection."
    exit 1
fi
