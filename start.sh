#!/bin/bash

# Smart Helmet Dashboard - Quick Start Script

echo ""
echo "=========================================="
echo "Smart Helmet Dashboard - Start Script"
echo "=========================================="
echo ""

# Check if MongoDB is running
echo "Checking MongoDB..."
if pgrep -x "mongod" > /dev/null; then
    echo "MongoDB is running ✓"
else
    echo "WARNING: MongoDB is not running!"
    echo "Please start MongoDB with: mongod"
    echo ""
fi

# Start Backend
echo ""
echo "Starting Backend Server..."
cd backend
npm install
npm run dev &
BACKEND_PID=$!
cd ..

# Wait a bit for backend to start
sleep 3

# Start Frontend
echo ""
echo "Starting Frontend Server..."
cd frontend
npm install
npm start &
FRONTEND_PID=$!
cd ..

echo ""
echo "=========================================="
echo "Services Starting:"
echo "- Backend: http://localhost:5000"
echo "- Frontend: http://localhost:3000"
echo "- MongoDB: mongodb://localhost:27017/helmet_project"
echo "=========================================="
echo ""
echo "Press Ctrl+C to stop both services"
echo ""

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID
