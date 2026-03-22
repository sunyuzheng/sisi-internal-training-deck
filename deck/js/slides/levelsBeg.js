export const html = `
  <h2 style="margin-bottom:16px;">听完之后，可以怎么迈出第一步？</h2>
  <div style="display:flex; gap:22px; text-align:left;">
    <div class="fragment" style="flex:1; border:1px solid #E2E8F0; border-radius:8px; padding:20px 22px; background:#fff;">
      <h3 style="font-size:0.72em; color:#1E293B; margin-bottom:10px;">你还主要在网页里用 AI</h3>
      <p style="color:#475569;">选一件<strong>每周都做</strong>的小事（如周报、标题、回复模板），建一个文件夹，里面放：说明文档 + 历史范例。试着用<strong>能读文件夹的工具</strong>（不必一定是 Cursor）让它按文件来做。先体会「有材料」和「没材料」的差别。</p>
    </div>
    <div class="fragment" style="flex:1; border:2px solid #0D9488; border-radius:8px; padding:20px 22px; background:#fff;">
      <h3 style="font-size:0.72em; color:#0D9488; margin-bottom:10px;">你已经会用 Cursor 一类工具</h3>
      <p style="color:#475569;">挑一个场景，写一页<strong>「好的标准」</strong>（哪怕只有十条 bullet），保存成 markdown，让 AI 每次先读它再干活。你会明显感觉产出稳定很多。</p>
    </div>
    <div class="fragment" style="flex:1; border:1px solid #E2E8F0; border-radius:8px; padding:20px 22px; background:#fff;">
      <h3 style="font-size:0.72em; color:#1E293B; margin-bottom:10px;">你已经在跑流程</h3>
      <p style="color:#475569;">加一层<strong>自动检查</strong>：第二个提示词专门挑错，或写个小脚本检查格式/长度/关键词。目标是从「偶尔好用」变成「团队谁跑都差不多」。</p>
    </div>
  </div>
  <div style="margin-top:16px; font-size:0.48em; color:#94A3B8; text-align:left;">工具名会变，顺序不变：材料 → 标准 → 流程 → 验收 → 沉淀。</div>
`;
export function initialize() {}
export function cleanup() {}
