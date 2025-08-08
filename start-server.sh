#!/bin/bash
echo "Starting CallHome Travel Node.js Server..."
echo ""
echo "Make sure you have Node.js installed on your system."
echo "If not, download from https://nodejs.org/"
echo "or install using: sudo apt-get install nodejs npm (Ubuntu/Debian)"
echo "or: brew install node (Mac with Homebrew)"
echo ""
echo "Installing dependencies..."
npm install
echo ""
echo "Starting server..."
echo "Your website will be available at: http://localhost:3000"
echo "Press Ctrl+C to stop the server"
echo ""
npm start 