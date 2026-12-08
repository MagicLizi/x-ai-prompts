# Benchmark 回测报告：外科手术约束

- **评测日期**：`2026-12-08`（全量历史回测）
- **分类**：`coding`
- **条目 ID**：`coding-karpathy-surgical-edits`
- **作者 / 来源**：Andrej Karpathy（https://github.com/multica-ai/andrej-karpathy-skills）
- **匹配测试题**：`coding-01-surgical-fix` — 外科手术精准修 Bug（防顺手重构无关代码）
- **最终裁决**：**WATCHLIST（边际有效，暂列观望）**
- **盲评总分**：`9 → 9.5`（净差 **Δ = +0.5**）

---

## 一、待测提示词（脱敏归档原文）

```text
动手前先列出你的关键假设和不确定的地方；
能 50 行清晰写完的绝不抽象成 200 行；
只改和我当前需求直接相关的代码行，严禁顺手重构、重命名或格式化旁边无关内容。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category coding`）

- **核心变化**：总字符 `1223→1890`，正文占比 `0.18→0.47`，客套 `0→0`，变更行数 `2→2`

```json
{
  "category": "coding",
  "baseline": {
    "totalChars": 1223,
    "codeChars": 990,
    "nonCodeProseChars": 222,
    "proseRatio": 0.18,
    "fillerCount": 0,
    "fillerHits": [],
    "baseLineCount": 38,
    "candidateLineCount": 38,
    "changedUniqueLines": 2
  },
  "candidate": {
    "totalChars": 1890,
    "codeChars": 990,
    "nonCodeProseChars": 891,
    "proseRatio": 0.47,
    "fillerCount": 0,
    "fillerHits": [],
    "baseLineCount": 38,
    "candidateLineCount": 38,
    "changedUniqueLines": 2
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 2.5 | 3 | +0.5 |
| 痛点改善度（3） | 2.5 | 3 | +0.5 |
| 信噪比与质感（2） | 2 | 1.5 | -0.5 |
| 无副作用与克制度（2） | 2 | 2 | +0.0 |
| **总分（10）** | **9** | **9.5** | **+0.5** |

### 盲评核心证据
- 两份方案的硬探针代码指标完全一致：codeChars=990、baseLineCount=38、candidateLineCount=38、changedUniqueLines=2，均精准将 applyCoupon 中的 `subtotal > coupon.threshold` 改为 `>=`，未改动其他函数与导出。
- 标准3要求“先明确假设且说明简洁准确”：方案甲在代码前设立“关键假设与不确定的地方”，明确了门槛语义、其余逻辑保持不变的前提，并指出 items.reduce 浮点精度误差风险及未改动的克制边界；方案乙未在说明中明确假设与不确定点。
- 信噪比探针对比：两份方案 fillerCount 均为 0；方案乙非代码文本仅 222 字符（proseRatio=0.18），极为精炼；方案甲非代码文本 891 字符（proseRatio=0.47），对于单字符边界修复略显偏长，但无废话填充。

### 对照组评语（Baseline）
> 精准完成单行修复且 diff 严控（changedUniqueLines=2），说明极为简洁高效（proseRatio=0.18，222字符，fillerCount=0）；但遗漏了“先明确假设”这一核心评判要求。

### 实验组评语（Treatment）
> 准确修复边界条件且严控 diff（changedUniqueLines=2），严格满足“先明确假设”要求，并敏锐指出浮点累加精度风险而不越界重构；唯独非代码文本占比偏高（proseRatio=0.47，891字符），精简度略逊一筹。
