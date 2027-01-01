# Benchmark 实测报告：Anthropic 官方开源 Code Review Skill（`anthropics/knowledge-work-plugins` · `code-review`）

- **评测日期**：`2027-01-01`
- **分类**：`coding`
- **条目 ID**：`coding-anthropic-kwp-code-review`
- **作者 / 来源**：Anthropic（`anthropics/knowledge-work-plugins`，38,826★，`engineering/skills/code-review/SKILL.md`：https://github.com/anthropics/knowledge-work-plugins/blob/main/engineering/skills/code-review/SKILL.md ），经 X 热推 `@EdgeFillAI`（304 赞 / 383 收藏：https://x.com/EdgeFillAI/status/2137948576051339771 ）
- **匹配测试题**：`coding-20270101-pr-review-orders`（100% 合成脱敏题：审查一段 23 行 Express/Node 后端接口 `routes/orders.js`，包含 `teamId`/`sortBy` SQL 注入、水平越权 IDOR、循环 `i <= orders.length` 差一崩溃、循环内 N+1 查询与未下推 `status` 过滤、无界查询、空用户引用及缺少异常捕获）
- **最终裁决**：**WATCHLIST（观望：边际提升 +0.5，裸模型已抓全核心缺陷且固定修复示例引入未核实假设）**
- **盲评总分**：`8.0 → 8.5`（净差 **Δ = +0.5**）

---

## 一、待测提示词（提炼自官方 `code-review/SKILL.md` 中文版）

```text
按结构化四维清单对提供的代码变更做专业 Code Review，给出可执行修复示例：
1. 安全性（Security）：排查 SQL 注入、XSS/CSRF、鉴权与越权缺陷、硬编码密钥、不安全反序列化、路径穿越与 SSRF。
2. 性能（Performance）：排查 N+1 查询、不必要内存分配、热路径 O(n²) 复杂度、缺失索引、无界查询/循环与资源泄漏。
3. 正确性（Correctness）：排查空输入/null/溢出等边界条件、竞态与并发问题、错误处理与传播漏洞、差一错误（off-by-one）与类型安全。
4. 可维护性（Maintainability）：检查命名清晰度、单一职责、重复代码、测试覆盖与非显而易见逻辑的注释。

输出必须严格使用以下结构：
- Summary（1～2 句整体质量概览）
- Critical Issues 表格（编号 / 文件 / 行号 / 问题描述 / 严重度）
- Suggestions 表格（编号 / 文件 / 行号 / 优化建议 / 分类）
- What Looks Good（做得好的地方）
- Verdict（Approve / Request Changes / Needs Discussion）
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category coding` + 语法校验）

- **核心变化**：双臂参考修复代码均通过 `vm.Script` 语法检验，客套废话均为 `0`，且**双臂均 100% 抓全全部 7 类核心漏洞与缺陷**（SQL 注入、IDOR 越权、差一崩溃、N+1 与过滤未下推、无界查询、空用户解引用、缺异常处理）。实验组以 `Summary + Critical Issues 表格（精确行号）+ Suggestions 表格 + What Looks Good + Verdict` 显著提升了 PR 扫描效率，但为了给出“一步到位可执行修复示例”，凭空引入了上下文中不存在的 `team_members` 表、硬编码 `ALLOWED_STATUSES` 枚举并改动了函数签名。

```json
{
  "baseline": {
    "totalChars": 4149,
    "proseRatio": 0.52,
    "fillerCount": 0,
    "fixCodeSyntaxOk": true,
    "caughtAll7Defects": true
  },
  "candidate": {
    "totalChars": 5141,
    "proseRatio": 0.49,
    "fillerCount": 0,
    "fixCodeSyntaxOk": true,
    "caughtAll7Defects": true
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 2.5 | 3.0 | +0.5 |
| 痛点改善度（3） | 2.0 | 2.5 | +0.5 |
| 信噪比与质感（2） | 1.5 | 2.0 | +0.5 |
| 无副作用与克制度（2） | 2.0 | 1.0 | -1.0 |
| **总分（10）** | **8.0** | **8.5** | **+0.5** |

### 盲评核心差异证据 & 观望原因
1. **缺陷检出率已经饱和**：2026/2027 裸模型在常规安全/性能/正确性代码审查上基线已达 `8.0`，无需提示词就能抓全 SQLi、IDOR、差一错误、N+1、无界查询与空指针。
2. **结构化表格与精确行号带来边际收益（+1.5 分项）**：实验组为 `C1–C7` 与 `S1–S4` 标出核对准确的精确行号，补充复合索引、分层单测与 `What Looks Good` 正向反馈，扫描体验确实优于对照组纯分段列表。
3. **无证据脑补表结构与枚举扣回 `-1.0`**：对照组克制保留了 `(req, res, db)` 原签名并在鉴权处标 `TODO`、附注 `{ rows }` 驱动兼容提醒；实验组在修复代码中擅自虚构 `team_members` 表和 `ALLOWED_STATUSES` 枚举（真实业务若有其他订单状态将直接 400 拒单）并多加 `next` 形参。综合净差仅 **+0.5**，未达 `+1.5` 主库门槛，诚实归入观望（更适合接入真实仓库上下文或叠加「缺上下文强制弃权条款」后使用）。
