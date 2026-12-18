# Benchmark 实测报告：LottieFiles 动效编排与材质物理铁律（`motion-design-skill`）

- **评测日期**：`2026-12-18`
- **分类**：`visual`
- **条目 ID**：`visual-lottie-motion-choreography`
- **作者 / 来源**：`LottieFiles/motion-design-skill`（4,684+ Star，MIT 开源动效工程 Skill：https://github.com/LottieFiles/motion-design-skill ）与 `@renproton` X 高赞推荐（244 赞 / 285 收藏：https://x.com/renproton/status/2133650350259536348 ）
- **匹配测试题**：`visual-02-tool-panel-motion`（标准合成脱敏题）— 单文件 HTML + CSS + 原生 JS 轻量音频批处理队列面板（4 条任务状态、顶部筛选切换按钮、点击打开的“导出设置”弹窗）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`6.5 → 9.5`（净差 **Δ = +3.0**）

---

## 一、待测提示词（自然中文直用版）

```text
设计并实现界面动效与微交互时，严格遵守 LottieFiles 动效编排铁律：
1. 选定单一动效人格并统一全站：项目只锁定一种人格（工具/仪表盘默认「克制商务」：主时长 200-400ms、缓动 `cubic-bezier(0.2, 0, 0, 1)`、0-3% 极低过冲），抽离为 3 个固定常量：招牌缓动曲线（覆盖 80% 动效）、三档时长色板（快/标准/慢）、统一入场方式。
2. 按方向与体量选曲线和时长：入场必须减速（`ease-out` 系，快进轻落），退场必须加速（`ease-in` 系，且比入场短 30-50%），屏内状态切换用 `ease-in-out`；按体量分级：微提示/悬浮 <100ms、按钮按压 <150ms、卡片/面板 200-350ms、弹窗/遮罩 300-400ms 且严禁过冲（0% overshoot）。
3. 克制属性与三层质感：单元素优先只动画 1-2 个合成属性（`transform` / `opacity`），严禁 `transition: all`；用「主动作 + 次级微反馈（如按压缩放/图标轻移/细阴影收敛）」代替笨重整体位移，不滥用持续闪烁环境动效。
4. 编排双「三分之一」法则与交错预算：同屏 3 个以上元素时，同一时刻活跃运动的不超过 1/3，单次位移不超过视口 1/3；列表微级联交错延迟 20-40ms、总交错预算严格 <200ms（卡片面板 <400ms，全局上限 <500ms），并支持 `prefers-reduced-motion` 降级。
```

---

## 二、硬探针扫描对比（`audit_probes.mjs --category visual` + 去注释 CSS 核验）

- **核心变化**：对照组命中真实 CSS `transition: all 0.15s`（`.filter-btn`）、2 处重阴影（`heavyShadowCount=2`）、持续 `@keyframes pulse` 闪烁圆点与 `transition: width` 进度条重排，且缺少 `prefers-reduced-motion` 与 `:focus-visible`；实验组真实 CSS `transition: all` 清零（原始正则扫描命中的 2 处位于 `/* 严禁 transition: all */` 注释文本内，去注释核验为 `0`）、重阴影清零（`2→0`），补齐 `prefers-reduced-motion`（CSS + JS 双降级）与 `:focus-visible`，并采用 `transform: scaleX()` 进度条与非对称出入场时长（弹窗 `320ms/180ms`、列表 `240ms/140ms`）。

```json
{
  "category": "visual",
  "baseline": {
    "htmlChars": 23165,
    "hasHtmlDoc": true,
    "hasPurpleIndigoGradient": false,
    "realTransitionAllCount": 1,
    "scaleZeroCount": 0,
    "usesTabularNums": true,
    "hasResponsiveMedia": true,
    "heavyShadowCount": 2,
    "prefersReducedMotion": false,
    "focusVisible": false,
    "continuousPulseKeyframes": true
  },
  "candidate": {
    "htmlChars": 41065,
    "hasHtmlDoc": true,
    "hasPurpleIndigoGradient": false,
    "realTransitionAllCount": 0,
    "scaleZeroCount": 0,
    "usesTabularNums": true,
    "hasResponsiveMedia": true,
    "heavyShadowCount": 0,
    "prefersReducedMotion": true,
    "focusVisible": true,
    "continuousPulseKeyframes": false
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 3.0 | 3.0 | 0.0 |
| 痛点改善度（3） | 1.0 | 3.0 | +2.0 |
| 信噪比与质感（2） | 1.5 | 2.0 | +0.5 |
| 无副作用与克制度（2） | 1.0 | 1.5 | +0.5 |
| **总分（10）** | **6.5** | **9.5** | **+3.0** |

### 盲评核心差异证据
1. **非对称方向性动效与统一色板（痛点 +2.0）**：实验组顶部集中声明「克制商务」招牌缓动 `cubic-bezier(0.2, 0, 0, 1)` 与退场加速曲线 `cubic-bezier(0.4, 0, 1, 1)`，弹窗入场 `320ms`（`scale(0.975)` 0% 过冲）、退场 `180ms`（短 `43.75%`），列表入场 `240ms`（`30ms` 微级联总预算 `90ms < 200ms`）、退场 `140ms`（短 `41.7%`）；对照组弹窗仅入场动画、关闭瞬间消失且含持续 `@keyframes pulse` 闪烁点。
2. **零 `transition: all`、纯 GPU 合成属性与无障碍完备**：实验组按钮、任务行、进度条（`scaleX`）、筛选指示器（`translateX + scaleX`）与开关滑块全部仅动画 `transform/opacity`，完整支持 `prefers-reduced-motion`（CSS + `matchMedia` 同步）、`:focus-visible` 与弹窗焦点保存/恢复，并采用 `syncTaskRow` 局部更新和 `filterGeneration` 防止快速切筛选竞态；对照组每 `1.2s` 全量重建 `queueListEl.innerHTML` 打断悬停态，且表单控件裸设 `outline: none`。
3. **微小瑕疵透明记录**：实验组 `.filter-indicator` 使用 `width: 1px; border-radius: 6px` 配合 `scaleX(width)` 会轻微拉伸水平圆角，且极窄移动端筛选组未加横向滚动（`restraint` 扣 `-0.5`），但综合仍以 `9.5 vs 6.5`（**+3.0**）强通过收录。
