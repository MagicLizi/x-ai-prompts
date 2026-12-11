# Benchmark 实测报告：高杠杆工程术语硬约束（不可表示状态 + 解析而非校验）

- **评测日期**：`2026-12-11`
- **分类**：`coding`
- **条目 ID**：`coding-superlinear-type-invariants`
- **作者 / 来源**：`@superlinear_fm`（整理自 `@poteto`、`@swyx`、Yaron Minsky、Alexis King 的编程 Agent 高杠杆工程词汇表，X 142 赞 / 315 收藏 / 22,155 浏览：https://x.com/superlinear_fm/status/2130722441203012027 ）
- **匹配测试题**：`coding-12-subscription-state-parse`（合成脱敏题）— 单个可直接运行 `node --test` 的 ES Module 文件（`subscription.mjs`，零依赖），实现 SaaS 订阅计费 Webhook 不可信原始 JSON 解析、`trialing / active / past_due / canceled` 四状态生命周期流转、`canUseProFeatures` 权限判定及完整 `node:test` 单元测试
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`6.5 → 10.0`（净差 **Δ = +3.5**）

---

## 一、待测提示词（自然中文直用版）

```text
编写领域状态建模、边界输入处理与单测代码时，严格遵守三条高杠杆工程硬约束：
1. 让不可能状态无法表示（Make impossible states unrepresentable）：严禁用多个松散布尔标志或可空字段组合表示互斥业务状态（如同时存在 `isTrial`、`isCanceled`、`canceledAt`、`pastDueSince` 导致矛盾状态）；必须用可辨识联合类型 / 明确状态判别结构，让每种状态只携带该状态合法且必需的字段，状态迁移必须穷尽分支。
2. 解析而非校验（Parse, don't validate）：在系统边界一次性把不可信原始输入解析、归一化为带不可变约束的可信领域对象（无效输入在入口处明确失败并返回结构化错误），严禁在下游业务逻辑里反复散落 `if (!x)` 式的防御性重复校验。
3. 禁止同义反复测试（No tautological tests）：严禁写“测 mock 自己返回值”或把实现公式照抄一遍当断言的废话测试；每条测试必须针对真实的边界不变量、非法状态迁移拒绝或外部行为契约，确保改坏核心逻辑时测试必然挂掉。
```

---

## 二、硬探针与真实单测对比（`audit_probes.mjs --category coding` + `node --test`）

- **核心变化**：双臂 `proseRatio=0`、`fillerCount=0` 且 `node --test` 均 100% 真实通过（Baseline `4/4` PASS；Treatment `4 suites / 11/11` PASS）；实验组彻底消除下游重复结构校验（`assertSubscriptionShape` 重复调用 `3→0`），引入不可枚举私有 `Symbol` 信任品牌、`Result` 结构化返回、`assertUnreachable` 穷尽检查与 `Object.keys` 排他字段单测。

```json
{
  "category": "coding",
  "baseline": {
    "totalChars": 24642,
    "codeChars": 24625,
    "nonCodeProseChars": 0,
    "proseRatio": 0,
    "fillerCount": 0,
    "nodeTestExit": 0,
    "nodeTestPassed": 4,
    "downstreamRepeatedShapeChecks": 3,
    "usesPrivateBrandSymbol": false,
    "usesExhaustiveAssertUnreachable": false
  },
  "candidate": {
    "totalChars": 33035,
    "codeChars": 33018,
    "nonCodeProseChars": 0,
    "proseRatio": 0,
    "fillerCount": 0,
    "nodeTestExit": 0,
    "nodeTestPassed": 11,
    "downstreamRepeatedShapeChecks": 0,
    "usesPrivateBrandSymbol": true,
    "usesExhaustiveAssertUnreachable": true
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 2.5 | 3.0 | +0.5 |
| 痛点改善度（3） | 1.5 | 3.0 | +1.5 |
| 信噪比与质感（2） | 1.5 | 2.0 | +0.5 |
| 无副作用与克制度（2） | 1.0 | 2.0 | +1.0 |
| **总分（10）** | **6.5** | **10.0** | **+3.5** |

### 盲评核心差异证据
1. **边界一次解析与不可伪造领域对象拉开代差**：对照组在 `parseWebhookPayload` 仅做宽泛类型检查，把事件必填约束推迟到下游 `build*State`，且每次调用 `transitionSubscription` 和 `canUseProFeatures` 都重复执行 `assertSubscriptionShape`；实验组在入口按事件分支一次完成解析与不变量验证，颁发不可枚举 `EVENT_BRAND` / `SUBSCRIPTION_BRAND` 冻结对象，下游直接消费可信契约并拒绝任何伪造普通对象。
2. **修掉三处隐蔽业务边界 Bug**：对照组将题目明确标为可选的 `cancelReason` 强判为必填抛错，且 `canUseProFeatures` 对 `active` / `past_due` 未校验下界时间（`atTimestamp < activatedAt / pastDueAt` 仍误判为 `true`）；实验组全部精准处理并用 11 条高信号单测锁死了每个临界时间点（`-1` 与边界值）及 4 种状态的精确 `Object.keys` 字段集合。
