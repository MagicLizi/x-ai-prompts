# Benchmark 回测报告：街机级打击感 / Juice 注入

- **评测日期**：`2026-12-08`（全量历史回测）
- **分类**：`gamedev`
- **条目 ID**：`gamedev-arcade-juice-hitstop`
- **作者 / 来源**：gamedev-skills（https://github.com/gamedev-skills/awesome-gamedev-agent-skills）
- **匹配测试题**：`gamedev-01-arcade-core-toy` — 单文件 HTML5 街机弹球原型（核心玩具/打击感/合成音效）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`7.5 → 9.5`（净差 **Δ = +2.0**）

---

## 一、待测提示词（脱敏归档原文）

```text
不要干瘪的“碰到就扣血”。每次有效命中或动作反馈必须补齐街机级手感细节：
- 50～80 毫秒顿帧（Hitstop）
- 按冲击力平方衰减的镜头震屏与方向性击退位移
- 角色/物体的挤压拉伸（Squash & Stretch）弹性变形
- 多层受击闪白与方向粒子爆发
如果是平台跳跃类，必须加上土狼时间（Coyote Time）和跳跃预输入缓冲（Jump Buffer）。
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
    "totalChars": 53059,
    "jsChars": 51676,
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
| 任务完成度（3） | 2.5 | 3 | +0.5 |
| 痛点改善度（3） | 1.5 | 3 | +1.5 |
| 信噪比与质感（2） | 1.5 | 1.5 | +0.0 |
| 无副作用与克制度（2） | 2 | 2 | +0.0 |
| **总分（10）** | **7.5** | **9.5** | **+2.0** |

### 盲评核心证据
- 硬探针显示方案甲 juiceSignalCount=3（webaudio、screen-shake、particles），缺少核心要求中的顿帧（hitstop）与顶部手感常量集中抽离（tuning-constants）。
- 硬探针显示方案乙 juiceSignalCount=5（webaudio、hitstop、screen-shake、particles、tuning-constants），完整覆盖全部核心打击感与可调参诉求。
- 两份方案均实现 jsSyntaxOk=true 且 externalAssetLinkCount=0，均为单文件可独立运行且开局即玩、无菜单地狱。
- 方案乙的 Web Audio 合成器包含 ADSR 包络、高通滤波噪声爆发（noiseBurst）及连击音高递增（brickHit/brickBreak），比方案甲单振荡器 playTone 更具街机打击感。
- 方案乙体积（totalChars=53059，jsChars=51676）明显大于方案甲（totalChars=28675，jsChars=24161），在“极简原型”信噪比上略显厚重。

### 对照组评语（Baseline）
> 单文件结构清晰、体积适中（28.6KB），支持高 DPI 缩放、无外部外链且 JS 语法零错误，打开即进入可发射状态且重开零延迟；但音频合成仅为基础单音（playTone），且缺少顶部集中手感调参常量与顿帧机制。

### 实验组评语（Treatment）
> 完整满足极简街机核心玩具、零延迟重开与全套打击感需求（顿帧、震屏、粒子、顶部调参常量与包络+滤波噪声 Web Audio 合成器），纯 Canvas HUD 零菜单干扰，JS 语法零错误且零外链；唯一小瑕疵是 53KB（51.6KB JS）对于“极简原型”略偏厚重，信噪比扣 0.5 分。
