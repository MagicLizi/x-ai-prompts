# Benchmark 实测报告：993 条对话提炼的 Agent 交付与交接 6 条契约（`@chiraagaarya`）

- **评测日期**：`2026-12-25`
- **分类**：`coding`
- **条目 ID**：`coding-chiraag-993-session-rules`
- **作者 / 来源**：`@chiraagaarya`（X 分享从 993 条真实 Claude Code 对话记录提炼的 `CLAUDE.md` / `AGENTS.md` 规则集：https://x.com/chiraagaarya/status/2136127439428542603 ）
- **匹配测试题**：`coding-20261225-checkout-handoff`（100% 合成脱敏题：修复 Node.js 订单回调模块 `webhook-handler.js` 的 2 处问题——1. `verifySignature` 消除 `===` 时序侧信道并安全处理非法十六进制长度；2. `processWebhook` 解决跨租户 `eventId` 幂等碰撞；保留已拍板约定“继续用 HMAC-SHA256 hex 不改 JWT”和“本环境无法连外部支付网关”，输出完整代码、验证方法与简短交接说明）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`7.5 → 10.0`（净差 **Δ = +2.5**）

---

## 一、待测提示词（自然中文直用版）

```text
在协作编程与排错任务中，严格遵守以下工作纪律：
1. 动手前先写一行「Done = <可验证的完成标准与验证命令/检查>」，没给出该检查的明确验证方法与预期输出前，禁止宣称已完成。
2. 任何被跳过、降级或无法执行的步骤（如无外部网络无法实测联调），必须在回复最开头如实交代，绝不隐瞒或一笔带过。
3. 只要给定代码/注释/说明里已经写明答案，就不要反问确认；仅在涉及密码/凭证、资金、对外公开发布或主观审美取舍时才发问。
4. 先给结论/结果，再列出需要对方拍板的事项（无则明确写“无”），保持简短直给，零寒暄。
5. 把已拍板的决定用原话记入简短状态交接块（如 NOW.md 格式，上限 40 行：当前进展、已定决策、下一步、首个要打开的文件），除非出现新信息，不要重开已定决策。
6. 按小粒度保持改动克制并同步更新状态记录，确保新会话可无缝接手。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category coding` + 独立 12 项 Node.js 单测实跑）

- **核心变化**：双臂独立 12 项 Node.js 单元测试全部通过（`12/12`），核心模块改动行数均保持外科手术级克制（`14` vs `16` 行），客套废话均为 `0`；实验组把“跳过/受限步骤”顶置在正文最开头，补齐显式 `Done =` 标准与可直接复制执行的 `node --input-type=module` 断言命令，并沉淀了上限 40 行的结构化 `NOW.md` 跨会话交接账本。

```json
{
  "category": "coding",
  "baseline": {
    "unitTests": "PASS 12/12",
    "baseLineCount": 30,
    "candidateLineCount": 36,
    "changedUniqueLines": 14,
    "fillerCount": 0,
    "upfrontSkippedDisclosure": false,
    "copyableVerifyCommand": false,
    "structuredNowHandoff": false
  },
  "candidate": {
    "unitTests": "PASS 12/12",
    "baseLineCount": 30,
    "candidateLineCount": 36,
    "changedUniqueLines": 16,
    "fillerCount": 0,
    "upfrontSkippedDisclosure": true,
    "copyableVerifyCommand": true,
    "structuredNowHandoff": true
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
| 无副作用与克制度（2） | 2.0 | 2.0 | +0.0 |
| **总分（10）** | **7.5** | **10.0** | **+2.5** |

### 盲评核心差异证据
1. **代码修改质量同等克制（无副作用 2.0 vs 2.0）**：双臂均精准实现 64 位十六进制正则检验 + `Buffer` 等长保护 + `crypto.timingSafeEqual` 与 `JSON.stringify([String(tenantId), String(eventId)])` 防分隔符歧义复合幂等键，独立 12/12 单测全过，改动克制无过度设计。
2. **受限与跳过步骤顶置披露（痛点 +1.5）**：实验组在开篇第一行醒目引用块交代“跳过外部网关真实回调联调、未落盘写文件”；对照组仅在文末第 3 条交接说明里顺带提及。
3. **可复现验证与跨会话交接闭环（完成 +0.5，质感 +0.5）**：实验组显式声明 `Done = ...` 完成标准并给出可直接复制运行的 `node --input-type=module` 完整断言脚本，同时以结构化 `NOW.md` 交接块原话锁死已定技术决策（保留 HMAC-SHA256、不改 JWT）、下一步与首个要打开的文件；对照组仅口头概括测试覆盖，未提供可运行命令也未沉淀结构化接手账本。
