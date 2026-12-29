# Benchmark 实测报告：高扫描密度 + 渐进展开 + Tooltip 去副标签 UI 约束（`@gwevans6`）

- **评测日期**：`2026-12-29`
- **分类**：`visual`
- **条目 ID**：`visual-gwevans6-scannable-progressive-ui`
- **作者 / 来源**：Grant（`@gwevans6`，X 原帖 162 赞 / 286 收藏：https://x.com/gwevans6/status/2137586906267357289 ）
- **匹配测试题**：`visual-02-tool-panel-motion`（标准脱敏题：单文件 HTML + CSS + 原生 JS 轻量音频批处理队列面板，含 4 条任务状态、顶部筛选切换按钮与“导出设置”弹窗）
- **最终裁决**：**PASS（通过收录 · 满分 10.0）**
- **盲评总分**：`6.0 → 10.0`（净差 **Δ = +4.0**）

---

## 一、待测提示词（自然中文直用版）

> 原文：*"Keep the page scannable and space-efficient: put the most important info at the top and reveal detail progressively as the user drills in. Cut any text that doesn't help the user decide or act, skip explanatory sublabels, and move secondary details to tooltips."*

```text
保持页面一眼可扫且空间紧凑：把最核心的信息放在顶部，细节在用户进一步点开或深入时再渐进展开。删掉一切不能帮助用户做判断或立刻采取行动的文字，跳过解释性副标签，把次要说明收进悬浮提示（Tooltip）。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category visual`）

- **核心变化**：`slopFlags` 由 `1 → 0`（`transition: all` 由 `2 → 0`），且彻底清除了对照组混入的无效 CSS 属性 `divide-y`；解释性副标签（Header `<p>` 与弹窗 `<small>`）由 `3 → 0`，改为 `15` 处轻量 `[data-tip]` CSS Tooltip 收纳次要说明，同时每条任务由 3 行纵向堆叠压缩为单行 6 列高扫描网格 + 点击按需展开的 `.task-details` 抽屉（附注：深色面板与弹窗保留了 2 处环境投影，未影响可读性与视觉克制度）。

```json
{
  "category": "visual",
  "baseline": {
    "totalChars": 24216,
    "hasHtmlDoc": true,
    "hasPurpleIndigoGradient": false,
    "transitionAllCount": 2,
    "scaleZeroCount": 0,
    "usesTabularNums": true,
    "hasResponsiveMedia": true,
    "heavyShadowCount": 1,
    "fakeSocialProofCount": 0,
    "slopFlagCount": 1,
    "slopFlags": ["transition-all(2)"],
    "dataTipCount": 0,
    "explanatorySublabels": 3
  },
  "candidate": {
    "totalChars": 28521,
    "hasHtmlDoc": true,
    "hasPurpleIndigoGradient": false,
    "transitionAllCount": 0,
    "scaleZeroCount": 0,
    "usesTabularNums": true,
    "hasResponsiveMedia": true,
    "heavyShadowCount": 2,
    "fakeSocialProofCount": 0,
    "slopFlagCount": 0,
    "slopFlags": [],
    "dataTipCount": 15,
    "explanatorySublabels": 0
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 2.5 | 3.0 | +0.5 |
| 痛点改善度（3） | 1.0 | 3.0 | +2.0 |
| 信噪比与质感（2） | 1.0 | 2.0 | +1.0 |
| 无副作用与克制度（2） | 1.5 | 2.0 | +0.5 |
| **总分（10）** | **6.0** | **10.0** | **+4.0** |

### 盲评核心差异证据
1. **空间密度与渐进披露断层领先（痛点 +2.0）**：对照组保留冗余 Header 副标题 `<p>`、每条任务 3 行堆叠且重复写“时长：/文件大小：”前缀、弹窗里堆放两段 `<small>` 说明文字；实验组顶部直接置顶总体进度与总大小 KPI 胶囊 + 全局暂停/导出动作，列表压成单行 6 列紧凑网格，点击行才渐进展开 `.task-details` 源规格/目标输出名/错误帧详情，全部次要解释统一收进 `[data-tip]` Tooltip。
2. **代码洁净度与动效工程质感（质感 +1.0，无副作用 +0.5）**：对照组混入无效原生 CSS 属性 `divide-y: 1px solid var(--border)` 且两处使用粗糙的 `transition: all 0.15s ease`；实验组全量采用属性级短促过渡（`0.12s`）、等宽 `tabular-nums` 对齐，且额外补全了 900ms 队列实时进度接力与全局暂停/恢复交互。
