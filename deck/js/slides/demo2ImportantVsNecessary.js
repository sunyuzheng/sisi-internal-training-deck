export const html = `
  <h2 style="margin-bottom:18px;">重要的事 vs 必要但不重要的事</h2>
  <div style="display:flex; gap:28px; text-align:left;">
    <div style="flex:1; border-radius:8px; padding:22px 26px; background:#0D9488; color:#fff;">
      <h3 style="font-size:0.78em; color:#fff; margin-bottom:12px;">🎯 重要 — 人做</h3>
      <p style="color:rgba(255,255,255,0.92); font-size:0.95em; line-height:1.65; margin:0;">
        <strong>调研</strong> · 理解业务真实痛点<br>
        <strong>归因</strong> · 5 个人给 5 种答案，找统一根因<br>
        <strong>设计</strong> · 选方向、定边界、控节奏<br>
        <strong>沟通</strong> · 现场 30 分钟的信任建立
      </p>
    </div>
    <div style="flex:1; border:1px solid #E2E8F0; border-radius:8px; padding:22px 26px; background:#fff;">
      <h3 style="font-size:0.78em; color:#94A3B8; margin-bottom:12px;">⚙️ 必要但不重要 — AI 做</h3>
      <p style="color:#475569; font-size:0.95em; line-height:1.65; margin:0;">
        PPT 排版和视觉对齐<br>
        PDF 文档生成和格式统一<br>
        访谈纪要结构化<br>
        配色 / 字体 / 页脚的一致性
      </p>
    </div>
  </div>
  <div class="fragment" style="background:#111827; color:#fff; padding:16px 26px; border-radius:6px; margin-top:18px; font-size:0.56em; text-align:center;">
    AI 最大的意义不是「帮你做内容」——而是<span style="color:#0D9488; font-weight:700;"> 把必要但不重要的事做掉，让你的时间回到真正重要的事上</span>。
  </div>
`;
export function initialize() {}
export function cleanup() {}
