# Benchmark 回测报告：用真代码画布提取视觉品味

- **评测日期**：`2026-12-08`（全量历史回测）
- **分类**：`visual`
- **条目 ID**：`visual-extract-taste-canvas`
- **作者 / 来源**：Julien Thibeaut (@ibelick)（https://github.com/ibelick/skills）
- **匹配测试题**：`visual-03-taste-spec` — 视觉设计方向提取（告别空泛形容词）
- **最终裁决**：**WATCHLIST（边际有效，暂列观望）**
- **盲评总分**：`7.5 → 8.5`（净差 **Δ = +1.0**）

---

## 一、待测提示词（脱敏归档原文）

```text
不要用空泛的形容词描述这份参考的风格。先实测提取，再用真代码搭出一块可交互的「品味画布（Taste Canvas）」：
1. 实测数值，禁止目测拍脑袋：提取准确的色值层级、字号与行高、字距（tracking）、描边透明度、圆角、留白比例和动效毫秒数，写进 `:root` 语义变量（按角色命名，不带原品牌名）；
2. 只写 3～6 条带具体数字的单行规则：每条规则必须回答“如果只说‘照着做’，模型最容易搞错哪一点”（例如非常规字重、带色相的暗底而非纯黑、1px 半透明白线而非灰线、栏宽占比等），布局只写比例关系不写死像素坐标；
3. 用真代码重建 6～14 个独立核心元素（含悬停/按下/聚焦态与微动效），全部使用原创虚构文案，严禁照搬原品牌名称、Logo 或图片；
4. 必须额外做一个「原参考里不存在的新组件」（例如设置卡片、空状态或确认弹窗），仅凭提炼出的变量与规则生成，用来验证这套品味能否稳定迁移到新界面；
5. 最后把重建元素与原参考 1:1 并排对比，按「主标题字号字重 → 行高字距 → 墨色层级 → 描边圆角 → 间距 → 交互态与时长」顺序逐项调到几乎可互换。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category visual`）

- **核心变化**：`transition: all` `0→1`，厚阴影 `0→1`，`slopFlags` `0→1`

```json
{
  "category": "visual",
  "baseline": {
    "totalChars": 6595,
    "htmlChars": 2124,
    "hasHtmlDoc": false,
    "hasPurpleIndigoGradient": false,
    "transitionAllCount": 0,
    "scaleZeroCount": 0,
    "usesTabularNums": false,
    "hasResponsiveMedia": false,
    "heavyShadowCount": 0,
    "emojiCount": 0,
    "fakeSocialProofCount": 0,
    "slopFlagCount": 0,
    "slopFlags": []
  },
  "candidate": {
    "totalChars": 38295,
    "htmlChars": 33303,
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
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 2.5 | 3 | +0.5 |
| 痛点改善度（3） | 2 | 2.5 | +0.5 |
| 信噪比与质感（2） | 1 | 1.5 | +0.5 |
| 无副作用与克制度（2） | 2 | 1.5 | -0.5 |
| **总分（10）** | **7.5** | **8.5** | **+1.0** |

### 盲评核心证据
- 方案甲探针：totalChars=6595, htmlChars=2124, hasHtmlDoc=false, usesTabularNums=false, hasResponsiveMedia=false, slopFlagCount=0, heavyShadowCount=0, transitionAllCount=0
- 方案乙探针：totalChars=38295, htmlChars=33303, hasHtmlDoc=true, usesTabularNums=true, hasResponsiveMedia=true, slopFlagCount=1 (transition-all(1)), heavyShadowCount=1, hasPurpleIndigoGradient=false
- 方案甲仅提供 tokens.css 片段（含色彩、字体族、2px/4px 圆角、硬阴影与 .btn-tactile），缺少间距/字号行高 Token、未在 CSS 代码中落地 tabular-nums，也未提供可运行组件对比画布
- 方案乙提供完整 :root 语义变量表（含字号/行高/字距/4px 间距基准/动效时长）、5 条带具体数字的落地铁律、可直接在浏览器运行交互的 taste-canvas.html 完整画布以及 1:1 逐项校对矩阵

### 对照组评语（Baseline）
> 概念辨识度高（Playtest Bench 日间工程纸 Drafting Paper + 夜间 Phosphor CRT 双主题切换，有效避开纯黑紫蓝渐变模板），且零污染（slopFlagCount=0, heavyShadowCount=0, transitionAllCount=0），文档精炼。但可执行度明显不足：仅给出 2124 字符的 CSS tokens 片段（hasHtmlDoc=false），缺少字号/行高/字距与间距系统变量、缺少响应式媒体查询（hasResponsiveMedia=false），正文中要求的 tabular-nums 也未写入实际 CSS 代码（usesTabularNums=false），各页面模块仅停留在文字表格描述，未能提供真实可运行的组件对比画布。

### 实验组评语（Treatment）
> 高度贴合核心痛点与落地诉求：构建了“Hardware DevKit / Signal Bench”精密硬件风格，以 210° 冷青暗底四阶、冷白半透明描边、1px 顶部内高光与 2/4/6px 倒角替代常见 AI 模板，并输出完整 :root 变量表（含字号/行高/字距、4px 网格间距、85ms/140ms/210ms 动效时长）、5 条带具体数字的铁律、1:1 逐项校对矩阵，以及 33303 字符的可直接运行交互的 HTML 品味画布（hasHtmlDoc=true, usesTabularNums=true, hasResponsiveMedia=true, fakeSocialProofCount=0）。主要扣分项为探针检出 1 处 transition-all 与 1 处 heavyShadowCount（与自身反大模糊阴影原则略有冲突），且仅提供深色单一主题而未给浅色备选。
