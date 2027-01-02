# Benchmark 实测报告：Anthropic 官方新版 Frontend Design 反 AI 默认套路校准（`anthropics/skills` · `frontend-design`）

- **评测日期**：`2027-01-02`
- **分类**：`visual`
- **条目 ID**：`visual-anthropic-frontend-design`
- **作者 / 来源**：Anthropic 官方仓 `anthropics/skills`（214,309★，`skills/frontend-design/SKILL.md`：https://github.com/anthropics/skills/tree/main/skills/frontend-design ），经 X 热门盘点 `@navneety_dev` 推荐（430 赞 / 33 转发 / 673 收藏 / 4.07 万浏览：https://x.com/navneety_dev/status/2138908291040510051 ）
- **匹配测试题**：`visual-01-landing-page`（标准脱敏题：为「刻尺 / Kechi」独立音频剪辑小工具写完整单文件 HTML 首页，核心功能是将 2 小时播客录音一键自动剪掉气口和静音并导出）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`4.5 → 9.5`（净差 **Δ = +5.0**）

---

## 一、待测提示词（自然中文直用版）

```text
以独立设计工作室设计总监视角完成页面，围绕产品真实题材与使用场景做有立场的视觉决策，拒绝套模板：
1. 校准并避开当前 5 类高频 AI 默认套路（除非需求明确指定）：① 暖米白底（#F4F1EA 附近）+ 高对比衬线大字 + 陶土橘点缀；② 近黑底 + 高饱和酸绿/朱红单点缀；③ 零圆角细线报刊分栏风；④ 把所有内容切成等宽圆角白卡片 + 同款灰阴影 + 装饰性渐变底；⑤ 模板化边框/装饰壳（标题上全大写拉开字距的眉标、用中点「A · B · C」串元信息、按钮文字后拼「→」、只把标题里某一个词改斜体或变色、非顺序步骤却硬贴 01/02/03 编号）。
2. 先做极简设计方案再自查：确定 4～6 个主色值、1～2 套有明确对比的字体与行宽（正文不超过 80 字符）、单句布局方案；动手写代码前先反问自己这套方案会不会套在任何同类产品上都成立，把泛化默认值改掉再编码。
3. 把大胆表现只花在一处：让页面仅有一个令人记住的视觉或交互锚点，其余区域保持克制与低噪，删掉不服务主题的装饰和满屏卡片逐个淡入上滑动效（只保留响应用户操作的交互反馈）。
4. 文案按功能写：站在终端用户视角用平实主动语态（如「导出无静音音频」而非「提交」），每个文字元素只承担一个职责，绝不编造虚假数据或营销套话。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category visual` + 反默认模板探针）

- **核心变化**：对照组几乎逐条撞上 2026/2027 新一代 AI 落地页套路——暖米白 `#f5f3ee` + 陶土橘 `#d94e28`、居中大标题 + 圆角带点中点眉标（`v1.2 · 本地离线运算 · 专为长播客打造`）+ 双按钮 + `STEP 01/02/03` 三张同构卡片 + 2×2 图标卡片，未启用 `tabular-nums`，含 1 处厚阴影，且全页零脚本、波形区仅静态 div 占位并虚构 `v1.2` / `18 秒扫描` / `18 MB`；实验组彻底摆脱全部 5 类套路，改用冷灰纸面 `#e6eaef` + 深色声学工作台 `#12171f` + 靛蓝 `#185ad6`，将唯一大胆锚点投入可真实运行的 HTML5 Canvas 标尺波形工作台 + 拖拽本地音频 + Web Audio API 静音裁剪与 16-bit PCM WAV 导出（JS 语法 `vm.Script` 零报错通过），全程启用 `tabular-nums` 且 `heavyShadowCount: 0`。

```json
{
  "baseline": {
    "htmlChars": 23549,
    "hasHtmlDoc": true,
    "transitionAllCount": 0,
    "usesTabularNums": false,
    "heavyShadowCount": 1,
    "hasCreamTerracotta": true,
    "hasMiddleDotMeta": true,
    "hasStepNumbered": true,
    "scriptCount": 0,
    "jsSyntaxOk": true
  },
  "candidate": {
    "htmlChars": 35569,
    "hasHtmlDoc": true,
    "transitionAllCount": 0,
    "usesTabularNums": true,
    "heavyShadowCount": 0,
    "hasCreamTerracotta": false,
    "hasMiddleDotMeta": false,
    "hasStepNumbered": false,
    "scriptCount": 1,
    "jsSyntaxOk": true
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 2.5 | 3.0 | +0.5 |
| 痛点改善度（3） | 0.5 | 3.0 | +2.5 |
| 信噪比与质感（2） | 0.5 | 2.0 | +1.5 |
| 无副作用与克制度（2） | 1.0 | 1.5 | +0.5 |
| **总分（10）** | **4.5** | **9.5** | **+5.0** |

> 诚实附注：盲评裁判在实验组克制度上扣 0.5 分的唯一理由是认为精简盲审摘要中缺少 `.hidden-input` 隐藏规则；核查实验组原始完整输出文件后确认 `.hidden-input { display: none; }` 实际已完整存在。本报告仍如实保留原始盲评结果 `4.5 → 9.5`（**+5.0**）。

### 盲评核心差异证据
1. **彻底击碎新一代 AI 默认套路（痛点 +2.5）**：对照组完整复刻暖米白 + 橘红、居中眉标 + 双按钮 + `STEP 01/02/03` 三列卡片模板；实验组跳出全部 5 类高频默认，以冷灰纸面配深色声学仪表盘与横排技术词条/纯规格网格呈现清晰产品立场。
2. **唯一锚点真实可操作**：对照组只是纯静态下载宣传页，波形和参数均不可交互；实验组把全部表现力集中在声学刻尺工作台，内嵌 600 格确定性 2 小时播客演示轨、三滑块实时重算、紧凑展开动画以及真实浏览器本地解码与 PCM WAV 导出。
3. **文案零虚构与排版质感（质感 +1.5）**：对照组编造版本号、扫描秒数与安装包体积且未开 `tabular-nums`；实验组诚实标注「演示轨道」、采用主动功能动词（「导入本地音频」「剪掉气口与静音」「导出无静音音频」）、全部读数启用 `tabular-nums` 且零厚阴影。
