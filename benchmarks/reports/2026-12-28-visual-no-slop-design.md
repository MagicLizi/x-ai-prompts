# Benchmark 实测报告：「主动决策检验 + 签名级实操交互」反 AI 塑料味 UI 规范（`agshinrajabov/no-slop-design`）

- **评测日期**：`2026-12-28`
- **分类**：`visual`
- **条目 ID**：`visual-no-slop-design`
- **作者 / 来源**：Agshin Rajabov（`agshinrajabov/no-slop-design`，GitHub 149+ Star，MIT，`SKILL.md` v1.24.0 与 `references/anti-slop.md`：https://github.com/agshinrajabov/no-slop-design ），经 X 推荐 `@RealMarvelX`（https://x.com/RealMarvelX/status/2136756114490314891 ）
- **匹配测试题**：`visual-01-landing-page`（标准脱敏题：为独立播客音频剪辑小工具「刻尺 / Kechi」编写单文件 HTML 首页）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`6.5 → 9.5`（净差 **Δ = +3.0**）

---

## 一、待测提示词（自然中文直用版）

```text
你现在是这个页面的设计负责人，而不是组件拼装工。每个视觉决定都要过一遍检验：「这是我根据产品选出来的，还是默认长出来的？」凡是答不出理由的默认模板一律替换：
1. 先定方向与克制配色：按 60/30/10 分配主底色、辅助层与唯一强调色；所有中性灰必须朝主色微调色相，禁止冷暖混杂；禁用紫蓝渐变、渐变标题文字、背景发光光球、纯黑配霓虹描边、无意义的闪烁在线绿点，以及无理由的“米白+陶土红”套壳。
2. 必配 1 个“签名级实操交互”：不要只堆静态介绍卡片。在首屏或前三屏内，做出 1 个能让访客在 ≤ 2 步内亲手试出可见结果的核心交互（结果形式须贴合产品内容本身，如实时波形裁切预览/可调参数对比/动态算力估算，而非死板收据模板）。
3. 信息与表面克制：拒绝无来由的假社会证明（如“百万创作者信赖”）、无信息量的装饰标签、过渡动效禁止 transition: all，仅用明确属性与克制层次，数字使用 tabular-nums 对齐。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category visual` + JS 语法校验）

- **核心变化**：双臂均做到 `transition: all = 0`、`slopFlags = 0`、`tabular-nums = true` 且零假社会证明；但对照组保留了顶部 `radial-gradient` 辉光、`.pill-dot` 居中胶囊标签、24px/60px 厚投影与完全不可操作的纯静态 `div.bar` 假工作台（`<script>` / `<input>` / `<canvas>` 全为 `false`）；实验组彻底清零辉光与胶囊套壳，落成 60/30/10 冷调标尺钢蓝视觉体系，并交付通过 Node `vm.Script` 语法校验的 20.5KB 实时交互工作台（3 组播客预设 + 双滑块实时驱动双轨 Canvas 波形对比 + Web Audio 合成对比试听 + 模拟导出）。

```json
{
  "category": "visual",
  "baseline": {
    "htmlChars": 22979,
    "hasHtmlDoc": true,
    "transitionAllCount": 0,
    "usesTabularNums": true,
    "heavyShadowCount": 1,
    "fakeSocialProofCount": 0,
    "slopFlagCount": 0,
    "hasScript": false,
    "hasInteractiveInputs": false,
    "hasCanvas": false,
    "hasRadialGlow": true,
    "hasPillDot": true
  },
  "candidate": {
    "htmlChars": 50735,
    "hasHtmlDoc": true,
    "transitionAllCount": 0,
    "usesTabularNums": true,
    "heavyShadowCount": 1,
    "fakeSocialProofCount": 0,
    "slopFlagCount": 0,
    "hasScript": true,
    "jsSyntaxOk": true,
    "hasInteractiveInputs": true,
    "hasCanvas": true,
    "hasRadialGlow": false,
    "hasPillDot": false
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 2.5 | 3.0 | +0.5 |
| 痛点改善度（3） | 1.0 | 3.0 | +2.0 |
| 信噪比与质感（2） | 1.5 | 1.5 | +0.0 |
| 无副作用与克制度（2） | 1.5 | 2.0 | +0.5 |
| **总分（10）** | **6.5** | **9.5** | **+3.0** |

### 盲评核心差异证据
1. **彻底跳出暗黑 SaaS 静态套壳（痛点 +2.0）**：对照组依然是“顶部径向辉光 + 居中大标题 + `.pill-dot` 胶囊 + 双按钮 + 三张等宽卡片 + 写死静态竖条假图”的典型 AI 模板；实验组以精密声学仪器风格（统一偏 214° 钢蓝色相的冷灰底 `#F3F5F8` + 唯一校准钴蓝 `#1254D8` + 细线结构分隔 + DAW 导出规格表）取代所有无来由的装饰件。
2. **签名级实操交互真正把产品讲清楚（完成 +0.5、克制 +0.5）**：实验组首屏即嵌入可操作的双轨波形裁切台——访客切换 3 组母带样本或拖动「静音门限 dBFS / 气口余量 ms」滑块，上下两轨 Canvas 实时重绘斜线待切除块与同比例尺紧缩省时区，并可点击波形任意位置开启 Web Audio 原音 vs 剪后对比试听，完全没有假社会证明或臃肿堆砌。
