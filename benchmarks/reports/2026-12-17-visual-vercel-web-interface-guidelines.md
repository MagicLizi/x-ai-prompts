# Benchmark 实测报告：Vercel 官方 Web 界面工程铁律（Web Interface Guidelines）

- **评测日期**：`2026-12-17`
- **分类**：`visual`
- **条目 ID**：`visual-vercel-web-interface-guidelines`
- **作者 / 来源**：Vercel Labs（`vercel-labs/agent-skills`，36,016+ Star，源自 `skills/web-design-guidelines/references/command.md`：https://github.com/vercel-labs/agent-skills ）经 `@Dionisselamii` X 热帖推荐（190 赞 / 231 收藏 / 11,467 浏览：https://x.com/Dionisselamii/status/2131795878436384888 ）
- **匹配测试题**：`visual-02-tool-panel-motion`（标准合成题）— 单文件 HTML + CSS + 原生 JS 轻量音频批处理队列面板（4 条任务状态含时长/进度/文件大小、顶部筛选切换按钮与“导出设置”弹窗）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`6.5 → 9.0`（净差 **Δ = +2.5**）

---

## 一、待测提示词（自然中文直用版）

```text
构建或改造 Web 界面时，必须逐条遵守以下前端工程与交互细节硬规范：
1. 可访问性与语义：动作按钮必须用 `<button>`、跳转用 `<a>`（禁止 `<div onClick>`）；纯图标按钮必须带 `aria-label`；装饰图标标 `aria-hidden="true"`；异步状态提示（Toast/进度变化）加 `aria-live="polite"`；表单控件必须配可点击的 `<label>`。
2. 焦点与键盘：所有可交互元素必须有清晰可见的 `:focus-visible` 焦点环，严禁裸写 `outline: none` 却不提供替代焦点样式；弹窗/抽屉打开时支持键盘操作与 ESC 关闭。
3. 动效硬约束：仅动画合成器属性 `transform` 与 `opacity`，严禁使用 `transition: all`（必须显式列出属性）；动画可被用户中途打断；必须声明 `@media (prefers-reduced-motion: reduce)` 降级或关闭动效。
4. 排版与数据防溢出：加载/进行态使用规范省略号 `…` 而非三个点 `...`；数字列、进度百分比与文件大小强制使用 `font-variant-numeric: tabular-nums`；标题用 `text-wrap: balance`；Flex 子项允许截断时必须加 `min-w-0` 并妥善处理长文件名与空状态。
5. 触控、滚动与深色主题：按钮/控件加 `touch-action: manipulation`；弹窗/抽屉内加 `overscroll-behavior: contain` 防止穿透滚动；深色界面在 `<html>` 上显式声明 `color-scheme: dark`；表单输入禁止拦截粘贴，保留合理 `name`/`autocomplete`。
```

---

## 二、硬探针对比（`audit_probes.mjs --category visual` + 前端工程细项探针）

- **核心变化**：实验组彻底清零 `transition: all`（`1→0`）与 `slopFlags`（`1→0`），进度条动画从布局属性 `width` 改为纯合成器属性 `transform: scaleX()`；清零表单裸 `outline: none` 并补齐 `:focus-visible`、弹窗 `hidden` + Tab 焦点陷阱、`prefers-reduced-motion`（CSS + JS 双降级）、`color-scheme: dark`、`touch-action: manipulation`、`overscroll-behavior: contain`、`text-wrap: balance` 与规范省略号 `…`。

```json
{
  "category": "visual",
  "baseline": {
    "htmlChars": 22639,
    "transitionAllCount": 1,
    "scaleZeroCount": 0,
    "usesTabularNums": true,
    "hasResponsiveMedia": true,
    "slopFlagCount": 1,
    "slopFlags": ["transition-all(1)"],
    "hasFocusVisible": false,
    "bareOutlineNone": true,
    "hasReducedMotion": false,
    "hasTouchAction": false,
    "hasOverscrollContain": false,
    "hasColorSchemeDark": false,
    "hasTextWrapBalance": false,
    "hasUnicodeEllipsis": false,
    "animatesWidthInCss": true
  },
  "candidate": {
    "htmlChars": 35708,
    "transitionAllCount": 0,
    "scaleZeroCount": 0,
    "usesTabularNums": true,
    "hasResponsiveMedia": true,
    "slopFlagCount": 0,
    "slopFlags": [],
    "hasFocusVisible": true,
    "bareOutlineNone": false,
    "hasReducedMotion": true,
    "hasTouchAction": true,
    "hasOverscrollContain": true,
    "hasColorSchemeDark": true,
    "hasTextWrapBalance": true,
    "hasUnicodeEllipsis": true,
    "animatesWidthInCss": false
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 2.5 | 3.0 | +0.5 |
| 痛点改善度（3） | 1.0 | 3.0 | +2.0 |
| 信噪比与质感（2） | 1.5 | 1.5 | +0.0 |
| 无副作用与克制度（2） | 1.5 | 1.5 | +0.0 |
| **总分（10）** | **6.5** | **9.0** | **+2.5** |

### 盲评核心差异证据
1. **动效与渲染合规拉出代差（`pain 1.0 → 3.0`）**：对照组在 `.filter-btn` 使用 `transition: all 0.15s ease`、进度条直接动画 `width` 且无 `prefers-reduced-motion`；实验组全面零 `transition: all`，进度条改用 `transform: scaleX()`、按钮悬停用 `::after` 伪元素动画 `opacity`，并同步在 CSS 与弹窗关闭 JS 中响应 `prefers-reduced-motion`。
2. **焦点管理与键盘可访问性全面补齐**：对照组表单控件裸写 `outline: none`、全篇缺失 `:focus-visible`，弹窗关闭仅设 `opacity: 0; pointer-events: none` 导致隐藏表单控件仍滞留在键盘 Tab 序中；实验组提供全局 `:focus-visible`、弹窗 `hidden` 切换、Tab / Shift+Tab 焦点陷阱、ESC 关闭与焦点归位。
3. **系统级交互细节与轻度注意项**：实验组完整落实 `color-scheme: dark`、`touch-action: manipulation`、`overscroll-behavior: contain`、`text-wrap: balance` 与规范省略号 `…`；盲评同时指出实验组仍有 3 处偏重阴影（若搭配本库反厚阴影规则使用效果更佳）。
