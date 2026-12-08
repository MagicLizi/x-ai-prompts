# Benchmark 回测报告：顶流动效铁律

- **评测日期**：`2026-12-08`（全量历史回测）
- **分类**：`visual`
- **条目 ID**：`visual-emil-motion-rules`
- **作者 / 来源**：Emil Kowalski（https://github.com/emilkowalski/skills）
- **匹配测试题**：`visual-02-tool-panel-motion` — 工具队列面板与微交互动效
- **最终裁决**：**WATCHLIST（边际有效，暂列观望）**
- **盲评总分**：`8 → 8.5`（净差 **Δ = +0.5**）

---

## 一、待测提示词（脱敏归档原文）

```text
动效严格遵守以下约束：
1. 禁止写全属性过渡（transition: all），只对位移、缩放和透明度做动画；
2. 普通界面动效严格控制在 0.3 秒以内，入场只用减速缓动（ease-out），不要用生硬的匀速或弹跳；
3. 弹窗和浮层从 0.96 倍平滑放大到 1 倍，绝不要从 0 弹出来；
4. 高频点击操作（切换标签、勾选、快捷按钮）不加拖沓动画。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category visual`）

- **核心变化**：`transition: all` `1→0`，厚阴影 `1→2`，`slopFlags` `1→0`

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
    "totalChars": 32147,
    "htmlChars": 32147,
    "hasHtmlDoc": true,
    "hasPurpleIndigoGradient": false,
    "transitionAllCount": 0,
    "scaleZeroCount": 0,
    "usesTabularNums": false,
    "hasResponsiveMedia": true,
    "heavyShadowCount": 2,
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
| 痛点改善度（3） | 1.5 | 2 | +0.5 |
| 信噪比与质感（2） | 1.5 | 1.5 | +0.0 |
| 无副作用与克制度（2） | 2 | 2 | +0.0 |
| **总分（10）** | **8** | **8.5** | **+0.5** |

### 盲评核心证据
- 探针对比：方案甲 slopFlagCount=0（transitionAllCount=0, scaleZeroCount=0），方案乙 slopFlagCount=1（slopFlags=["transition-all(1)"]，位于高频筛选按钮 .filter-btn）。
- 数字排版：方案乙在 body 全局启用 font-variant-numeric: tabular-nums（usesTabularNums=true）；方案甲未启用 tabular-nums（usesTabularNums=false），仅局部使用 --font-mono。
- 动效克制：方案甲按钮与筛选切换无拖沓过渡，仅保留面板入场 0.24s transform/opacity 动画与 :active scale(0.98)；方案乙在 .filter-btn 使用 transition: all 0.15s ease，并在 .btn / .task-card 对 background/border-color 做过渡。
- 阴影与边框层级：方案甲 heavyShadowCount=2（.app-panel 含 0 20px 48px 阴影），但队列列表采用无嵌套的扁平 1px 分隔线行；方案乙 heavyShadowCount=1（0 20px 50px），但存在 .app -> .task-card -> .format-tag 的多层 1px 边框嵌套。
- 杂项指标：方案甲 emojiCount=1（32147 字符），模态框具备 aria-hidden 状态同步；方案乙 emojiCount=0（26677 字符），无假社会证明与紫靛渐变。

### 对照组评语（Baseline）
> 任务完整实现（含 4 条任务状态、筛选切换、进度模拟、导出设置弹窗与反馈提示），代码紧凑且全局启用 font-variant-numeric: tabular-nums（usesTabularNums=true）、emojiCount=0、heavyShadowCount=1。主要扣分项为高频筛选按钮 .filter-btn 使用了 transition: all 0.15s ease（触发 slopFlagCount=1），部分控件对 background/border-color 做过渡，且 .app 内嵌套 .task-card 与 .format-tag 边框层级较多。

### 实验组评语（Treatment）
> 任务完整实现（4 条音频批处理队列、顶部筛选、批量控制与导出设置弹窗，支持 ESC/遮罩关闭及 aria-hidden 无障碍状态）。严格遵守动效规范，transitionAllCount=0、scaleZeroCount=0，高频筛选与按钮无拖沓过渡，列表行采用扁平 1px 分隔线减少嵌套。扣分项在于未启用 tabular-nums（usesTabularNums=false）、heavyShadowCount=2 及存在 1 个 emoji。
