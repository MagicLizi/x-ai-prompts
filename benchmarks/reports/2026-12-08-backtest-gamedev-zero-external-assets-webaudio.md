# Benchmark 回测报告：零外部素材防黑屏 + 实时合成音效

- **评测日期**：`2026-12-08`（全量历史回测）
- **分类**：`gamedev`
- **条目 ID**：`gamedev-zero-external-assets-webaudio`
- **作者 / 来源**：X Web 游戏社区（见历史收录记录）
- **匹配测试题**：`gamedev-01-arcade-core-toy` — 单文件 HTML5 街机弹球原型（核心玩具/打击感/合成音效）
- **最终裁决**：**WATCHLIST（边际有效，暂列观望）**
- **盲评总分**：`8.5 → 9`（净差 **Δ = +0.5**）

---

## 一、待测提示词（脱敏归档原文）

```text
禁止引用任何容易失效的外部图片、字体或音频外链。所有画面元素用代码程序化绘制（含明暗层次与细节纹理）；按键、命中、拾取、爆炸音效以及轻快复古循环配乐，全部直接用浏览器音频接口（Web Audio API）实时合成，确保打开第一帧就能玩、能听、零报错。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category gamedev`）

- **核心变化**：JS 语法 `True→True`，外链 `0→0`，手感信号 `3→4`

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
    "totalChars": 56327,
    "jsChars": 54362,
    "jsSyntaxOk": true,
    "jsSyntaxError": null,
    "externalAssetLinkCount": 0,
    "juiceSignalCount": 4,
    "juiceSignals": [
      "webaudio",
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
| 痛点改善度（3） | 2 | 3 | +1.0 |
| 信噪比与质感（2） | 1.5 | 1.5 | +0.0 |
| 无副作用与克制度（2） | 2 | 1.5 | -0.5 |
| **总分（10）** | **8.5** | **9** | **+0.5** |

### 盲评核心证据
- 探针数据：方案甲 totalChars=56327、jsChars=54362、jsSyntaxOk=true、externalAssetLinkCount=0、juiceSignalCount=4（含 webaudio, screen-shake, particles, tuning-constants）。
- 探针数据：方案乙 totalChars=28675、jsChars=24161、jsSyntaxOk=true、externalAssetLinkCount=0、juiceSignalCount=3（含 webaudio, screen-shake, particles，缺少 tuning-constants）。
- 方案甲可见代码包含完整 Web Audio 压缩器与实时合成引擎（RetroAudio）、震屏（state.shake）、白闪（state.flashAlpha）、扫描线与一键/空格重开覆盖层，无菜单地狱且无外部外链。
- 方案乙可见代码包含 HiDPI 适配（devicePixelRatio）、极简 DOM HUD（Score/Best/Stage/Lives）、轻量 playTone Web Audio 合成与点击/空格零延迟开局及重开，体量克制但未将手感参数抽成顶部常量。

### 对照组评语（Baseline）
> task=3.0：单文件 HTML5 Canvas 极简打砖块完整可运行，支持鼠标/触屏/键盘控制与即时开局重开。pain=2.0：无菜单地狱、零延迟重开且具备 Web Audio、震屏与粒子（3 项信号），但硬探针缺失 tuning-constants（未见手感参数抽成顶部常量），音效也较基础。craft=1.5：28KB 总长度信噪比良好，具备 HiDPI 适配与响应式布局，工程质感干净。safe=2.0：体量克制、无过度工程、零外部资源且 JS 语法无误。合计 8.5。

### 实验组评语（Treatment）
> task=3.0：单文件 HTML5 Canvas 打砖块完整可运行，开局即玩、零语法错误与零外链。pain=3.0：硬探针命中全部 4 项 Juice 信号（含 tuning-constants），且具备震屏、受击白闪、特效与压缩器加持的 Web Audio 实时合成音效，零延迟重开体验完整。craft=1.5：代码分块清晰、dt 限幅与严格模式规范，但 54KB+ JS 对极简原型而言信息密度略重。safe=1.5：无语法错误与外部依赖，但内嵌多轨 BGM 音序器与道具系统相对“极简原型”略有过载，扣 0.5。合计 9.0。
