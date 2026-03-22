export const html = `
  <h2 style="margin-bottom:18px;">你现在在哪，下一步做什么</h2>
  <div style="display:flex; gap:24px; text-align:left;">
    <div class="fragment" style="flex:1; border:1px solid #E2E8F0; border-radius:8px; padding:22px 24px; background:#fff;">
      <h3 style="font-size:0.75em; color:#1E293B; margin-bottom:10px;">只用过 ChatGPT</h3>
      <p style="color:#475569;">把一个你每周都在做的任务，试着用 Cursor 来做。不是因为 Cursor 更好，而是它会让你发现「有上下文」和「没上下文」的巨大差距。</p>
    </div>
    <div class="fragment" style="flex:1; border:2px solid #0D9488; border-radius:8px; padding:22px 24px; background:#fff;">
      <h3 style="font-size:0.75em; color:#0D9488; margin-bottom:10px;">用过 Cursor 但还在逐条 prompt</h3>
      <p style="color:#475569;">挑一个场景，把「好的标准」写成文件，让 AI 读着这些规则去做。你会发现产出稳定性有质的变化。</p>
    </div>
    <div class="fragment" style="flex:1; border:1px solid #E2E8F0; border-radius:8px; padding:22px 24px; background:#fff;">
      <h3 style="font-size:0.75em; color:#1E293B; margin-bottom:10px;">已经在搭流程</h3>
      <p style="color:#475569;">加入自动质检环节——让第二个 Agent 来评审第一个的输出，或者用脚本做量化检查。从「能用」到「可复制」的关键一步。</p>
    </div>
  </div>
`;
export function initialize() {}
export function cleanup() {}
