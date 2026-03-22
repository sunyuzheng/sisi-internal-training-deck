# 内训演示（静态站点）

FastAPI 单进程托管 `deck/` 下的 Reveal.js 幻灯片，满足 AI Builders 部署要求。

## 本地预览

```bash
python3 -m venv .venv && .venv/bin/pip install -r requirements.txt
PORT=8000 .venv/bin/uvicorn app:app --host 127.0.0.1 --port 8000
```

浏览器打开 http://127.0.0.1:8000/

**新手友好版**（多导读与白话页）：http://127.0.0.1:8000/index-beginner.html  
线上同理：`/index-beginner.html`

## 更新幻灯片内容

在项目根目录执行（同步 `slides/` 到 `deck/`，排除 `.venv`）：

```bash
rsync -a --delete --exclude '.venv' --exclude '__pycache__' ../slides/ ./deck/
```

## 部署到 AI Builders Space

本仓库已对接平台，当前线上地址：

**https://sisi-internal-training-deck.ai-builders.space/**  
新手版：**https://sisi-internal-training-deck.ai-builders.space/index-beginner.html**

源码仓库：**https://github.com/sunyuzheng/sisi-internal-training-deck**

更新幻灯片后：

1. 在仓库根目录执行 `./sync_from_slides.sh`（或手动 rsync，见上文）。
2. `git add deck && git commit -m "..." && git push`
3. 再次触发部署（需已配置 `AI_BUILDER_TOKEN`）：

```bash
export AI_BUILDER_TOKEN='你的平台 API Key'
export DEPLOY_REPO_URL='https://github.com/sunyuzheng/sisi-internal-training-deck'
./deploy_ai_builders.sh
```

推送 GitHub **不会**自动重新部署，必须再调一次部署 API。
