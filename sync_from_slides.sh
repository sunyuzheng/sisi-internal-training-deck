#!/usr/bin/env bash
# 从上级项目的 slides/ 同步到 deck/（排除 .venv）
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
rsync -a --delete \
  --exclude '.venv' \
  --exclude '__pycache__' \
  --exclude '.DS_Store' \
  "$ROOT/slides/" "$(dirname "$0")/deck/"
echo "已同步 $ROOT/slides/ -> deck/"
