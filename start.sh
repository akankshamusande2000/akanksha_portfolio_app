#!/bin/bash

echo ""
echo "========================================"
echo "Akanksha Musande - Portfolio Setup"
echo "========================================"
echo ""

if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
    echo "Dependencies installed successfully!"
else
    echo "Dependencies already installed."
fi

echo ""
echo "Starting development server..."
echo "Portfolio will open at: http://localhost:3000"
echo ""
npm start
