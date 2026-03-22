export const html = `
  <h2 style="margin-bottom:14px;">为什么「只在网页里聊天」容易到天花板？</h2>
  <p style="color:#475569; margin-bottom:12px; font-size:0.56em;">下表第二列以 Cursor 为例；同类工具（能读文件夹、改文件的编辑器）道理相同。</p>
  <table style="width:100%; font-size:0.52em; border-collapse:collapse;">
    <thead>
      <tr style="border-bottom:2px solid #E2E8F0;">
        <th style="text-align:left; padding:8px 12px; color:#0F766E; width:14%;">对比</th>
        <th style="text-align:left; padding:8px 12px; width:38%;">网页里聊天</th>
        <th style="text-align:left; padding:8px 12px; width:48%;">能读你项目的 AI（如 Cursor）</th>
      </tr>
    </thead>
    <tbody>
      <tr class="fragment" style="border-bottom:1px solid #E2E8F0;">
        <td style="padding:8px 12px; font-weight:700;">材料从哪来</td>
        <td style="padding:8px 12px;">主要靠你每次复制粘贴；容易漏背景</td>
        <td style="padding:8px 12px;">能直接读文件夹里的规范、范文、历史版本</td>
      </tr>
      <tr class="fragment" style="border-bottom:1px solid #E2E8F0;">
        <td style="padding:8px 12px; font-weight:700;">结果放哪</td>
        <td style="padding:8px 12px;">在对话框里，关掉就不好找，难积累</td>
        <td style="padding:8px 12px;">写进文件，下次打开还在，可以当团队资产</td>
      </tr>
      <tr class="fragment" style="border-bottom:1px solid #E2E8F0;">
        <td style="padding:8px 12px; font-weight:700;">怎么改错</td>
        <td style="padding:8px 12px;">你一句句指出问题，它再答一版</td>
        <td style="padding:8px 12px;">可以按规则自检、多轮改，减少你逐句盯</td>
      </tr>
    </tbody>
  </table>
  <div class="fragment" style="background:#1E293B; color:#fff; padding:14px 22px; border-radius:6px; margin-top:16px; font-size:0.52em;">
    核心不是「哪个软件更酷」，而是：<strong>你是在一次次手动指挥</strong>，还是<strong>先把标准和材料备好，让 AI 在固定流程里产出、你来验收</strong>。
  </div>
`;
export function initialize() {}
export function cleanup() {}
