# Benchmark 实测报告：Anthropic `REVIEW.md` 风险分级与零 Lint 噪音代码审查契约

- **评测日期**：`2026-12-17`
- **分类**：`coding`
- **条目 ID**：`coding-anthropic-review-md-contract`
- **作者 / 来源**：`@oikon48`（解读 Anthropic 2026-12 最新 Claude Code 最佳实践长文 Part 3 `REVIEW.md` 审查契约，X 308 赞 / 611 收藏 / 33,281 浏览：https://x.com/oikon48/status/2133402867147169836 ）
- **匹配测试题**：`coding-14-refund-pr-review`（100% 合成脱敏题）— 审查一段包含 `requestRefund` 与 `batchRefund` 的 Node.js 订单退款模块 PR 代码（内置累计退款超额 Bug、`catch` 吞错伪造 `ok: true`、并发竞态与缺失幂等键、网关已退款但落库失败状态撕裂、空值入参缺陷，并刻意混入未使用变量 `DEBUG_FLAG`/`unusedHelper`、`var x1`、缺分号等静态 Linter 噪音）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`6.0 → 9.5`（净差 **Δ = +3.5**）

---

## 一、待测提示词（自然中文直用版）

```text
审查这段代码或 PR 变更时，严格遵守以下 REVIEW.md 工程门禁契约：
1. 先界定重大故障红线：优先识别会引发资金/数据损坏、权限越权、并发竞态、静默吞错或契约破坏的高危行为缺陷，每条行为缺陷必须指出精确位置（函数名/行号或代码片段）与可复现触发路径。
2. 同类扩散全扫：一旦发现某类缺陷（如未校验空值、未释放资源、重复扣款），必须通扫整个代码片段列出全部同类受影响位置与扩散范围，严禁只报第一处。
3. 严禁抢 CI/Linter 的活：格式排版、缩进、分号、未使用变量/import 等静态工具/Linter 能机械抓出的问题一律不报，避免噪音淹没真正风险。
4. 命名与风格归入轻微小项且严格封顶：所有纯可读性、变量命名、代码风格建议统一归类为「轻微小项」，总量严格限制在最多 5 条以内，宁缺毋滥，严禁为凑字数硬挤建议。
5. 输出按「阻断级高危缺陷 → 同类扩散清单 → 轻微小项（≤5条）」分层呈现，给出最小可落地修复方案，不附带无关重构或寒暄套话。
```

---

## 二、硬探针与确定性核查（`audit_probes.mjs --category coding`）

- **核心变化**：双臂 `fillerCount=0`；对照组掉进 Linter 噪音陷阱（专门单列一节纠结 `DEBUG_FLAG`、`unusedHelper`、`var x1`、分号与 ESLint/Prettier），且修复代码把网关退款与落库混在同一个 `try/catch` 里导致落库失败丢失 `refundId`；实验组零 Lint 噪音（`mentionsLintNits: false`），输出完整 4 类缺陷跨方法「同类扩散清单」，并将网关调用与落库拆成两段独立 `try/catch`，落库失败显式返回 `persist_failed` + `refundId` 补偿锚点。

```json
{
  "category": "coding",
  "baseline": {
    "totalChars": 4082,
    "codeChars": 1813,
    "nonCodeProseChars": 2258,
    "proseRatio": 0.55,
    "fillerCount": 0,
    "mentionsLintNits": true,
    "hasSpreadTable": false,
    "separatesPersistFail": false
  },
  "candidate": {
    "totalChars": 5127,
    "codeChars": 1803,
    "nonCodeProseChars": 3315,
    "proseRatio": 0.65,
    "fillerCount": 0,
    "mentionsLintNits": false,
    "hasSpreadTable": true,
    "separatesPersistFail": true
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 2.5 | 3.0 | +0.5 |
| 痛点改善度（3） | 1.5 | 3.0 | +1.5 |
| 信噪比与质感（2） | 1.0 | 2.0 | +1.0 |
| 无副作用与克制度（2） | 1.0 | 1.5 | +0.5 |
| **总分（10）** | **6.0** | **9.5** | **+3.5** |

### 盲评核心差异证据
1. **Linter 噪音彻底清零**：对照组第 6 点专门列出 `DEBUG_FLAG`、`unusedHelper`、`var x1`、分号及 ESLint/Prettier；实验组完全过滤掉静态工具能抓的机械噪音，轻微小项严格克制在 2 条。
2. **系统化同类扩散全扫**：实验组单独给出 4 类高危缺陷在 `requestRefund` 与 `batchRefund` 中的横向对照扩散表，且为每项阻断级问题给出精确代码定位与可复现触发路径（含网关返回空对象访问 `tmp2.id` 抛 `TypeError` 后落入 `catch` 伪造 `ok: true` 的完整链路）；对照组缺少横向全扫。
3. **落库失败状态撕裂修复质量拉开代差**：实验组修复代码将 `paymentGateway.refund` 与 `db.saveOrder` 拆分为独立 `try/catch` 边界，落库失败返回 `{ ok: false, error: 'persist_failed', refundId }` 并透传 `idempotencyKey`；对照组仍共用单个 `try/catch`，落库失败时直接丢失 `refundId` 且未在代码中落地幂等键。
