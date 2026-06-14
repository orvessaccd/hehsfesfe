#!/bin/bash
set -euo pipefail

# 部署 Angular shadcn demo 到 43 服务器
SERVER="43.248.77.134"
USER="root"
PASS="LVFtSg5ypsHl3q93"
REMOTE_DIR="/opt/angular-shadcn-demo"
PORT=3088

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR"

echo "==> Building project..."
./build.sh

echo "==> Creating deployment package..."
DEPLOY_DIR=$(mktemp -d)
mkdir -p "$DEPLOY_DIR/backend" "$DEPLOY_DIR/frontend/dist/frontend/browser"

cp -r backend/server.js backend/package.json backend/package-lock.json "$DEPLOY_DIR/backend/"
cp -r frontend/dist/frontend/browser/* "$DEPLOY_DIR/frontend/dist/frontend/browser/"

tar czf /tmp/angular-shadcn-demo.tar.gz -C "$DEPLOY_DIR" .
rm -rf "$DEPLOY_DIR"

echo "==> Uploading to server..."
sshpass -p "$PASS" scp -o StrictHostKeyChecking=no -o ConnectTimeout=30 /tmp/angular-shadcn-demo.tar.gz "$USER@$SERVER:/tmp/"

echo "==> Deploying on server..."
sshpass -p "$PASS" ssh -o StrictHostKeyChecking=no -o ConnectTimeout=30 "$USER@$SERVER" bash -s << REMOTE_SCRIPT
set -euo pipefail

REMOTE_DIR="$REMOTE_DIR"
PORT=$PORT

# 安装 Node.js（如未安装）
if ! command -v node &>/dev/null; then
  curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
  apt-get install -y nodejs
fi

# 安装 PM2（如未安装）
if ! command -v pm2 &>/dev/null; then
  npm install -g pm2
fi

mkdir -p "\$REMOTE_DIR"
tar xzf /tmp/angular-shadcn-demo.tar.gz -C "\$REMOTE_DIR"
rm /tmp/angular-shadcn-demo.tar.gz

cd "\$REMOTE_DIR/backend"
npm install --production

# 使用 PM2 管理进程
pm2 delete angular-shadcn-demo 2>/dev/null || true
PORT=\$PORT pm2 start server.js --name angular-shadcn-demo
pm2 save

echo "==> Deployment complete!"
echo "    App running on port \$PORT"
pm2 status angular-shadcn-demo
REMOTE_SCRIPT

echo ""
echo "=========================================="
echo "  部署成功！"
echo "  访问地址: http://${SERVER}:${PORT}"
echo "=========================================="
