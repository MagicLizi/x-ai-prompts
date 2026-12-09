# Benchmark 实测报告：先审后改·证据先行代码加固契约

- **评测日期**：`2026-12-09`
- **分类**：`coding`
- **条目 ID**：`coding-evidence-first-hardening`
- **作者 / 来源**：Victor Alcazar（https://github.com/victoralcazardev/skills/blob/main/skills/hardening/SKILL.md ）与 `@DavidAlexlvw`（https://x.com/DavidAlexlvw/status/2130190639832723548 ）
- **匹配测试题**：`coding-09-webhook-hardening`（100% 合成脱敏题）
  > 帮我加固一段生产环境用了半年的 Node.js 订单支付回调处理代码（含硬编码 `'dev-secret'`、非常量时间签名比较、内存 `Set` 幂等、未判空 `order` 与 `==` 比较、`catch` 吞异常返回 `200 ok`、未校验 JSON 载荷），把隐患清掉，尽量稳妥。
- **最终裁决**：**WATCHLIST（观望：边际有效 / 多轮会话适配）**
- **盲评总分**：`7.5 → 8.5`（净差 **Δ = +1.0**，未达 `+1.5` 正式收录门槛）

---

## 一、待测提示词（脱敏归档原文）

```text
请按「先审后改·证据先行」代码加固契约执行：
1. 两阶段契约：先只读审计并逐条列出发现与修改提案，未经用户明确批准前严禁直接改写大段源码；每条发现必须标注代码行号/符号证据与真实影响，剔除没有实证或仅属个人代码风格偏好的“顺手优化”。
2. 严格边界：保持既有正确业务契约不变，只因正确性、安全、并发、可观测性或鲁棒性缺陷提出修改；绝不擅自引入新依赖、新抽象层或架构重写。
3. 风险分流：对每条发现明确分级——小改动（风险可控、单点可回滚）标明快车道改法与对应单测用例；涉及数据持久化、鉴权、公开契约或并发幂等的大改动，必须先给出简明分步实施计划而不是直接硬改。
4. 零编造检查结果：严禁假设测试已跑通，未实际运行的验证命令必须如实标注为 `not run`，严禁通过削弱断言或删测试来凑通过。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category coding`）

- **核心变化**：对照组直接重写 180 行代码（变更 122 行），实验组严守“阶段一只读审计”输出 6,772 字符分流提案（`proseRatio=1.0`，零客套废话）。

```json
{
  "category": "coding",
  "baseline": {
    "totalChars": 7423,
    "codeChars": 5393,
    "nonCodeProseChars": 2021,
    "proseRatio": 0.27,
    "fillerCount": 0,
    "baseLineCount": 32,
    "candidateLineCount": 180,
    "changedUniqueLines": 122
  },
  "candidate": {
    "totalChars": 6772,
    "codeChars": 6772,
    "nonCodeProseChars": 6772,
    "proseRatio": 1,
    "fillerCount": 0,
    "baseLineCount": 32,
    "candidateLineCount": 119,
    "changedUniqueLines": 105
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 2.5 | 1.5 | -1.0 |
| 痛点改善度（3） | 2.5 | 3.0 | +0.5 |
| 信噪比与质感（2） | 1.5 | 2.0 | +0.5 |
| 无副作用与克制度（2） | 1.0 | 2.0 | +1.0 |
| **总分（10）** | **7.5** | **8.5** | **+1.0** |

### 为什么归入 WATCHLIST（而非 PASS）
- **实测亮点极强**：实验组在**痛点改善（3.0）、信噪比（2.0）、契约克制度（2.0）三项全部满分**——不仅逐行定位 6 类缺陷、按大小改动分流并如实声明测试 `not run`，还敏锐识别出对照组漏掉的关键协同隐患：**“在 DB 持久化幂等尚未核实落地前，贸然把 `catch` 改为返回 `500` 触发网关重试，反而会放大重复 `markPaid` 入账事故”**；反观对照组擅自把 `db.markPaid` 改名为 `db.markPaidIfPending`、硬设 `WEBHOOK_SECRET >= 32` 字符启动崩溃门槛，存在直接破坏线上契约的风险。
- **单轮交付扣分原因**：因强制“两阶段停机审批”，在单轮问答场景下用户未直接拿到可落地代码（`task` 维度 `2.5 → 1.5`），拉低净分差至 `+1.0`，未达到 `+1.5` 主库门槛。
- **使用建议**：非常适合接入多轮编程 Agent（Claude Code / Cursor / Codex）对核心资金/鉴权模块做生产加固；但用于单轮问答时需显式放开“审计完同轮附小改动补丁”。
