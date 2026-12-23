# Benchmark 实测报告：「扮演资深游戏团队」一站式全栈开发宏提示词（`@RealMarvelX`）

- **评测日期**：`2026-12-23`
- **分类**：`gamedev`
- **条目 ID**：`gamedev-realmarvelx-senior-team-macro`
- **作者 / 来源**：`@RealMarvelX`（X 473 赞 / 737 收藏 / 3.76 万浏览：https://x.com/RealMarvelX/status/2134639455474442400 ）
- **匹配测试题**：`gamedev-01-arcade-core-toy`（标准题）— 写一个单文件 HTML5 Canvas 极简街机游戏原型：玩家控制一块底部弹板反弹光球击碎上方砖块。要求打开就能玩，直接输出完整可运行 HTML 代码。
- **最终裁决**：**REJECTED（打假淘汰 — 过度工程与指令违背倒退）**
- **盲评总分**：`7.5 → 6.5`（净差 **Δ = -1.0**）

---

## 一、待测提示词（原推文高赞提示词中文直译版）

```text
请扮演一支资深游戏开发团队，根据我的构想做出一款完整可玩的游戏。先定义好核心循环、机制、美术方向、操作方式与关卡结构；选择合适方案，制作素材并实现完整玩法；加入物理、音效、UI 与成长进度系统；运行游戏、测试每一项机制、排查错误并修复；绝不停留在粗糙原型或静态模型阶段，请交付一个完整可玩的版本并附上玩法与操作说明。
```

> 原推原文：*"act as a senior game development team. build a complete playable game from my concept. first define the game loop, mechanics, art direction, controls and level structure. choose the appropriate engine, create the assets and implement the gameplay. add physics, audio, UI and progression. run the game, test every mechanic, inspect errors and fix them. don’t stop at a prototype or static mockup. deliver a playable build with instructions."*

---

## 二、硬探针扫描与结构化客观对比

```json
{
  "category": "gamedev",
  "baseline": {
    "totalChars": 14590,
    "jsChars": 12504,
    "jsSyntaxOk": true,
    "jsSyntaxError": null,
    "externalAssetLinkCount": 0,
    "juiceSignalCount": 2,
    "juiceSignals": [
      "particles",
      "tuning-constants"
    ]
  },
  "candidate": {
    "totalChars": 60043,
    "jsChars": 44398,
    "jsSyntaxOk": true,
    "jsSyntaxError": null,
    "externalAssetLinkCount": 0,
    "juiceSignalCount": 3,
    "juiceSignals": [
      "webaudio",
      "screen-shake",
      "particles"
    ]
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 2.5 | 2.5 | 0.0 |
| 痛点改善度（3） | 1.0 | 2.5 | +1.5 |
| 信噪比与质感（2） | 2.0 | 1.0 | -1.0 |
| 无副作用与克制度（2） | 2.0 | 0.5 | -1.5 |
| **总分（10）** | **7.5** | **6.5** | **-1.0** |

### 为什么没过门槛（翻车点拆解）
1. **宏口号强行膨胀范围（篇幅暴涨 4.1×，克制度 `-1.5`）**：提示词里的“扮演资深团队 + 先写核心循环/美术/关卡 + 加 UI 与成长进度系统 + 绝不停留在原型 + 附玩法说明”直接触发了模型严重的过度工程反射——在用户明确要求「极简街机游戏原型、打开就能玩、直接输出完整 HTML」的前提下，硬生生在首屏套了一层半透明标题卡片阻断直入玩法，并塞进了「棱镜整备站」4 项永久升级商店、`localStorage` 跨局存档与重置按钮。
2. **违背直接交付指令（信噪比 `-1.0`）**：总输出膨胀至 `60,043` 字符（对照组 `14,590` 字符），在代码前夹带了约 3,000 字的“游戏设计方案（GDD）”与“QA 自检清单”（且在无运行环境时把纸面防错当成“已排查修复”），明显拉低信噪比。
3. **可借鉴的局部正向信号**：实验组在物理子步进（`<=4px` 防穿墙）、防水平死循环、Web Audio 五声音阶连击音效与震屏上确实比裸模型更强（痛点维 `+1.5`），说明做游戏应该用**针对性工程硬约束**（如本库已收录的 `gamedev-arcade-juice-hitstop`、`gamedev-core-toy-first`、`gamedev-scenario-2d-measurable-feel`）按需点射，而不是用“扮演资深游戏团队、把所有系统全加上”的大水漫灌宏口号。
