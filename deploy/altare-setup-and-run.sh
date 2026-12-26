#!/usr/bin/env bash
# One-Click Deployment & Cloudflare HTTPS Tunnel Script for Owen's Altare Free Container (Ubuntu 24.04 proot, no systemd)
# Usage on Altare: bash altare-setup-and-run.sh
set -euo pipefail

APP_DIR="/root/voltarc-b2b-benchmark"
REPO_URL="https://github.com/lipower588-commits/voltarc-b2b-benchmark.git"
PORT="${PORT:-8090}"

echo "=== [1/4] Checking base packages (curl, git, ca-certificates) ==="
if ! command -v curl >/dev/null 2>&1 || ! command -v git >/dev/null 2>&1; then
  apt-get update -qq
  DEBIAN_FRONTEND=noninteractive apt-get install -y -qq curl git ca-certificates xz-utils
fi

echo "=== [2/4] Ensuring Node.js 22.14+ (with native node:sqlite) & cloudflared ==="
if ! command -v node >/dev/null 2>&1; then
  NODE_VER="v22.14.0"
  curl -fsSL "https://nodejs.org/dist/${NODE_VER}/node-${NODE_VER}-linux-x64.tar.xz" -o /tmp/node.tar.xz
  tar -xJf /tmp/node.tar.xz -C /usr/local --strip-components=1
  rm -f /tmp/node.tar.xz
fi

if ! command -v cloudflared >/dev/null 2>&1; then
  curl -fsSL https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64 -o /usr/local/bin/cloudflared
  chmod +x /usr/local/bin/cloudflared
fi

echo "=== [3/4] Syncing latest repository & prerendering HTML ==="
if [ -d "$APP_DIR/.git" ]; then
  git -C "$APP_DIR" pull --ff-only
else
  git clone "$REPO_URL" "$APP_DIR"
fi

cd "$APP_DIR"
SITE_ORIGIN="${SITE_ORIGIN:-https://voltarc.example.com}" node scripts/build.mjs

echo "=== [4/4] Starting VoltArc SQLite Server + Cloudflare HTTPS Tunnel ==="
pkill -f "node server/index.mjs" 2>/dev/null || true
pkill -f "cloudflared tunnel" 2>/dev/null || true

nohup node server/index.mjs > /root/voltarc-server.log 2>&1 &
sleep 2

if [ -n "${CF_TUNNEL_TOKEN:-}" ]; then
  nohup cloudflared tunnel --no-autoupdate run --token "$CF_TUNNEL_TOKEN" > /root/voltarc-tunnel.log 2>&1 &
  echo "[LIVE] Custom Domain Cloudflare Tunnel active!"
else
  nohup cloudflared tunnel --no-autoupdate --url "http://127.0.0.1:${PORT}" > /root/voltarc-tunnel.log 2>&1 &
  sleep 5
  grep -o 'https://[-a-z0-9]*\.trycloudflare\.com' /root/voltarc-tunnel.log | head -n 1 || cat /root/voltarc-tunnel.log
fi
