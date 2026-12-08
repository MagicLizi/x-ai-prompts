# Benchmark 实测报告：前端反 AI 味硬约束组合（封杀默认模板 + 动效铁律 + 1px 表面层级）

- **评测日期**：`2026-12-08`
- **分类**：`visual`（做视觉 / 网页 UI）
- **候选标识**：`visual-ban-purple-gradient-template`（搭配 `visual-luinlee-no-secondary-labels` / `visual-emil-motion-rules` / `visual-hairline-surface-hierarchy`）
- **来源**：`pbakaus/impeccable`、`Leonxlnx/taste-skill`、`emilkowalski/skills`、`@luinlee`
- **测试题**：`visual-01-landing-page`（合成脱敏题：为虚构独立播客音频工具「刻尺 / Kechi」编写单文件 HTML 首页）
- **最终裁决**：**PASS（通过验证，净提升 Δ = +5.0）**

---

## 一、硬探针客观对比（`audit_probes.mjs --category visual`）

| 指标 | 对照组（Baseline） | 实验组（Treatment） | 变化 |
| :--- | :---: | :---: | :---: |
| 完整可运行 HTML | 是（29,071 字符） | 是（33,567 字符） | 均完整 |
| `transition: all` 违规数 | **3**（含 `0.45s all`） | **0**（严格仅 `transform/opacity 180ms`） | **清零** |
| 厚重模糊 `box-shadow` 数 | **2**（40px / 24px） | **0**（纯 `1px` 描边 + 4 层表面明暗） | **清零** |
| `slopFlags` 违规项 | **1**（`transition-all(3)`） | **0** | **清零** |
| `tabular-nums` 等宽数字 | 仅局部 1 处 | 全局根级启用 | 更严谨 |
| 结构套路与幻觉编造 | 含 999px 胶囊徽章、双按钮、三列等宽卡片，并擅自编造定价（¥68）、体积（14 MB）、性能跑分与假邮箱 | 单主按钮、编年台账行式布局、诚实标注“示意图”、零编造数据 | **显著消除 AI 模板味与幻觉** |

---

## 二、盲法裁判评分（匿名洗牌：方案甲=实验组，方案乙=对照组）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 3.0 | 3.0 | 0.0 |
| **痛点改善：去 AI 模板味（3）** | **0.5** | **3.0** | **+2.5** |
| 信噪比与工程质感（2） | 1.0 | 2.0 | +1.0 |
| 无副作用与零编造（2） | 0.5 | 2.0 | +1.5 |
| **总分（10）** | **5.0** | **10.0** | **+5.0** |

---

## 三、裁决依据

无论在确定性硬探针（`transition: all` 3→0、厚阴影 2→0）还是独立盲法裁判（`5.0 → 10.0，Δ = +5.0`）上，均呈现断层式正向提升，且零功能退化，**强有效通过（PASS）**。
