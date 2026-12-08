# Benchmark 回测报告：先做 1 个上头核心玩具

- **评测日期**：`2026-12-08`（全量历史回测）
- **分类**：`gamedev`
- **条目 ID**：`gamedev-core-toy-first`
- **作者 / 来源**：@levelsio（见历史收录记录）
- **匹配测试题**：`gamedev-01-arcade-core-toy` — 单文件 HTML5 街机弹球原型（核心玩具/打击感/合成音效）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`8 → 9.5`（净差 **Δ = +1.5**）

---

## 一、待测提示词（脱敏归档原文）

```text
别一上来就做关卡选择、背包系统、成就和复杂主菜单。先把 1 个核心玩法做到极度上头：
- 操作尽量不超过 2 个核心按键
- 失败后零延迟一键重开
- 把移动速度、重力、跳跃力度、镜头缓动、震屏强度等手感参数全部抽成文件顶部的清晰常量，方便我随时微调手感。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category gamedev`）

- **核心变化**：JS 语法 `True→True`，外链 `0→0`，手感信号 `3→5`

```json
{
  "category": "gamedev",
  "baseline": {
    "totalChars": 28675,
    "jsChars": 24161,
    "jsSyntaxOk": true,
    "jsSyntaxError": null,
    "externalAssetLinkCount": 0,
    "juiceSignalCount": 3,
    "juiceSignals": [
      "webaudio",
      "screen-shake",
      "particles"
    ]
  },
  "candidate": {
    "totalChars": 28174,
    "jsChars": 27188,
    "jsSyntaxOk": true,
    "jsSyntaxError": null,
    "externalAssetLinkCount": 0,
    "juiceSignalCount": 5,
    "juiceSignals": [
      "webaudio",
      "hitstop",
      "screen-shake",
      "particles",
      "tuning-constants"
    ]
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 3 | 3 | +0.0 |
| 痛点改善度（3） | 1.5 | 3 | +1.5 |
| 信噪比与质感（2） | 1.5 | 1.5 | +0.0 |
| 无副作用与克制度（2） | 2 | 2 | +0.0 |
| **总分（10）** | **8** | **9.5** | **+1.5** |

### 盲评核心证据
- 探针对比：方案乙命中全部 5 项 Juice 与工程信号（webaudio, hitstop, screen-shake, particles, tuning-constants），方案甲仅命中 3 项（webaudio, screen-shake, particles），缺少顿帧（hitstop）与顶部手感调优常量区（tuning-constants）。
- 参数配置化：方案乙在脚本顶部显式抽离 TUNING 常量对象，覆盖弹板加减速/摩擦/倾斜、光球速度/重力/弹力/旋转/暴击阈值、镜头缓动、震屏衰减、顿帧时长与果冻形变；方案甲未见集中调参常量区。
- 打击感与玩具纯度：方案乙采用纯 Canvas 绘制 HUD 与零延迟重开（按任意方向键/空格/点击即刻重开），并实现顿帧期间低倍率震屏更新、弹板 squash/tilt 形变与高速接球暴击机制；方案甲包含额外的 DOM 顶栏、生命点数、暂停按钮及遮罩提示，信噪比略逊（JS 占比 24161/28675 vs 方案乙 27188/28174）。
- 语法与安全性：两者均通过硬探针检查（jsSyntaxOk: true，jsSyntaxError: null，externalAssetLinkCount: 0），均零外部素材依赖并使用 Web Audio API 实时合成音效。

### 对照组评语（Baseline）
> 完成度高、界面精致且具备 DPR 适配与本地最高分存储，但带有外围 DOM HUD、暂停/生命等常规系统设计，HTML/CSS 占比偏多，整体信噪比与街机玩具纯度不及方案乙。

### 实验组评语（Treatment）
> 极高信噪比的纯 Canvas 街机原型（JS 占 96.5%），精准落地顶部 TUNING 常量、顿帧、震屏衰减、挤压倾斜形变、粒子与动态音高 Web Audio，且支持零延迟一键重开；唯一小瑕疵是 canvas CSS 宽高分别用 min(96vw, 560px) 和 min(92vh, 800px) 且未锁 aspect-ratio，在较矮视口下可能有轻微纵向拉伸。
