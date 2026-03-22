export const html = `
  <h2 style="margin-bottom:16px;">Cursor 是什么？和网页里聊天差在哪？</h2>
  <div style="display:flex; gap:28px; text-align:left;">
    <div style="flex:1; border:1px solid #E2E8F0; border-radius:8px; padding:22px 24px;">
      <h3 style="font-size:0.76em; color:#475569; margin-bottom:10px;">网页 ChatGPT / 豆包</h3>
      <p style="color:#475569;">像<strong>临时便签</strong>：你打字，它回一段字。关掉网页，上下文容易丢；它<strong>看不见</strong>你电脑里那一堆 Word、表格、项目文件夹。</p>
    </div>
    <div style="flex:1; border:2px solid #0D9488; border-radius:8px; padding:22px 24px; background:#FAFFFE;">
      <h3 style="font-size:0.76em; color:#0D9488; margin-bottom:10px;">Cursor（以及类似的「代码编辑器 + AI」）</h3>
      <p style="color:#475569;">像<strong>坐在你项目旁边的助理</strong>：能打开文件夹、读很多文件、按你的要求<strong>直接改文件、写说明文档、跑小检查</strong>。对话和产出都留在项目里，下次接着用。</p>
    </div>
  </div>
  <div class="fragment" style="background:#1E293B; color:#fff; padding:16px 24px; border-radius:6px; margin-top:18px; font-size:0.54em;">
    后面出现的「Agent」「管线」——你可以先理解成：<span style="color:#0D9488;">让 AI 按步骤干活，并且能读你写好的标准文档。</span>不必纠结产品名。
  </div>
`;
export function initialize() {}
export function cleanup() {}
