export const html = `
  <h2 style="margin-bottom:14px;">管线怎么跑的，和 ChatGPT 的区别在哪</h2>
  <table style="width:100%; font-size:0.55em; border-collapse:collapse;">
    <thead>
      <tr style="border-bottom:2px solid #E2E8F0;">
        <th style="text-align:left; padding:9px 12px; color:#0F766E; width:12%;">环节</th>
        <th style="text-align:left; padding:9px 12px; width:35%;">ChatGPT 做法</th>
        <th style="text-align:left; padding:9px 12px; width:53%;">管线做法</th>
      </tr>
    </thead>
    <tbody>
      <tr class="fragment" style="border-bottom:1px solid #E2E8F0;">
        <td style="padding:9px 12px; font-weight:700;">输入</td>
        <td style="padding:9px 12px;">「帮我想 10 个标题」</td>
        <td style="padding:9px 12px;">AI 读完逐字稿 + guideline + 过往好标题样本</td>
      </tr>
      <tr class="fragment" style="border-bottom:1px solid #E2E8F0;">
        <td style="padding:9px 12px; font-weight:700;">生成</td>
        <td style="padding:9px 12px;">一次出 10 个，挑一个用</td>
        <td style="padding:9px 12px;">先挖 3 轮卖点，再按 5 种风格分别生成，100+ 候选</td>
      </tr>
      <tr class="fragment" style="border-bottom:1px solid #E2E8F0;">
        <td style="padding:9px 12px; font-weight:700;">质检</td>
        <td style="padding:9px 12px;">你自己看</td>
        <td style="padding:9px 12px;">第二个 Agent 独立评审 + 脚本检查节奏数据</td>
      </tr>
      <tr class="fragment" style="border-bottom:1px solid #E2E8F0;">
        <td style="padding:9px 12px; font-weight:700;">迭代</td>
        <td style="padding:9px 12px;">你说「再来几个」</td>
        <td style="padding:9px 12px;">评审把问题反馈回生成 Agent，AI 针对性改</td>
      </tr>
      <tr class="fragment" style="border-bottom:1px solid #E2E8F0;">
        <td style="padding:9px 12px; font-weight:700;">产出</td>
        <td style="padding:9px 12px;">对话消失了</td>
        <td style="padding:9px 12px;">8-10 条终稿 + 完整决策记录，下次可复用</td>
      </tr>
    </tbody>
  </table>
  <div class="fragment" style="background:#F0FDFA; border-left:3px solid #0D9488; padding:12px 22px; border-radius:6px; margin-top:14px; font-size:0.53em; color:#0F766E;">
    guideline 写一次，skill 写一次，以后每期播客都能复用，团队新人也能跑出老手 80% 的水平。这就是「资产积累」。
  </div>
`;
export function initialize() {}
export function cleanup() {}
