export const html = `
  <h2 style="margin-bottom:12px;">同一件事：聊天做一遍 vs 按管线做一遍</h2>
  <p style="color:#475569; margin-bottom:12px; font-size:0.52em;">左列：每次打开对话框重来。右列：AI 先读齐材料，再按固定步骤跑，产出留在文件里。</p>
  <table style="width:100%; font-size:0.5em; border-collapse:collapse;">
    <thead>
      <tr style="border-bottom:2px solid #E2E8F0;">
        <th style="text-align:left; padding:7px 10px; color:#0F766E; width:11%;">步骤</th>
        <th style="text-align:left; padding:7px 10px; width:34%;">只在聊天里问</th>
        <th style="text-align:left; padding:7px 10px; width:55%;">有规范 + 有流程时</th>
      </tr>
    </thead>
    <tbody>
      <tr class="fragment" style="border-bottom:1px solid #E2E8F0;">
        <td style="padding:7px 10px; font-weight:700;">准备</td>
        <td style="padding:7px 10px;">你口头描述节目，容易漏信息</td>
        <td style="padding:7px 10px;">逐字稿、规范文档、过往好标题都放进项目，AI 一起读</td>
      </tr>
      <tr class="fragment" style="border-bottom:1px solid #E2E8F0;">
        <td style="padding:7px 10px; font-weight:700;">生成</td>
        <td style="padding:7px 10px;">「给我 10 个」——一次就这些</td>
        <td style="padding:7px 10px;">多轮挖卖点 → 多种风格批量生成 → 可轻松到上百条候选</td>
      </tr>
      <tr class="fragment" style="border-bottom:1px solid #E2E8F0;">
        <td style="padding:7px 10px; font-weight:700;">检查</td>
        <td style="padding:7px 10px;">你自己逐条看</td>
        <td style="padding:7px 10px;">可以设「第二道 AI 评审」+ 脚本做数据检查，减少漏网之鱼</td>
      </tr>
      <tr class="fragment" style="border-bottom:1px solid #E2E8F0;">
        <td style="padding:7px 10px; font-weight:700;">迭代</td>
        <td style="padding:7px 10px;">「再来几个」——从新开始扯</td>
        <td style="padding:7px 10px;">把评审意见写回流程里，下一轮针对性改</td>
      </tr>
      <tr class="fragment" style="border-bottom:1px solid #E2E8F0;">
        <td style="padding:7px 10px; font-weight:700;">留下什么</td>
        <td style="padding:7px 10px;">对话框关掉就散</td>
        <td style="padding:7px 10px;">终稿列表 + 决策记录；规范与流程下次还能用，新人也能照跑</td>
      </tr>
    </tbody>
  </table>
  <div class="fragment" style="background:#F0FDFA; border-left:3px solid #0D9488; padding:11px 20px; border-radius:6px; margin-top:12px; font-size:0.5em; color:#0F766E;">
    「第二道 AI 评审」= 换一套提示词，让另一个角色专门挑刺，不是玄学，是为了减少盲区。
  </div>
`;
export function initialize() {}
export function cleanup() {}
