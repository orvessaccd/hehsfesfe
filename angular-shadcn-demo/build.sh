#!/bin/bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR"

# Angular 22 需要 Node >= 22.22.3
if [ -d "$HOME/.nvm/versions/node/v22.22.3" ]; then
  export PATH="$HOME/.nvm/versions/node/v22.22.3/bin:$PATH"
fi

echo "==> Node $(node -v)"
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
