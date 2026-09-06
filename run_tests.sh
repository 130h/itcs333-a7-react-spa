#!/usr/bin/env bash
# ITCS333 A7 — local test runner (mirrors GitHub Actions).
set -euo pipefail
cd "$(dirname "$0")"
if [ ! -d node_modules ]; then
  echo "Installing dependencies (first run only)..."
  npm ci
fi
npx vitest run
