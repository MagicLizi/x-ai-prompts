# Benchmark 实测报告：单文件游戏视听氛围与多视口防裁切

- **评测日期**：`2026-12-10`
- **分类**：`gamedev`
- **条目 ID**：`gamedev-hasantoxr-oneshot-responsive`
- **作者 / 来源**：`@hasantoxr`（X 143 赞 / 17,392 浏览：https://x.com/hasantoxr/status/2129892190885392892 ）
- **匹配测试题**：`gamedev-02-pixel-platformer` — 单文件 HTML5 Canvas 像素风 2D 横版跳跃小原型（角色在 3 个平台上跳跃吃金币、避开尖刺，按 R 立刻重开）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`7.0 → 9.5`（净差 **Δ = +2.5**）

---

## 一、待测提示词（自然中文直用版）

```text
在实现这个单文件 HTML 游戏时，请一并遵守以下交付要求：
1. 统一场景氛围与视听完整：绘制连贯的背景层次与场景点缀元素，并内置与动作匹配的程序化音效（跳跃、吃金币、碰刺/重开及环境氛围音），同时提供清晰可见的静音开关按钮。
2. 多预览尺寸与缩放防裁切：主动适配不同窗口尺寸与浏览器缩放比例（含窄屏与小高度视口），保持画布自适应缩放且不拉伸变形，确保角色动作流畅、全部 HUD 与操作提示/控件在任意窗口尺寸下完整可见不被裁切。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category gamedev`）

- **核心变化**：两端均实现 `jsSyntaxOk: true`、零外部资源外链（`0→0`）与 `6/6` 全套游戏性手感信号命中；实验组在多视口不裁切自适应与可静音完整音画氛围上拉开决定性代差。

```json
{
  "category": "gamedev",
  "baseline": {
    "totalChars": 16701,
    "jsChars": 14825,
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
    "totalChars": 40769,
    "jsChars": 33326,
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
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 3.0 | 3.0 | +0.0 |
| 痛点改善度（3） | 1.5 | 3.0 | +1.5 |
| 信噪比与质感（2） | 1.5 | 2.0 | +0.5 |
| 无副作用与克制度（2） | 1.0 | 1.5 | +0.5 |
| **总分（10）** | **7.0** | **9.5** | **+2.5** |

### 盲评核心差异证据
1. **根治 AI 单文件游戏最高频的“矮视口裁切”硬伤**：对照组 CSS 仅写 `canvas { width: min(94vw, 960px); aspect-ratio: 16/9 }` 叠加 `body { overflow: hidden }`，在宽而矮的分屏或内嵌预览视口（如 `1200×450`）中画布上下与底部按键提示栏会直接被裁切消失，且缺少 `window blur` 清键防粘滞；实验组采用 `100vw × 100dvh` 三段式弹性壳 + `ResizeObserver` 实时等比缩放 + 小高度媒体查询收紧边距 + 底部触控按钮，任意窗口尺寸下画布与 HUD/操作栏均完整可见。
2. **视听氛围与手感同步跃升**：实验组构建了完整的「暮光遗迹」双层微视差背景（星空、弦月、远山、残柱、深渊薄雾、垂坠藤蔓、暖光灯笼与萤火虫），内置独立 `SoundEngine`（低通微风白噪 + 五声音阶环境音 + 5 种动作音效）及 `M` 键/按钮静音开关，同时采用 60Hz 固定时间步长累加器、地面/空中独立加减速惯性与起落挤压拉伸，远超对照组的单函数简陋蜂鸣与匀速直线移动。
