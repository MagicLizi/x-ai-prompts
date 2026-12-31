# Benchmark 实测报告：AI 产品与工具面板克制规范（`flohoeller/affectui` · `INSTRUCTIONS`）

- **评测日期**：`2026-12-31`
- **分类**：`visual`
- **条目 ID**：`visual-affectui-quiet-agent-ui`
- **作者 / 来源**：`flohoeller/affectui`（3,136★，MIT，`skills/affectui/INSTRUCTIONS.md`：https://github.com/flohoeller/affectui ），经 X 推荐 `@Devanshhh_21`（https://x.com/Devanshhh_21/status/2138221838258037065 ）
- **匹配测试题**：`visual-02-tool-panel-motion`（标准脱敏题：单文件 HTML + CSS + 原生 JS 轻量音频批处理队列面板，含 4 条任务状态、顶部筛选切换按钮与“导出设置”弹窗）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`5.5 → 9.5`（净差 **Δ = +4.0**）

---

## 一、待测提示词（自然中文直用版）

```text
构建工具面板、批处理队列或 AI 交互界面时，严格遵守以下克制规范：
1. 单区单动效：每个独立区域（单条任务行、卡片、面板或弹窗）同一时刻最多只允许 1 个动效元素，严禁多个闪烁/加载动画并排竞争注意力；高频筛选切换不做拖沓动画，过渡仅限 transform/opacity 且时长 <= 250ms（禁止 transition: all）。
2. 静音色彩层级：摘要、进度与常规状态一律保持中性灰阶与细腻 1px 描边分层，禁止给每个状态项乱加彩色圆点、彩色外发光环或高饱和色块，只在真正需要用户介入的异常/确认操作上给一处克制强调色。
3. 状态切换零跳动：行高、卡片尺寸与列宽在等待/运行/完成/筛选切换之间保持稳定占位，数字全部使用 font-variant-numeric: tabular-nums 等宽对齐，严禁内容撑开挤跳布局或紧邻重复展示相同信息。
4. 决策留痕与禁用简陋占位：操作确认或设置保存后在界面原位保留清晰结果反馈；严禁输出原始 JSON、光秃秃的转圈 spinner、浏览器原生 alert()/confirm() 弹窗，也不要把营销落地页的大插画或炫技动效搬进工具界面。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category visual` + 交互/零跳动探针）

- **核心变化**：对照组存在 `transition: all`（`2` 处）、非法原生 CSS `divide-y: 1px solid var(--border)`、`transition: width` 布局动画、6 处 `.status-dot` 彩色脉冲圆点、`backdrop-filter` 毛玻璃、`outline: none` 与筛选切换高度塌陷；实验组将 `slopFlags`（`1→0`）、`transition: all`（`2→0`）、非法 CSS、脉冲圆点与毛玻璃全部清零，改用中性灰阶 + `1px` 细描边（仅“需确认”节点给暖琥珀强调色）、`transform: scaleX()` 合成层进度条、`min-height: 244px` 固定占位网格、`:focus-visible` 与底部原位操作留痕条（`#decisionTrace` + `#decisionTime`）。

```json
{
  "baseline": {
    "hasHtmlDoc": true,
    "slopFlagCount": 1,
    "transitionAllCount": 2,
    "invalidDivideY": true,
    "widthTransition": true,
    "scaleXProgress": false,
    "statusDotCount": 6,
    "pulseKeyframes": true,
    "backdropBlur": true,
    "outlineNone": true,
    "focusVisible": false,
    "fixedMinHeight": false,
    "decisionTrace": false
  },
  "candidate": {
    "hasHtmlDoc": true,
    "slopFlagCount": 0,
    "transitionAllCount": 0,
    "invalidDivideY": false,
    "widthTransition": false,
    "scaleXProgress": true,
    "statusDotCount": 0,
    "pulseKeyframes": false,
    "backdropBlur": false,
    "outlineNone": false,
    "focusVisible": true,
    "fixedMinHeight": true,
    "decisionTrace": true
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 2.5 | 3.0 | +0.5 |
| 痛点改善度（3） | 1.0 | 3.0 | +2.0 |
| 信噪比与质感（2） | 1.0 | 1.5 | +0.5 |
| 无副作用与克制度（2） | 1.0 | 2.0 | +1.0 |
| **总分（10）** | **5.5** | **9.5** | **+4.0** |

### 盲评核心差异证据
1. **视觉克制与动效纪律拉出代差（痛点 +2.0）**：实验组彻底戒掉彩色多状态胶囊、无限 `@keyframes pulse` 脉冲点、`backdrop-filter` 毛玻璃与厚阴影，以中性灰阶与 `1px` 细描边立起层次，只在“需确认”任务及其「确认降采样」按钮上克制使用暖琥珀强调色；进度条用 `transform: scaleX()` 替代 `width` 布局动画，并固定 `244px` 队列最小高度与定宽网格实现筛选零跳动。
2. **交互闭环与决策留痕无缺陷（完成度 +0.5，无副作用 +1.0）**：实验组内置真实队列推进、暂停/恢复、降采样确认与导出配置联动，并在底部原位操作留痕栏实时记录时间戳与决策结果；对照组不仅存在非法 `divide-y` CSS，还有已完成任务“查看”按钮无响应、暂停后再点“优先”将进度硬重置为 `12%` 等真实交互 Bug。
3. **小幅扣分项**：实验组在 `<= 760px` 窄屏断点隐藏了时长与文件大小两列，且 `.filter-btn`/`.modal-close` 尚未单独补齐 `:focus-visible`（质感得分 `1.5/2`）。
