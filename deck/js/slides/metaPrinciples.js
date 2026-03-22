export const html = `
  <h2 style="margin-bottom:16px;">制作过程中用到的每一条原则</h2>
  <div style="display:flex; gap:20px; text-align:left;">
    <div style="flex:1; display:flex; flex-direction:column; gap:12px;">
      <div class="fragment" style="border:1px solid #E2E8F0; border-radius:8px; padding:16px 20px; background:#fff;">
        <h3 style="font-size:0.7em; color:#0D9488; margin-bottom:6px;">重新生成 &gt; 修改</h3>
        <p style="color:#475569; margin:0;">Deck 被完整重写了 3 次——每次都是推倒重来，不是逐行修补。因为 AI 生成的边际成本几乎为零，重新生成比精细调试更快、质量更高。</p>
      </div>
      <div class="fragment" style="border:1px solid #E2E8F0; border-radius:8px; padding:16px 20px; background:#fff;">
        <h3 style="font-size:0.7em; color:#0D9488; margin-bottom:6px;">资产积累，越用越快</h3>
        <p style="color:#475569; margin:0;">这次用到的资产：播客标题 Skill、腾讯项目文件、SlidePilot 框架、PDF 导出脚本——全是过去沉淀的。做完之后又多了一个 Skill：SlidePilot Deck 生成。下次做 PPT 会更快。</p>
      </div>
    </div>
    <div style="flex:1; display:flex; flex-direction:column; gap:12px;">
      <div class="fragment" style="border:1px solid #E2E8F0; border-radius:8px; padding:16px 20px; background:#fff;">
        <h3 style="font-size:0.7em; color:#0D9488; margin-bottom:6px;">人做判断，AI 做执行</h3>
        <p style="color:#475569; margin:0;">人只做了高价值的事：选案例、定调性、给反馈（「不好看」「太刻意」「比例不对」）。HTML/CSS 编码、排版调整、文件管理——全部是 AI。</p>
      </div>
      <div class="fragment" style="border:1px solid #E2E8F0; border-radius:8px; padding:16px 20px; background:#fff;">
        <h3 style="font-size:0.7em; color:#0D9488; margin-bottom:6px;">结果确定性，而非过程确定性</h3>
        <p style="color:#475569; margin:0;">没人说「把第 3 页的 margin 改成 24px」——只说「横屏比例不对」「内容太集中」。描述期望结果，让 AI 自己找到路径。</p>
      </div>
    </div>
  </div>
  <div class="fragment" style="background:#1E293B; color:#fff; padding:14px 24px; border-radius:6px; margin-top:14px; font-size:0.53em; text-align:left;">
    结论：你不需要会写代码，也不需要会用 PowerPoint。你需要的是<span style="color:#0D9488;"> 清晰的判断力</span>和<span style="color:#0D9488;"> 把经验变成可复用资产的习惯</span>——剩下的，AI 来做。
  </div>
`;
export function initialize() {}
export function cleanup() {}
