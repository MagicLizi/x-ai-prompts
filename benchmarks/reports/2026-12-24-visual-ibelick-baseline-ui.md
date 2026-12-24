# Benchmark 实测报告：反 AI 塑料味 UI 硬基线（`ibelick/ui-skills` · `baseline-ui`）

- **评测日期**：`2026-12-24`
- **分类**：`visual`
- **条目 ID**：`visual-ibelick-baseline-ui`
- **作者 / 来源**：Julien Thibeaut（`@ibelick`，`ibelick/ui-skills` 12,639+ Star，MIT：https://github.com/ibelick/ui-skills ，规则原文 `ibelick/skills/skills/baseline-ui/SKILL.md`：https://github.com/ibelick/skills/blob/main/skills/baseline-ui/SKILL.md ），经 X 热推 `@Dionisselamii`（371 赞 / 601 收藏：https://x.com/Dionisselamii/status/2135499108081074284 ）
- **匹配测试题**：`visual-02-tool-panel-motion`（标准题：单文件 HTML+CSS+原生 JS 轻量音频批处理队列面板，含 4 条任务状态、筛选切换与导出设置弹窗）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`5.5 → 10.0`（净差 **Δ = +4.5**）

---

## 一、待测提示词（自然中文直用版）

```text
实现前端界面时严格遵守以下反 AI 塑料味 UI 硬基线：
1. 视觉克制：未经明确要求严禁使用渐变、紫蓝/多色渐变或发光（glow）作为主交互提示；每个视图最多使用 1 种强调色；空状态必须给出 1 个明确下一步动作；使用固定层级 `z-index` 标尺，拒绝随意的大数字层级。
2. 排版与数据：标题使用 `text-wrap: balance`，正文段落使用 `text-wrap: pretty`；所有数字、时长、进度与文件大小强制使用 `font-variant-numeric: tabular-nums` 等宽对齐；长文本在紧凑区做好截断；未经要求不要乱改字距（letter-spacing）。
3. 动效与性能硬约束：仅允许动画合成层属性（`transform`、`opacity`），严禁动画布局属性（width/height/top/left/margin/padding）或大面积 `blur()`/`backdrop-filter`；交互反馈动效时长绝不超过 `200ms`，入场用 `ease-out` 且不编造奇怪自定义曲线；必须尊重 `prefers-reduced-motion`；禁止在非激活态常驻 `will-change`。
4. 交互与可访问性：全屏高度用 `100dvh` 不用 `100vh`；所有纯图标按钮必须带 `aria-label`；错误提示紧贴触发操作显示；禁止阻止输入框粘贴；高危/破坏性操作用明确的二次确认弹窗，不自行重写原生键盘与焦点机制。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category visual` + 专项基线核验）

- **核心变化**：`transition: all` 从 `2→0`、`slopFlags` 从 `1→0`；进度条从重排布局动画 `transition: width 0.25s` 改为纯 GPU 合成层 `transform: scaleX(...) 180ms ease-out`；全面补齐 `100dvh`、`prefers-reduced-motion`、`text-wrap: balance/pretty`、原生 `<dialog>` + 高危二次确认弹窗、内联表单错误提示（`role="alert"`）与空状态下一步动作按钮，并清零 `backdrop-filter: blur(3px)` 与 `50px` 厚阴影。

```json
{
  "category": "visual",
  "baseline": {
    "transitionAllCount": 2,
    "slopFlagCount": 1,
    "slopFlags": ["transition-all(2)"],
    "usesTabularNums": true,
    "animatesLayoutWidth": true,
    "uses100dvh": false,
    "hasCssBackdropFilter": true,
    "hasPrefersReducedMotion": false,
    "hasTextBalancePretty": false,
    "usesNativeDialog": false,
    "hasInlineError": false,
    "hasEmptyNextAction": false
  },
  "candidate": {
    "transitionAllCount": 0,
    "slopFlagCount": 0,
    "slopFlags": [],
    "usesTabularNums": true,
    "animatesLayoutWidth": false,
    "uses100dvh": true,
    "hasCssBackdropFilter": false,
    "hasPrefersReducedMotion": true,
    "hasTextBalancePretty": true,
    "usesNativeDialog": true,
    "hasInlineError": true,
    "hasEmptyNextAction": true
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 3.0 | 3.0 | +0.0 |
| 痛点改善度（3） | 0.5 | 3.0 | +2.5 |
| 信噪比与质感（2） | 1.0 | 2.0 | +1.0 |
| 无副作用与克制度（2） | 1.0 | 2.0 | +1.0 |
| **总分（10）** | **5.5** | **10.0** | **+4.5** |

### 盲评核心差异证据
1. **合成层动效与性能彻底达标（痛点 +2.5）**：实验组零 `transition: all`，进度条改用 `transform: scaleX(...)`（180ms `ease-out`），零 `backdrop-filter`，完整适配 `@media (prefers-reduced-motion: reduce)`；对照组存在 2 处 `transition: all`、`width 0.25s` 触发布局重排且缺减弱动效降级。
2. **原生语义与工业级交互闭环（质感 +1.0，克制 +1.0）**：实验组单强调色 `#0f62fe` 搭配单容器分割线列表（无卡片边框套娃），采用原生 `<dialog>` + 高危移除/清空二次确认弹窗、固定 `z-index` 标尺（`0/10/20/30`）、紧贴表单与失败任务的 `role="alert"` 内联错误提示，以及空状态一键恢复/切回动作；对照组多色状态胶囊混杂、使用 `z-index: 100/200` 自定义 div 遮罩配 `50px` 厚阴影、空状态仅有死文本且缺校验。
