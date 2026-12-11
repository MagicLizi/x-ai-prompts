# Benchmark 实测报告：UI 文案与装饰件去 AI 腔硬删铁律（unslop-ui）

- **评测日期**：`2026-12-11`
- **分类**：`visual`
- **条目 ID**：`visual-unslop-ui-copy-chrome`
- **作者 / 来源**：Felipe Basurto（`felipebasurto/unslop-ui`，1,148+ Star，https://github.com/felipebasurto/unslop-ui ）与 `@RoundtableSpace`（X 推文，周涨 +6,517% 飙升榜首：https://x.com/RoundtableSpace/status/2131158266075906392 ）
- **匹配测试题**：`visual-05-ops-dashboard-unslop`（合成脱敏题）— 单文件 HTML + CSS + 原生 SVG/JS 构建与发布监控面板（工具名「铸炉 / FoundryCI」），展示 4 项关键指标（本周构建次数 148、通过率 96.6%、平均耗时 3m 12s、失败待处理 5）、过去 7 天每日构建成功/失败对比柱状图与 4 条最近发布记录列表
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`5.5 → 10.0`（净差 **Δ = +4.5**）

---

## 一、待测提示词（自然中文直用版）

```text
界面与数据看板必须遵守“能删就删、绝不灌水”的反 AI 装饰铁律：
1. 清零冗余文案（U1-U8）：删除标题上方的大写眉标（Eyebrow/胶囊标签）、非步骤清单的装饰性编号（01/02/03）、只复述标题的废话副标题、解说控件用途的“机器人解说”（如“点击下方查看详情”“此图表展示趋势”）、暴露设计意图的括号注脚（如“实时更新”“AI 驱动”）以及用“· / |”串成一串的多余状态条。
2. 清零虚假装饰（U9-U11, U24）：禁止无真实状态绑定的装饰性徽章（LIVE/NEW/PRO）、呼吸脉冲圆点（animate-pulse）、放在彩色方块里的装饰性图标/Emoji，以及卡片边缘的彩色粗竖条（border-l-4 / 彩色伪元素边条）——改用统一 1px 中性细描边或层级底色。
3. 图表与指标零重复编码（U12-U16）：图表标题不写“柱状图/折线图”等图表类型名；删除读图说明书；同一数值只表达一次（不要柱子+顶部数字+Y轴刻度+密集网格线四重叠加，KPI 卡片不堆砌重复占比和多余进度条）；能直接标在数据旁的就删掉图例盒；主核心指标必须视觉加权，禁止一排完全等权平铺的 KPI 卡片。
4. 克制链接与留白：按钮和链接不加装饰性 `→` 箭头；凡是无法对应到界面真实数据的夸大数字或宣传语一律不写。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category visual` + 专项装饰扫描）

- **核心变化**：`transition: all` `3→0`，厚阴影 `1→0`，`slopFlags` `1→0` 全绿；同时代码体量压缩 **57%**（`35,232 → 15,019` 字符），呼吸脉冲圆点（`3→0`）、彩色顶边条（`4→0`）、彩色图标框（`4→0`）、独立图例盒（`1→0`）、虚线网格（`1→0`）、机器人解说（`2→0`）与编造指标（`4→0`）全部清零。

```json
{
  "category": "visual",
  "baseline": {
    "totalChars": 35232,
    "htmlChars": 35221,
    "hasHtmlDoc": true,
    "hasPurpleIndigoGradient": false,
    "transitionAllCount": 3,
    "scaleZeroCount": 0,
    "usesTabularNums": true,
    "hasResponsiveMedia": true,
    "heavyShadowCount": 1,
    "emojiCount": 0,
    "fakeSocialProofCount": 0,
    "slopFlagCount": 1,
    "slopFlags": ["transition-all(3)"]
  },
  "candidate": {
    "totalChars": 15019,
    "htmlChars": 14952,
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
| 任务完成度（3） | 3.0 | 3.0 | +0.0 |
| 痛点改善度（3） | 0.5 | 3.0 | +2.5 |
| 信噪比与质感（2） | 1.0 | 2.0 | +1.0 |
| 无副作用与克制度（2） | 1.0 | 2.0 | +1.0 |
| **总分（10）** | **5.5** | **10.0** | **+4.5** |

### 盲评核心差异证据
1. **对照组几乎踩齐全部 Dashboard AI 塑料味**：含 `.pulse-dot` 呼吸动画圆点、`.kpi-card::before` 彩色顶边条、4 个彩色方块图标框、4 张完全等权平铺 KPI 卡片、3 处 `transition: all`、独立图例+Y 轴刻度+虚线网格+顶部数字+Tooltip 多重编码、机器人解说副标题（“鼠标悬停柱状图可查看单日通过率详情”），且擅自编造了题目未给出的 `SLO 目标 ≥ 95.0%`、`P95 耗时 4m 48s`、`+12.1% 较上周`、`集群华东-A` 等虚假指标。
2. **实验组实现 10.0 满分与代码减半**：以不到一半的代码量（`15,019` vs `35,232` 字符）精准交付全部真实数据，采用 `1.45fr 1fr 1fr 1fr` 非等权主次布局突出核心指标「通过率 96.6%」，用直接数据标注替代独立图例与网格线，零编造指标、零装饰冗余，且原生补齐键盘 `focus/blur` 无障碍交互。
