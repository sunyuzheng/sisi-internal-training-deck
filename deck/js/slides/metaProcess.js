export const html = `
  <h2 style="margin-bottom:14px;">这个 Deck 是怎么做出来的</h2>
  <div style="display:flex; gap:24px; text-align:left;">
    <div style="flex:1;">
      <table style="width:100%; font-size:0.48em; border-collapse:collapse;">
        <thead>
          <tr style="border-bottom:2px solid #E2E8F0;">
            <th style="text-align:left; padding:7px 10px; color:#0F766E; width:8%;"></th>
            <th style="text-align:left; padding:7px 10px; width:24%;">人做了什么</th>
            <th style="text-align:left; padding:7px 10px; width:26%;">AI 做了什么</th>
            <th style="text-align:left; padding:7px 10px; width:26%; color:#94A3B8;">对应产物</th>
          </tr>
        </thead>
        <tbody>
          <tr class="fragment" style="border-bottom:1px solid #E2E8F0;">
            <td style="padding:7px 10px; font-weight:700; color:#0F766E;">1</td>
            <td style="padding:7px 10px;">给了一份问卷 Excel</td>
            <td style="padding:7px 10px;">分析 30+ 份问卷，提炼受众画像</td>
            <td style="padding:7px 10px; color:#94A3B8; font-family:'IBM Plex Mono',monospace; font-size:0.92em;">小私董AI内训练调研.xlsx</td>
          </tr>
          <tr class="fragment" style="border-bottom:1px solid #E2E8F0;">
            <td style="padding:7px 10px; font-weight:700; color:#0F766E;">2</td>
            <td style="padding:7px 10px;">描述两个 Demo 意图</td>
            <td style="padding:7px 10px;">读项目文件 + 逐字稿，生成大纲</td>
            <td style="padding:7px 10px; color:#94A3B8; font-family:'IBM Plex Mono',monospace; font-size:0.92em;">podcast_title/ 腾讯企业培训/</td>
          </tr>
          <tr class="fragment" style="border-bottom:1px solid #E2E8F0;">
            <td style="padding:7px 10px; font-weight:700; color:#0F766E;">3</td>
            <td style="padding:7px 10px;">「不好看，换咨询风格」</td>
            <td style="padding:7px 10px;">整个 Deck 全量重写</td>
            <td style="padding:7px 10px; color:#94A3B8; font-family:'IBM Plex Mono',monospace; font-size:0.92em;">内训演示.html → _咨询版.html</td>
          </tr>
          <tr class="fragment" style="border-bottom:1px solid #E2E8F0;">
            <td style="padding:7px 10px; font-weight:700; color:#0F766E;">4</td>
            <td style="padding:7px 10px;">「太刻意，重点讲案例」</td>
            <td style="padding:7px 10px;">参考外部文章 + 素材，再次全量重写</td>
            <td style="padding:7px 10px; color:#94A3B8; font-family:'IBM Plex Mono',monospace; font-size:0.92em;">内训演示_v3.html</td>
          </tr>
          <tr class="fragment" style="border-bottom:1px solid #E2E8F0;">
            <td style="padding:7px 10px; font-weight:700; color:#0F766E;">5</td>
            <td style="padding:7px 10px;">「比例不对，要 16:9」</td>
            <td style="padding:7px 10px;">迁移 SlidePilot，16 页全部重排</td>
            <td style="padding:7px 10px; color:#94A3B8; font-family:'IBM Plex Mono',monospace; font-size:0.92em;">slides/ (reveal.js)</td>
          </tr>
          <tr class="fragment" style="border-bottom:1px solid #E2E8F0;">
            <td style="padding:7px 10px; font-weight:700; color:#0F766E;">6</td>
            <td style="padding:7px 10px;">「总结成 Skill 复用」</td>
            <td style="padding:7px 10px;">沉淀 SlidePilot Skill + PDF 导出 Skill</td>
            <td style="padding:7px 10px; color:#94A3B8; font-family:'IBM Plex Mono',monospace; font-size:0.92em;">~/.cursor/skills/slidepilot-deck/</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="fragment" style="flex:0 0 240px; display:flex; flex-direction:column; gap:12px; align-self:center;">
      <div style="background:#F0FDFA; border-left:3px solid #0D9488; padding:14px 16px; border-radius:6px; font-size:0.46em; color:#0F766E; line-height:1.6;">
        <strong>人均用时</strong><br>
        人：~30 分钟（判断 + 反馈）<br>
        AI：完成全部编码、排版、重构
      </div>
      <div style="background:#1E293B; padding:14px 16px; border-radius:6px; font-size:0.46em; color:#fff; line-height:1.6;">
        <strong>Deck 被完整重写了 3 次</strong><br>
        <span style="color:#94A3B8;">每次重写成本 ≈ 0<br>如果是手工做 PPT？</span>
      </div>
    </div>
  </div>
`;
export function initialize() {}
export function cleanup() {}
