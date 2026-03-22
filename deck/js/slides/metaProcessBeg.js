export const html = `
  <h2 style="margin-bottom:12px;">这份讲义本身，是怎么做出来的？</h2>
  <p style="color:#475569; margin-bottom:10px; font-size:0.5em;">右列「对应产物」= 电脑里真实存在的文件或文件夹，方便你对照「人说一句、AI 落一盘」的节奏。</p>
  <div style="display:flex; gap:20px; text-align:left;">
    <div style="flex:1;">
      <table style="width:100%; font-size:0.44em; border-collapse:collapse;">
        <thead>
          <tr style="border-bottom:2px solid #E2E8F0;">
            <th style="text-align:left; padding:6px 8px; color:#0F766E; width:7%;"></th>
            <th style="text-align:left; padding:6px 8px; width:22%;">人（很短）</th>
            <th style="text-align:left; padding:6px 8px; width:24%;">AI（很重）</th>
            <th style="text-align:left; padding:6px 8px; width:24%; color:#94A3B8;">落在哪</th>
          </tr>
        </thead>
        <tbody>
          <tr class="fragment" style="border-bottom:1px solid #E2E8F0;">
            <td style="padding:6px 8px; font-weight:700; color:#0F766E;">1</td>
            <td style="padding:6px 8px;">给问卷表</td>
            <td style="padding:6px 8px;">读表、归纳大家关心什么</td>
            <td style="padding:6px 8px; color:#94A3B8; font-family:monospace; font-size:0.95em;">小私董AI内训练调研.xlsx</td>
          </tr>
          <tr class="fragment" style="border-bottom:1px solid #E2E8F0;">
            <td style="padding:6px 8px; font-weight:700; color:#0F766E;">2</td>
            <td style="padding:6px 8px;">说两个案例要讲啥</td>
            <td style="padding:6px 8px;">读案例文件夹、写大纲</td>
            <td style="padding:6px 8px; color:#94A3B8; font-family:monospace; font-size:0.95em;">podcast_title/ 等</td>
          </tr>
          <tr class="fragment" style="border-bottom:1px solid #E2E8F0;">
            <td style="padding:6px 8px; font-weight:700; color:#0F766E;">3–5</td>
            <td style="padding:6px 8px;">口头反馈「不好看」「要横屏」等</td>
            <td style="padding:6px 8px;">整份 Deck 重写、换框架、重排版</td>
            <td style="padding:6px 8px; color:#94A3B8; font-family:monospace; font-size:0.95em;">内训演示*.html → slides/</td>
          </tr>
          <tr class="fragment" style="border-bottom:1px solid #E2E8F0;">
            <td style="padding:6px 8px; font-weight:700; color:#0F766E;">6</td>
            <td style="padding:6px 8px;">说「总结成可复用说明」</td>
            <td style="padding:6px 8px;">写成 Skill 文档，下次照着做</td>
            <td style="padding:6px 8px; color:#94A3B8; font-family:monospace; font-size:0.95em;">~/.cursor/skills/…</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="fragment" style="flex:0 0 220px; display:flex; flex-direction:column; gap:10px; align-self:center;">
      <div style="background:#F0FDFA; border-left:3px solid #0D9488; padding:12px 14px; border-radius:6px; font-size:0.44em; color:#0F766E; line-height:1.55;">
        <strong>人的时间</strong> 主要在判断与反馈；<br><strong>写页面、改样式、导出 PDF</strong> 交给 AI。
      </div>
      <div style="background:#1E293B; padding:12px 14px; border-radius:6px; font-size:0.44em; color:#fff; line-height:1.55;">
        整份 Deck 曾<strong>推倒重来多次</strong>——用传统幻灯片会很难下决心改；用文件 + AI，改版的成本很低。
      </div>
    </div>
  </div>
`;
export function initialize() {}
export function cleanup() {}
