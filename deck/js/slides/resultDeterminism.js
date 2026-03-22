export const html = `
  <h2 style="margin-bottom:16px;">控制过程 vs 控制结果</h2>
  <div style="display:flex; gap:28px; text-align:left;">
    <div class="fragment" style="flex:1; border:1px solid #E2E8F0; border-radius:8px; padding:22px 24px; background:#fff;">
      <h3 style="font-size:0.8em; color:#1E293B; margin-bottom:10px;">传统方式：过程确定性</h3>
      <p style="color:#475569;">你写 prompt → 检查输出 → 手动修 → 再写 prompt → 再检查……</p>
      <p style="color:#475569; margin-top:8px;">人控制每一步。听起来踏实，但 AI 产出的上限 = 你审核的带宽。</p>
    </div>
    <div class="fragment" style="flex:1; border:2px solid #0D9488; border-radius:8px; padding:22px 24px; background:#fff;">
      <h3 style="font-size:0.8em; color:#0D9488; margin-bottom:10px;">AI Native：结果确定性</h3>
      <p style="color:#475569;">你定义「什么叫做好」→ 给 AI 规则和上下文 → AI 自己跑、自己检查、自己迭代 → 你验收结果。</p>
      <p style="color:#475569; margin-top:8px;">人的杠杆率最大的地方：定义终点线，而不是在过程中反复纠偏。</p>
    </div>
  </div>
  <div class="fragment" style="background:#F0FDFA; border-left:3px solid #0D9488; padding:14px 24px; border-radius:6px; margin-top:18px; font-size:0.55em; color:#0F766E;">
    当 AI 每天产出的内容远超你能逐行审核的量，能跑起来靠的不是看得仔细，而是验收标准定义得清楚。
  </div>
`;
export function initialize() {}
export function cleanup() {}
