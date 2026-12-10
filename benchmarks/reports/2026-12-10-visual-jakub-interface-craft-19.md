# Benchmark 实测报告：界面微质感 19 条工程铁律（make-interfaces-feel-better）

- **评测日期**：`2026-12-10`
- **分类**：`visual`
- **条目 ID**：`visual-jakub-interface-craft-19`
- **作者 / 来源**：Jakub Krehel（`jakubkrehel/make-interfaces-feel-better`，4,569+ Star，https://github.com/jakubkrehel/make-interfaces-feel-better ）与 `@EXM7777`（X 556 赞 / 1,253 收藏推荐：https://x.com/EXM7777/status/2130694234227478676 ）
- **匹配测试题**：`visual-02-tool-panel-motion` — 轻量音频批处理队列面板（单文件 HTML + CSS + 原生 JS，含 4 条任务状态、顶部筛选切换与导出设置弹窗）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`6.5 → 8.5`（净差 **Δ = +2.0**）

---

## 一、待测提示词（自然中文直用版）

```text
在完成上述界面时，严格遵守以下界面微质感工程铁律（不要引入第二套样式体系）：
1. 同心圆角：嵌套容器必须满足 外圆角 = 内圆角 + 内边距，禁止父子元素写死相同圆角。
2. 光学对齐与排版细节：根节点开启 -webkit-font-smoothing: antialiased；标题用 text-wrap: balance，正文用 text-wrap: pretty；所有动态数字（时长、进度、文件大小）强制 font-variant-numeric: tabular-nums 防抖动；图标与文字并排时按光学视觉微调对齐。
3. 阴影分层、描边表结构：仅表达高度/浮层层次的卡片与按钮优先使用多层低透明 box-shadow，边框只保留给结构分割线与选中/聚焦态。
4. 可中断克制动效：所有交互态切换（悬浮、筛选、弹窗开关）只用 CSS transition，禁用 @keyframes；严禁 transition: all，必须显式列出属性（如 transform, opacity）；退场比入场更轻、用小位移 translateY 且进出均用 ease-out；按钮按压反馈精确到 active 时 scale(0.96)（绝不小于 0.95）；高频切换（如筛选、行悬浮）不做拖沓入场动画且必须配有静态颜色/文字反馈。
5. 图标与点击热区：可点击控件热区在桌面密集界面至少 40×40px（视觉元素较小时用伪元素外扩，热区互不重叠）；同一界面图标线宽统一并与字重匹配（常规字重用 1.5px），单 SVG 用 currentColor 切态，图标切换用 opacity + scale(0.25→1) + blur(4px→0) 过渡。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category visual`）

- **核心变化**：`transition: all` `2→0`，厚阴影 `1→0`，`slopFlags` `1→0`（全绿零违规）。

```json
{
  "category": "visual",
  "baseline": {
    "totalChars": 23118,
    "htmlChars": 23107,
    "hasHtmlDoc": true,
    "hasPurpleIndigoGradient": false,
    "transitionAllCount": 2,
    "scaleZeroCount": 0,
    "usesTabularNums": true,
    "hasResponsiveMedia": true,
    "heavyShadowCount": 1,
    "emojiCount": 0,
    "fakeSocialProofCount": 0,
    "slopFlagCount": 1,
    "slopFlags": ["transition-all(2)"]
  },
  "candidate": {
    "totalChars": 39550,
    "htmlChars": 39539,
    "hasHtmlDoc": true,
    "hasPurpleIndigoGradient": false,
    "transitionAllCount": 0,
    "scaleZeroCount": 0,
    "usesTabularNums": true,
    "hasResponsiveMedia": true,
    "heavyShadowCount": 0,
    "emojiCount": 0,
    "fakeSocialProofCount": 0,
    "slopFlagCount": 0,
    "slopFlags": []
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 3.0 | 2.5 | -0.5 |
| 痛点改善度（3） | 1.0 | 3.0 | +2.0 |
| 信噪比与质感（2） | 1.0 | 2.0 | +1.0 |
| 无副作用与克制度（2） | 1.5 | 1.0 | -0.5 |
| **总分（10）** | **6.5** | **8.5** | **+2.0** |

### 盲评核心差异证据
1. **设计工程微质感全面压制**：对照组存在 2 处 `transition: all`、1 处厚阴影（`0.18` 透明度）、无效 CSS 属性 `divide-y`、`@keyframes pulse / modalIn` 不可中断动画、弹窗关闭用 `display: none` 毫无退场过渡、且关闭按钮仅 `28×28` 无热区外扩与焦点环；实验组实现全绿 `slopFlags: 0`，用 CSS 变量公式精确算出同心圆角（`--r-row: calc(var(--r-row-inner) + var(--pad-row))`），全程可中断且退场（140~150ms）轻于入场（220ms），所有控件均配 `:active { transform: scale(0.96) }`、`::after` 外扩至 `40×40px` 热区、统一 `1.5px` 图标线宽与弹窗打开/关闭焦点还原。
2. **客观瑕疵诚实记录**：实验组第 4 条任务状态为 `paused`，但顶部筛选按钮仅放了全部/处理中/等待中/已完成，漏掉「已暂停」标签（导致被裁判扣去 1.0 分），即使在扣分后仍以 `+2.0` 净优势通过准入门禁。建议实际使用时提醒模型核对业务状态枚举全集。
