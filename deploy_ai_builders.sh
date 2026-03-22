#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

: "${AI_BUILDER_TOKEN:?请先 export AI_BUILDER_TOKEN}"

REPO_URL="${DEPLOY_REPO_URL:-}"
BRANCH="${DEPLOY_BRANCH:-main}"
SERVICE_NAME="${DEPLOY_SERVICE_NAME:-sisi-internal-training-deck}"

if [[ -z "$REPO_URL" ]]; then
  echo "请设置 DEPLOY_REPO_URL，例如：https://github.com/你的用户名/ppt-site"
  exit 1
fi

export REPO_URL SERVICE_NAME="$SERVICE_NAME" BRANCH="$BRANCH"
BODY=$(python3 - <<'PY'
import json, os
print(json.dumps({
    "repo_url": os.environ["REPO_URL"],
    "service_name": os.environ["SERVICE_NAME"],
    "branch": os.environ["BRANCH"],
    "port": 8000,
}))
PY
)

curl -sS -X POST "https://space.ai-builders.com/backend/v1/deployments" \
  -H "Authorization: Bearer ${AI_BUILDER_TOKEN}" \
  -H "Content-Type: application/json" \
  -d "$BODY"
echo
echo "轮询: GET https://space.ai-builders.com/backend/v1/deployments/${SERVICE_NAME}"
echo "上线: https://${SERVICE_NAME}.ai-builders.space"
