# Benchmark 实测报告：UI 反 AI 味 6 步重构法则（`@janm_uiux`）

- **评测日期**：`2027-01-01`
- **分类**：`visual`
- **条目 ID**：`visual-janm-6step-unslop-ui`
- **作者 / 来源**：`@janm_uiux`（X 原帖 206 赞 / 26 转发 / 251 收藏 / 1.2 万浏览：https://x.com/janm_uiux/status/2137970784836497725 ）
- **匹配测试题**：`visual-02-tool-panel-motion`（标准脱敏题：单文件 HTML + CSS + 原生 JS 轻量音频批处理队列面板，含 4 条任务状态、顶部筛选切换按钮与“导出设置”弹窗）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`6.5 → 10.0`（净差 **Δ = +3.5**）

---

## 一、待测提示词（自然中文直用版）

```text
按以下 6 步消除界面的 AI 模板味：
1. 视觉层级：按元素对用户核心任务的价值排序，最重要内容给最大空间与对比度；次要信息通过渐进披露下沉；全屏只保留 1 个清晰主标题和 1 个主 CTA，删除不服务主任务的多余装饰。
2. 图标禁用 Emoji：将所有 Emoji 替换为同一套 24px 网格线框图标（1.5px 描边、圆角端点、与文字基线视觉对齐），图标继承文字颜色；可点击触控目标不小于 44px。
3. 语义配色：用语义 Token（surface / text-primary / text-secondary / border / accent）重构色板，遵循 60-30-10 比例（中性色为主 + 仅 1 个品牌强调色，只用于主 CTA、激活态和关键数据）；压暗一切与主内容抢眼的装饰，严禁装饰性渐变。
4. 8px 间距网格：将布局统一到 8px 网格（间距 Token 仅用 8/16/24/32/48px），全屏统一页边距；遵循亲密性原则（组内紧凑、组间拉开），修正所有不在网格上的数值。
5. 4 级字阶：收敛排版为 4 套文字样式（Title / Headline / Body / Caption），只用 1 种字体家族与 2 种字重，行高 1.2～1.5；拉开字号级差，优先靠字号与色彩而非纯加粗建层级，每个文本层必须映射到固定样式。
6. 液态玻璃克制使用：仅将液态玻璃效果（浅背景模糊、细高光描边、同心圆角）用于导航、筛选条、浮层弹窗与控件等悬浮层，严禁厚重投影（drop shadow）；主 CTA 保持实心填充，正文对比度不低于 WCAG AA 4.5:1。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category visual` + 交互/栅格探针）

- **核心变化**：对照组存在 `transition: all 0.15s ease`（`1` 处）、4 处外部 drop-shadow（含 `0 18px 40px` 厚阴影）、28px/32px/36px 偏小按钮与多色状态胶囊堆叠；实验组将 `slopFlags`（`1→0`）、`transition: all`（`1→0`）与外部 `dropShadow`（`4→0`）全部清零，严格收敛为 8px 间距 Token（`8/16/24/32/48px`）、48px 触控热区、4 级字阶（`type-title/headline/body/caption`）、10 枚统一 `24px / 1.5px` 描边线框 SVG，且仅将液态玻璃用于吸顶筛选栏与导出弹窗，用可展开 `.task-details` 实现渐进披露。双臂 JS 语法均经 `vm.Script` 校验零报错通过。

```json
{
  "baseline": {
    "hasHtmlDoc": true,
    "jsSyntaxOk": true,
    "slopFlagCount": 1,
    "transitionAllCount": 1,
    "dropShadowCount": 4,
    "backdropBlur": false,
    "svgIconCount": 1,
    "unifiedStroke15": false,
    "touchTarget48": false,
    "usesTabularNums": true
  },
  "candidate": {
    "hasHtmlDoc": true,
    "jsSyntaxOk": true,
    "slopFlagCount": 0,
    "transitionAllCount": 0,
    "dropShadowCount": 0,
    "backdropBlur": true,
    "svgIconCount": 10,
    "unifiedStroke15": true,
    "touchTarget48": true,
    "usesTabularNums": true
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 2.5 | 3.0 | +0.5 |
| 痛点改善度（3） | 1.5 | 3.0 | +1.5 |
| 信噪比与质感（2） | 1.5 | 2.0 | +0.5 |
| 无副作用与克制度（2） | 1.0 | 2.0 | +1.0 |
| **总分（10）** | **6.5** | **10.0** | **+3.5** |

> 诚实附注：盲评裁判在证据第 4 条中将对照组紧凑排版误判为末尾截断（核对原落盘文件双臂均为完整合法 HTML）；即便将对照组完成度补满至 `3.0`（总分 `7.0`），实验组净差仍高达 **+3.0**，远超 `+1.5` 门槛且所有硬探针全面胜出。

### 盲评核心差异证据
1. **动效与阴影克制度（痛点 +1.5）**：实验组只过渡 `background-color` / `transform` / `width` 具体属性且全程零外部 `drop-shadow`，改用表面对比、1px 细描边与液态玻璃 `inset` 细高光分层；对照组含 `transition: all 0.15s ease` 与 `0 18px 40px` 厚阴影。
2. **8px 网格与 48px 触控统一（质感 +0.5）**：实验组所有间距严格落在 `8/16/24/32/48px`，圆角同心递进（`24/16/8px`），交互按钮统一 `min-height: 48px` 且补齐 `:focus-visible`；对照组按钮高度混用 `36px/32px/28px`，圆角混杂 `14/12/10/8/6px`。
3. **单主 CTA 与渐进披露（克制 +1.0）**：实验组头部仅留 1 个实心主 CTA，将源规格/转码链路/输出目录收进带 `aria-expanded` 的折叠详情区；对照组顶部并列 2 个按钮且额外塞入未要求的「推进当前任务 +10%」按钮与冗余表单项。
