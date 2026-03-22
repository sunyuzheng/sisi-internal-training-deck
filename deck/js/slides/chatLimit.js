export const html = `
  <h2 style="margin-bottom:16px;">聊天窗口的三个天生限制</h2>
  <table style="width:100%; font-size:0.58em; border-collapse:collapse;">
    <thead>
      <tr style="border-bottom:2px solid #E2E8F0;">
        <th style="text-align:left; padding:10px 14px; color:#0F766E; width:15%;">维度</th>
        <th style="text-align:left; padding:10px 14px; width:38%;">聊天窗口（ChatGPT）</th>
        <th style="text-align:left; padding:10px 14px; width:47%;">Agentic 工具（Cursor / Claude Code）</th>
      </tr>
    </thead>
    <tbody>
      <tr class="fragment" style="border-bottom:1px solid #E2E8F0;">
        <td style="padding:10px 14px; font-weight:700;">上下文</td>
        <td style="padding:10px 14px;">每次对话从零开始，你要重新解释背景</td>
        <td style="padding:10px 14px;">读整个文件夹，理解你的项目、规则、历史</td>
      </tr>
      <tr class="fragment" style="border-bottom:1px solid #E2E8F0;">
        <td style="padding:10px 14px; font-weight:700;">持久性</td>
        <td style="padding:10px 14px;">输出在聊天窗里，用完就没了</td>
        <td style="padding:10px 14px;">输出写到文件里，下次还在，可以积累</td>
      </tr>
      <tr class="fragment" style="border-bottom:1px solid #E2E8F0;">
        <td style="padding:10px 14px; font-weight:700;">自我修正</td>
        <td style="padding:10px 14px;">你说「不对」，它才改；你不说，它不知道</td>
        <td style="padding:10px 14px;">有验证环境，自己跑、自己检查、自己改</td>
      </tr>
    </tbody>
  </table>
  <div class="fragment" style="background:#1E293B; color:#fff; padding:16px 24px; border-radius:6px; margin-top:20px; font-size:0.58em;">
    这不是两个产品的功能对比。这是两种<strong>工作方式</strong>的区别——一种是你驱动 AI，另一种是 AI 驱动、你审核结果。
  </div>
`;
export function initialize() {}
export function cleanup() {}
