# Benchmark 回测报告：像素与 2D 防糊锁格

- **评测日期**：`2026-12-08`（全量历史回测）
- **分类**：`gamedev`
- **条目 ID**：`gamedev-pixel-integer-lock`
- **作者 / 来源**：gamedev-skills（https://github.com/gamedev-skills/awesome-gamedev-agent-skills）
- **匹配测试题**：`gamedev-02-pixel-platformer` — 单文件像素风 2D 跳跃原型（像素锁格与手感）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`8.5 → 10`（净差 **Δ = +1.5**）

---

## 一、待测提示词（脱敏归档原文）

```text
画面严格锁死整数倍像素缩放与统一克制色板：
- 全局关闭画布抗锯齿插值模糊（保持硬朗像素边缘）
- 严禁不同角色、道具、界面混用不同颗粒大小的像素（禁止 Mix-els）
- 所有角色和地面物体脚底必须有贴地投影，绝不能有悬空发飘感。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category gamedev`）

- **核心变化**：JS 语法 `True→True`，外链 `0→0`，手感信号 `6→5`

```json
{
  "category": "gamedev",
  "baseline": {
    "totalChars": 22106,
    "jsChars": 20294,
    "jsSyntaxOk": true,
    "jsSyntaxError": null,
    "externalAssetLinkCount": 0,
    "juiceSignalCount": 6,
    "juiceSignals": [
      "webaudio",
      "screen-shake",
      "particles",
      "coyote-or-buffer",
      "pixel-lock",
      "tuning-constants"
    ]
  },
  "candidate": {
    "totalChars": 23440,
    "jsChars": 22607,
    "jsSyntaxOk": true,
    "jsSyntaxError": null,
    "externalAssetLinkCount": 0,
    "juiceSignalCount": 5,
    "juiceSignals": [
      "screen-shake",
      "particles",
      "coyote-or-buffer",
      "pixel-lock",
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
| 痛点改善度（3） | 2 | 3 | +1.0 |
| 信噪比与质感（2） | 1.5 | 2 | +0.5 |
| 无副作用与克制度（2） | 2 | 2 | +0.0 |
| **总分（10）** | **8.5** | **10** | **+1.5** |

### 盲评核心证据
- 方案甲通过 resizeCanvas 中的 Math.floor(Math.min(window.innerWidth / LOGICAL_W, window.innerHeight / LOGICAL_H)) 严格锁死整数倍像素缩放；方案乙使用 CSS width: min(960px, 94vw) 与 aspect-ratio: 16 / 9，在多数视口宽度下会产生非整数倍缩放。
- 方案甲使用统一的 10 色克制色板 PAL（含轮廓/贴地投影色 #14101d），HUD 与弹窗均采用 1x1 颗粒度的 3x5 点阵字体；方案乙弹窗使用半透明 rgba 背景、1x/2x 混用像素字号，且外层包裹带 border-radius 与 box-shadow 的 DOM 提示栏。
- 硬探针显示两份方案均满足 jsSyntaxOk=true、externalAssetLinkCount=0，且均包含 screen-shake、particles、coyote-or-buffer、pixel-lock、tuning-constants；方案乙额外具备 webaudio 8-bit 合成音效（juiceSignalCount=6 vs 5）。
- 两份方案均采用 60Hz 固定步长主循环与像素取整抖动（Math.round），并实现土狼时间与跳跃预输入等平台手感细节。

### 对照组评语（Baseline）
> 完整实现跳跃、吃金币、躲尖刺与 R 重开，固定 60Hz 步长及物理常量清晰（COYOTE_MAX=0.09、BUFFER_MAX=0.10），并额外提供零外链 WebAudio 8-bit 音效；但 CSS width: min(960px, 94vw) 未保证严格整数倍像素缩放，且存在 1x/2x 混用像素字号、rgba 半透明遮罩及圆角 DOM 外框，破坏像素统一性。

### 实验组评语（Treatment）
> 纯单文件 Canvas 实现（alpha: false），严格整数倍缩放（Math.floor）配合 pixelated 与 imageSmoothingEnabled=false，10 色统一色板与 1x1 点阵字体贯穿全局，60Hz 固定步长与平台跳跃手感信号完整，零外链且无 DOM 杂音。
