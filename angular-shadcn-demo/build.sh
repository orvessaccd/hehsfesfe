#!/bin/bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR"

echo "==> Building frontend..."
cd frontend
npm install
npm run build
cd ..

echo "==> Installing backend dependencies..."
cd backend
npm install --production
cd ..

echo "==> Build complete!"
echo "    Start with: cd backend && node server.js"
