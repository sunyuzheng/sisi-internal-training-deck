# 内训演示（静态站点）

FastAPI 单进程托管 `deck/` 下的 Reveal.js 幻灯片，满足 AI Builders 部署要求。

## 本地预览

```bash
python3 -m venv .venv && .venv/bin/pip install -r requirements.txt
PORT=8000 .venv/bin/uvicorn app:app --host 127.0.0.1 --port 8000
```

浏览器打开 http://127.0.0.1:8000/

## 更新幻灯片内容

在项目根目录执行（同步 `slides/` 到 `deck/`，排除 `.venv`）：

```bash
rsync -a --delete --exclude '.venv' --exclude '__pycache__' ../slides/ ./deck/
```

## 部署到 AI Builders Space

1. 将本目录推送到 **公开** GitHub 仓库。
2. 设置环境变量 `AI_BUILDER_TOKEN`（与 Space 平台一致）。
3. 执行：

```bash
./deploy_ai_builders.sh
```

或手动 `POST https://space.ai-builders.com/backend/v1/deployments`（见脚本内 JSON）。
