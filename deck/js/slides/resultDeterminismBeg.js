export const html = `
  <h2 style="margin-bottom:16px;">两种习惯：盯过程 vs 盯结果</h2>
  <div style="display:flex; gap:28px; text-align:left;">
    <div class="fragment" style="flex:1; border:1px solid #E2E8F0; border-radius:8px; padding:20px 22px; background:#fff;">
      <h3 style="font-size:0.78em; color:#1E293B; margin-bottom:10px;">习惯 A：一步一步盯着改</h3>
      <p style="color:#475569;">写一句要求 → 看 AI 回什么 → 不满意再写一句 → 再改……你很累，而且 AI 产出多少，取决于你能盯多久。</p>
    </div>
    <div class="fragment" style="flex:1; border:2px solid #0D9488; border-radius:8px; padding:20px 22px; background:#fff;">
      <h3 style="font-size:0.78em; color:#0D9488; margin-bottom:10px;">习惯 B：先说好「怎样算过关」</h3>
      <p style="color:#475569;">先把标准、样例、禁忌写清楚 → 让 AI 按步骤多轮生成和自查 → 你只在最后验收、拍板。人的时间花在定义「好」，而不是花在每一句纠错上。</p>
    </div>
  </div>
  <div class="fragment" style="background:#F0FDFA; border-left:3px solid #0D9488; padding:14px 22px; border-radius:6px; margin-top:16px; font-size:0.53em; color:#0F766E;">
    当 AI 一天能写出远超你阅读速度的文字时，真正管用的是：<strong>验收标准是否清楚</strong>，而不是你看得有多细。
  </div>
`;
export function initialize() {}
export function cleanup() {}
