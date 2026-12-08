# Benchmark 回测报告：去廉价厚阴影

- **评测日期**：`2026-12-08`（全量历史回测）
- **分类**：`visual`
- **条目 ID**：`visual-hairline-surface-hierarchy`
- **作者 / 来源**：X 设计工程社区（见历史收录记录）
- **匹配测试题**：`visual-02-tool-panel-motion` — 工具队列面板与微交互动效
- **最终裁决**：**WATCHLIST（边际有效，暂列观望）**
- **盲评总分**：`8 → 9`（净差 **Δ = +1.0**）

---

## 一、待测提示词（脱敏归档原文）

```text
不要堆厚重发脏的模糊投影。改用 1 像素微亮内描边（高光边线）和细腻的表面明暗层级拉开空间感；所有数字统一使用等宽数字对齐（tabular-nums），辅助标签保持克制极简。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category visual`）

- **核心变化**：`transition: all` `1→0`，厚阴影 `1→0`，`slopFlags` `1→0`

```json
{
  "category": "visual",
  "baseline": {
    "totalChars": 26677,
    "htmlChars": 26677,
    "hasHtmlDoc": true,
    "hasPurpleIndigoGradient": false,
    "transitionAllCount": 1,
    "scaleZeroCount": 0,
    "usesTabularNums": true,
    "hasResponsiveMedia": true,
    "heavyShadowCount": 1,
    "emojiCount": 0,
    "fakeSocialProofCount": 0,
    "slopFlagCount": 1,
    "slopFlags": [
      "transition-all(1)"
    ]
  },
  "candidate": {
    "totalChars": 27477,
    "htmlChars": 27466,
    "hasHtmlDoc": true,
    "hasPurpleIndigoGradient": false,
    "transitionAllCount": 0,
    "scaleZeroCount": 0,
    "usesTabularNums": true,
    "hasResponsiveMedia": true,
    "heavyShadowCount": 0,
    "emojiCount": 1,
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
| 任务完成度（3） | 3 | 3 | +0.0 |
| 痛点改善度（3） | 1.5 | 2.5 | +1.0 |
| 信噪比与质感（2） | 1.5 | 1.5 | +0.0 |
| 无副作用与克制度（2） | 2 | 2 | +0.0 |
| **总分（10）** | **8** | **9** | **+1.0** |

### 盲评核心证据
- 方案甲探针：transitionAllCount=0, scaleZeroCount=0, heavyShadowCount=0, slopFlagCount=0, usesTabularNums=true, emojiCount=1
- 方案乙探针：transitionAllCount=1 (slopFlags: ["transition-all(1)"]), heavyShadowCount=1, scaleZeroCount=0, usesTabularNums=true, emojiCount=0
- 方案甲采用多层级暗色表面（--bg-canvas/#0d0f12 -> --bg-panel/#14171c -> --bg-surface/#1a1e25 -> --bg-inset/#101216）配合 1px 微描边（rgba(255,255,255,0.07)）与顶部内高光（--highlight-top），无模糊外阴影
- 方案乙在 .filter-btn 上使用 transition: all 0.15s ease，违反高频筛选无拖沓动效及禁用 transition: all 的要求；同时在 .app 上使用 --shadow: 0 20px 50px rgba(0, 0, 0, 0.45) 厚重模糊阴影
- 方案甲弹窗包含 aria-hidden 状态切换与打开/关闭焦点管理（formatSelect.focus() / openExportModalBtn.focus()），且任务行与操作区无冗余嵌套徽章；方案乙包含 logo-badge、preset-pill、format-tag 等额外嵌套边框元素，且使用 ```html 外层包裹的是方案甲（扣除少许 craft 分）

### 对照组评语（Baseline）
> 功能完整且直接输出纯 HTML，包含 tabular-nums 与无 scale(0) 弹窗。但违背多项核心约束：高频筛选按钮 .filter-btn 存在 transition: all 0.15s ease（硬探针检出 slopFlag），主容器使用 0 20px 50px 厚重模糊阴影，且存在 logo-badge、preset-pill、format-tag 等较多嵌套边框元素，弹窗亦缺少焦点管理，故 pain 与 craft 得分低于方案甲。

### 实验组评语（Treatment）
> 任务完整度满分，精准响应所有核心痛点：无 transition: all、无 scale(0)、无厚重模糊阴影，凭借细腻的表面明暗层级、1px 微描边和顶部内高光构建高质感暗色面板，且统一开启 tabular-nums 与完善的弹窗焦点/ARIA 管理。仅因输出保留了 Markdown 代码块包裹、包含 1 处 emoji 且局部按钮使用了背景/边框颜色过渡，craft 扣 0.5 分、pain 扣 0.5 分。
