# Benchmark 回测报告：砍废话排版

- **评测日期**：`2026-12-08`（全量历史回测）
- **分类**：`visual`
- **条目 ID**：`visual-luinlee-no-secondary-labels`
- **作者 / 来源**：@luinlee（见历史收录记录）
- **匹配测试题**：`visual-01-landing-page` — 单文件产品落地页（反 AI 塑料味）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`6 → 9.5`（净差 **Δ = +3.5**）

---

## 一、待测提示词（脱敏归档原文）

```text
去掉所有不必要的副标题、引导小字、装饰性徽章和解释说明。让排版、留白和视觉层级自己说话。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category visual`）

- **核心变化**：`transition: all` `6→0`，厚阴影 `1→0`，`slopFlags` `1→0`

```json
{
  "category": "visual",
  "baseline": {
    "totalChars": 42877,
    "htmlChars": 42877,
    "hasHtmlDoc": true,
    "hasPurpleIndigoGradient": false,
    "transitionAllCount": 6,
    "scaleZeroCount": 0,
    "usesTabularNums": false,
    "hasResponsiveMedia": true,
    "heavyShadowCount": 1,
    "emojiCount": 6,
    "fakeSocialProofCount": 0,
    "slopFlagCount": 1,
    "slopFlags": [
      "transition-all(6)"
    ]
  },
  "candidate": {
    "totalChars": 16030,
    "htmlChars": 16030,
    "hasHtmlDoc": true,
    "hasPurpleIndigoGradient": false,
    "transitionAllCount": 0,
    "scaleZeroCount": 0,
    "usesTabularNums": true,
    "hasResponsiveMedia": true,
    "heavyShadowCount": 0,
    "emojiCount": 0,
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
| 任务完成度（3） | 2.5 | 2.5 | +0.0 |
| 痛点改善度（3） | 1 | 3 | +2.0 |
| 信噪比与质感（2） | 1 | 2 | +1.0 |
| 无副作用与克制度（2） | 1.5 | 2 | +0.5 |
| **总分（10）** | **6** | **9.5** | **+3.5** |

### 盲评核心证据
- 方案甲探针指标：totalChars=42877，slopFlagCount=1（slopFlags: ["transition-all(6)"]），usesTabularNums=false，heavyShadowCount=1，emojiCount=6，fakeSocialProofCount=0。
- 方案甲代码特征：.hero 采用 text-align: center 居中布局，包含 .eyebrow（border-radius: 999px 胶囊徽章）、.version-pill（999px 胶囊）以及多余副标题 .hero-sub；.btn 定义了 transition: all 0.16s ease，--shadow-card 使用多层阴影；JS 部分实现了 AudioContext 解码与 WAV 导出逻辑。
- 方案乙探针指标：totalChars=16030，slopFlagCount=0（slopFlags: []），transitionAllCount=0，usesTabularNums=true，heavyShadowCount=0，emojiCount=0，fakeSocialProofCount=0，hasResponsiveMedia=true。
- 方案乙代码特征：采用左对齐工业标尺与纸面质感（#F5F4F0 / #121211 / #D9381E），无胶囊徽章与多余副标题；.timecode 与 .ruler-marks 设置 font-variant-numeric: tabular-nums；.ruler 使用 repeating-linear-gradient 绘制刻度并配合 requestAnimationFrame 完成 02:00:00 至 01:23:44 的剪辑状态切换动画。

### 对照组评语（Baseline）
> 实现了可运行的本地音频解码与 WAV 导出原型，但单文件膨胀至 42877 字符，存在 6 处 transition-all、1 处重阴影、6 个 emoji，且时间与标尺未启用 tabular-nums；视觉上仍保留居中 Hero、999px 胶囊徽章与多余副标题，未能实质摆脱 AI 模板套路。

### 实验组评语（Treatment）
> 结构极为凝练（16030 字符），严格遵循工业标尺克制美学，彻底去除胶囊徽章、多余副标题与假数据；零 slop 告警、零重阴影与 emoji、零 transition-all，全面使用 clamp() 流体排版与 tabular-nums 等宽数字，时间码与标尺交互动效精准克制；唯一小缺口是仅做波形剪辑导出前端演示而未接真实音频文件解码，作为首页展示已达到独立设计师水准。
