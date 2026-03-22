export const html = `
  <h2 style="margin-bottom:16px;">「5 个人 5 种归因」——这才是需要人来做的事</h2>
  <div style="display:flex; gap:32px; text-align:left; align-items:flex-start;">
    <div style="flex:5; border:1px solid #E2E8F0; border-radius:8px; overflow:hidden;">
      <img src="assets/tencent-shots/ieg-diagnosis.png" alt="诊断页" style="width:100%; display:block;" />
      <p style="font-size:0.45em; color:#94A3B8; padding:8px 14px; border-top:1px solid #E2E8F0;">方案中的诊断页：收集表象，提炼根因</p>
    </div>
    <div style="flex:5;">
      <p>腾讯游戏团队里，不同岗位对「AI 为什么不好用」的归因完全不同：</p>
      <ul class="fragment" style="margin-top:8px;">
        <li>美术：「模型能力不够」</li>
        <li>策划：「自己水平不行」</li>
        <li>程序：「指令不够精确」</li>
      </ul>
      <p class="fragment" style="margin-top:12px;">但真正的根因是同一个：<strong>团队缺少统一的 AI 协作方法和知识组织方式。</strong></p>
      <p class="fragment" style="margin-top:10px; color:#475569;">这种判断力是 AI 替代不了的。AI 可以帮你做归因聚类，但「这是不是真正的根因」，需要人来判断。</p>
    </div>
  </div>
`;
export function initialize() {}
export function cleanup() {}
