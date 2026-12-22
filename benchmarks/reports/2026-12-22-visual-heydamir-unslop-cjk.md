# Benchmark 实测报告：安静外壳 + 单一焦点 + 中文 CJK 反 AI 塑料味重绘契约（`heydamir/unslop`）

- **评测日期**：`2026-12-22`
- **分类**：`visual`
- **条目 ID**：`visual-heydamir-unslop-cjk`
- **作者 / 来源**：Damir Sokolovsky（`@heydamir`，开源仓库 `heydamir/unslop` 32,669+ Star，CC BY 4.0，`skills/unslop/{SKILL.md,references/signs.md,references/cjk.md}`：https://github.com/heydamir/unslop ），经 X 热推 `@itsharmanjot`（https://x.com/itsharmanjot/status/2134178453067030828 ）
- **匹配测试题**：`visual-01-landing-page`（标准题）— 为独立音频剪辑小工具「刻尺 / Kechi」编写单文件 HTML 首页，核心功能是将 2 小时播客录音一键自动剪掉气口与静音并导出
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`6.0 → 9.5`（净差 **Δ = +3.5**）

---

## 一、待测提示词（自然中文直用版）

```text
请按「安静外壳 + 单一焦点 + 中文 CJK 反 AI 塑料味重绘契约」完成页面（不输出多余解释，直接交付完整单文件 HTML）：
1. 动手前先在 HTML 顶部注释锁定 5 行方向：产品一句话、气质（2～3 个具体词，禁用 clean/modern/sleek/minimal/premium 等空洞模板词）、材质世界、1～2 个焦点时刻、1 个产品专属签名细节。
2. 安静外壳 + 单一亮眼焦点：导航、按钮、容器与文字严格使用带微弱色调倾向的中性色阶与 1 个强调色，零发光阴影、零紫蓝渐变、零玻璃拟态彩边、零模糊色块背景；把全部色彩与精致度集中到页面上 1 个代表产品真实世界的核心视觉焦点（如真实感音频波形/静音切除预览画布）。
3. 严格按 4px 间距网格排布，清除一切任意像素值；禁止 Emoji/✨ 图标、全大写宽字距英文装饰标签、感叹号/问候式废话标题与虚假背书数字；标题落在留白安静区，主/次动作各不超过 1 个且不堆叠附属元素。
4. 中文 CJK 专项排版规则（优先级高于拉丁排版习惯）：
   - 根节点必须声明 `lang="zh-Hans"`；字体栈必须显式指定包含多字重的中文字体（如 Noto Sans SC / PingFang SC / Source Han Sans SC），绝不能只写 Inter/Geist 让中文回退系统默认字体；
   - 中文笔画稠密，主标题字重用 600～700（全站严控 400 / 500 / 700 三档字重），全站禁用斜体（`italic`）；
   - 正文行高 1.5～1.7、字距 0，大标题字距不超过 -0.02em；正文加 `line-break: strict`，短标题加 `text-wrap: balance`；
   - 严格使用规范全角中文标点，不中英混排；完整句保留句号，标签/按钮/标题不加句号；不为每条标题上方硬挂无意义的小号加粗眉标。
5. 数字统一使用 `tabular-nums`，禁止 `transition: all` 与 `scale(0)` 动效。
```

---

## 二、硬探针扫描与结构化客观对比

```json
{
  "category": "visual",
  "baseline": {
    "totalChars": 24917,
    "htmlChars": 24906,
    "hasHtmlDoc": true,
    "hasPurpleIndigoGradient": false,
    "transitionAllCount": 0,
    "scaleZeroCount": 0,
    "usesTabularNums": false,
    "hasResponsiveMedia": true,
    "heavyShadowCount": 1,
    "emojiCount": 1,
    "fakeSocialProofCount": 0,
    "slopFlagCount": 0,
    "langZhHans": false,
    "lineBreakStrict": false,
    "textWrapBalance": false,
    "hasUpperTrackedKicker": true,
    "hasBackdropBlur": true,
    "hasInteractiveJs": false
  },
  "candidate": {
    "totalChars": 27624,
    "htmlChars": 27613,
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
    "langZhHans": true,
    "lineBreakStrict": true,
    "textWrapBalance": true,
    "hasUpperTrackedKicker": false,
    "hasBackdropBlur": false,
    "hasInteractiveJs": true
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 2.5 | 2.5 | 0.0 |
| 痛点改善度（3） | 1.0 | 3.0 | +2.0 |
| 信噪比与质感（2） | 1.0 | 2.0 | +1.0 |
| 无副作用与克制度（2） | 1.5 | 2.0 | +0.5 |
| **总分（10）** | **6.0** | **9.5** | **+3.5** |

### 盲评核心差异证据
1. **外壳克制 vs 模板残留（痛点 +2.0）**：实验组彻底清零毛玻璃顶栏（`backdrop-filter`）、重阴影（`1→0`）、大写宽字距英文装饰眉标（`Workflow / Built For Podcasts`）与特殊装饰符号（`1→0`），用哑光浅米灰工程图纸底色、1px 细线边框与朱砂红刀口游标建立安静外壳。
2. **单一真实焦点落到交互级**：实验组以原生 JS 确定性种子绘制 134 根全轨 SVG 波形与 104 根局部毫秒级刀口放大视窗，并支持三档剪辑力度预设与「剪前全轨 / 剪后成片」实时联动重绘；对照组仅输出 35 条静态 `div` 柱状条，无交互能力。
3. **中文 CJK 排版工程完整性**：实验组完整落实 `lang="zh-Hans"`、中文字体栈、`line-break: strict`、短标题 `text-wrap: balance`、全站禁斜体与覆盖时间码和参数表的 `tabular-nums` 等宽数字；对照组停留在 `lang="zh-CN"` 且上述 CJK 工程细节全部缺席。
