export const html = `
  <h2 style="margin-bottom:18px;">两个 Demo 的共同模式</h2>
  <div style="display:flex; gap:20px; text-align:left;">
    <div style="flex:1; display:flex; flex-direction:column; gap:10px;">
      <div style="background:#0D9488; color:#fff; border-radius:8px; padding:16px 20px;">
        <h3 style="font-size:0.68em; color:#fff; margin-bottom:6px;">人做了什么</h3>
        <div style="display:flex; gap:16px; font-size:0.88em;">
          <div style="flex:1;"><span style="opacity:0.7;">标题管线</span><br>定义好标题的标准<br>设计工作流</div>
          <div style="flex:1;"><span style="opacity:0.7;">腾讯培训</span><br>调研、归因、方案设计<br>关键叙事和沟通</div>
        </div>
      </div>
      <div style="border:1px solid #E2E8F0; border-radius:8px; padding:16px 20px; background:#fff;">
        <h3 style="font-size:0.68em; color:#475569; margin-bottom:6px;">AI 做了什么</h3>
        <div style="display:flex; gap:16px; font-size:0.88em; color:#475569;">
          <div style="flex:1;">大量生成、交叉评审<br>节奏检查、格式对齐</div>
          <div style="flex:1;">文档排版、样式统一<br>访谈结构化、方案草稿</div>
        </div>
      </div>
    </div>
    <div style="flex:0 0 340px; display:flex; flex-direction:column; gap:10px;">
      <div class="fragment" style="background:#F0FDFA; border-left:3px solid #0D9488; border-radius:6px; padding:16px 20px;">
        <h3 style="font-size:0.68em; color:#0F766E; margin-bottom:6px;">核心资产</h3>
        <p style="color:#0F766E; margin:0; font-size:0.88em;">
          <strong>标题管线</strong>：guideline + skill 文件<br>下次复用，新人可跑<br><br>
          <strong>腾讯培训</strong>：设计系统 + 生成脚本<br>下个客户直接复用
        </p>
      </div>
      <div class="fragment" style="background:#111827; border-radius:6px; padding:16px 20px;">
        <h3 style="font-size:0.68em; color:#fff; margin-bottom:6px;">和 ChatGPT 的根本区别</h3>
        <p style="color:#94A3B8; margin:0; font-size:0.88em;">
          从「帮我想几个标题」→ <span style="color:#0D9488;">可复制的生产管线</span><br>
          从「帮我写个文档」→ <span style="color:#0D9488;">系统化的专业交付</span>
        </p>
      </div>
    </div>
  </div>
`;
export function initialize() {}
export function cleanup() {}
