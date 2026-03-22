export const html = `
  <h2 style="margin-bottom:6px;">小私董们在问卷里的高频需求</h2>
  <p style="color:#475569; margin-bottom:14px;">排名最高的：选题、视频脚本、文案、播客、私域运营、知识库。没有一个是「模型不够好」能解决的——全是流程问题。</p>
  <table style="width:100%; font-size:0.55em; border-collapse:collapse;">
    <thead>
      <tr style="border-bottom:2px solid #E2E8F0;">
        <th style="text-align:left; padding:9px 14px; color:#0F766E; width:20%;">需求</th>
        <th style="text-align:left; padding:9px 14px; width:40%;">瓶颈在哪</th>
        <th style="text-align:left; padding:9px 14px; width:40%;">怎么开始</th>
      </tr>
    </thead>
    <tbody>
      <tr style="border-bottom:1px solid #E2E8F0;">
        <td style="padding:9px 14px;">选题 / 标题</td>
        <td style="padding:9px 14px;">标准在人脑里，AI 没有上下文</td>
        <td style="padding:9px 14px;">先写 guideline，再搭管线</td>
      </tr>
      <tr style="border-bottom:1px solid #E2E8F0;">
        <td style="padding:9px 14px;">视频脚本 / 文案</td>
        <td style="padding:9px 14px;">每次从零开始，无法积累</td>
        <td style="padding:9px 14px;">沉淀品牌语料 + 风格规则文件</td>
      </tr>
      <tr style="border-bottom:1px solid #E2E8F0;">
        <td style="padding:9px 14px;">客服 / 私域话术</td>
        <td style="padding:9px 14px;">回复质量不稳定</td>
        <td style="padding:9px 14px;">标准话术库 + 自动质检规则</td>
      </tr>
      <tr style="border-bottom:1px solid #E2E8F0;">
        <td style="padding:9px 14px;">提案 / 方案</td>
        <td style="padding:9px 14px;">调研和排版都耗时间</td>
        <td style="padding:9px 14px;">设计系统复用 + AI 做格式活</td>
      </tr>
    </tbody>
  </table>
  <div class="fragment" style="background:#F0FDFA; border-left:3px solid #0D9488; padding:12px 22px; border-radius:6px; margin-top:14px; font-size:0.53em; color:#0F766E;">
    共同点：先把「什么是好的」写下来，再让 AI 按这个标准跑。不要跳过第一步直接问 AI。
  </div>
`;
export function initialize() {}
export function cleanup() {}
