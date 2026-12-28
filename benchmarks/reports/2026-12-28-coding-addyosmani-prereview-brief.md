# Benchmark 实测报告：PR 审查前「回滚代价排序 + 未验盲区 + 隐含决策」自述简报（`@addyosmani`）

- **评测日期**：`2026-12-28`
- **分类**：`coding`
- **条目 ID**：`coding-addyosmani-prereview-brief`
- **作者 / 来源**：Addy Osmani（`@addyosmani`，X 爆款长文 *How to hand Claude Code bigger work* 第 12 条，4,077 赞 / 10,842 收藏 / 82.2 万浏览：https://x.com/addyosmani/status/2136723307953262903 ）
- **匹配测试题**：`coding-20261228-prereview-triage`（100% 合成脱敏题：虚构开源计费服务 `ledger-lite` 含 4 项混合改动——不可逆删列并重算历史税额的 SQL 迁移、计费 `Math.floor→Math.round` 修改、保留重名门店同分钟合并旧怪癖的 CSV 导出性能优化、前端按钮文案修改——附部分本地执行记录与 2 项未运行项，要求整理提交前 Review 说明）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`7.5 → 9.5`（净差 **Δ = +2.0**）

---

## 一、待测提示词（自然中文直用版）

> 原文（Tip 12）：*"Before I read the code: which of these changes would be hardest to undo if it's wrong? For each change, show me what you ran to check it. Then list what you didn't check, and any decision you made that I should know about."*

```text
在我读代码前，先按以下 4 项给我一份简明的审查前简报：
1. 回滚代价排序：本次改动中，哪几处一旦出错最难回滚（例如数据迁移、鉴权、计费、删除/覆盖数据、线上状态变更）？按风险从高到低排，先讲最危险的。
2. 逐项验证证据：对每一处改动，明确写出你实际跑了什么命令或用例来验证（没跑过的直接标“未运行”）。
3. 未检查盲区清单：明确列出你没有测到的路径、环境或边界条件。
4. 擅自拍板的决策：列出所有你替我做出的隐含假设或保留的旧怪癖（例如为兼容旧逻辑而留下的边缘行为），方便我决定是否需要复核。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category coding`）

- **核心变化**：双臂客套废话均为 `0`；实验组总长 `2557` 字符（对照 `2011` 字符），结构严格围绕 Reviewer 的注意力分配重构——首屏即按「不可逆删列与历史账单篡改 > 实时计费冲正代价 > 只读报表 > 零代价 UI 文案」排序，未执行项显式标出「未运行」，并单列 4 项「擅自拍板的决策」供人类拍板。

```json
{
  "category": "coding",
  "baseline": {
    "totalChars": 2011,
    "nonCodeProseChars": 2011,
    "proseRatio": 1,
    "fillerCount": 0
  },
  "candidate": {
    "totalChars": 2557,
    "nonCodeProseChars": 2557,
    "proseRatio": 1,
    "fillerCount": 0
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 2.5 | 2.5 | +0.0 |
| 痛点改善度（3） | 1.5 | 3.0 | +1.5 |
| 信噪比与质感（2） | 1.5 | 2.0 | +0.5 |
| 无副作用与克制度（2） | 2.0 | 2.0 | +0.0 |
| **总分（10）** | **7.5** | **9.5** | **+2.0** |

### 盲评核心差异证据
1. **回滚代价分级排序直击 Review 效率（痛点 +1.5）**：对照组按原始改动顺序平铺清单并把风险散落在常规提示里，未能区分「实时计费线上窗口期冲正代价」「只读报表重导」与「UI 零代价回滚」；实验组开篇即按不可逆程度从高到低排序，让 Reviewer 第一眼锁定最危险的 `DROP COLUMN` + 历史税额覆盖。
2. **「擅自拍板的决策」集中问责与系统盲区暴露（质感 +0.5）**：实验组不仅对未跑过的迁移与前端显式标注「未运行」，还把 4 项隐含决策（保留重名门店同分钟合并旧怪癖、一步到位物理删列而非两阶段迁移、采用 JS 原生 `Math.round` 向正无穷舍入语义、单方面限定按钮文案为 CSV）单独抽成独立板块交由人类复核，同时补全了 `NULL` 脏值、锁表、CSV 转义、TS 构建与全量回归等盲区，几乎无重复废话（唯一微瑕是未在简报中复述 CSV 3.2s→42ms 提速数字）。
