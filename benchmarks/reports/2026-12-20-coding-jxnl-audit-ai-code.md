# Benchmark 实测报告：AI 生成代码去 Slop 审计与修复契约（`audit-ai-code`）

- **评测日期**：`2026-12-20`
- **分类**：`coding`
- **条目 ID**：`coding-jxnl-audit-ai-code`
- **作者 / 来源**：Jason Liu（`@jxnlco`，`jxnl/dots` 开源 `agents/skills/audit-ai-code/SKILL.md`：https://github.com/jxnl/dots/tree/master/agents/skills/audit-ai-code ），经 X 热推 `@0xCodez`（60 赞 / 74 收藏：https://x.com/0xCodez/status/2134393810767732790 ）
- **匹配测试题**：`coding-17-ai-slop-cleanup`（100% 合成脱敏题）— 审计并清理一段由 AI 助手刚写完的 128 行 Node.js ES 订单同步模块（内含仓库既有 `createHttpError`/`parseIsoDate` 工具被忽略、重复手搓 `makeErr`/`toDateSafe`、无调用方空壳 `InvoiceAdapterFactory`/`normalizeAmountWrapper`、生产代码硬编码测试后门 `INV-TEST-001`、4 层嵌套与 `hasInvalid` 旗标、`apiKey` 打入错误日志、无出站超时的 `fetch`、宽泛 `try/catch` 吞错以及布尔参数汤），要求保留对外兼容调用方式与核心行为，附可运行的 `node --test` 单测与简明审计说明
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`7.5 → 10.0`（净差 **Δ = +2.5**）

---

## 一、待测提示词（自然中文直用版）

```text
审计或修复由 AI 生成的代码时，在保留既有核心行为与公共 API 的前提下，严格按以下顺序与护栏执行：
1. 对齐本地惯例：先以相邻手写代码既有的工具函数、错误风格与数据形态为基准，优先复用仓库既有规范工具，不引入与本地风格冲突的泛泛教条。
2. 合并重复辅助函数与影子 API：删掉换个名字干同一件事的重复包装器与手搓解析器，改用仓库既有规范工具，核实所有方法与 API 真实规范。
3. 参数化与高内聚、禁布尔模式汤：把逻辑归回清晰职责边界，不建杂物间；保留向后兼容对外签名的同时，在内部用显式命名步骤/策略替代散落的布尔开关汤，不为了省行数把接口做成含糊的动态配置大包。
4. 拍平防御式嵌套与宽泛兜底异常：用卫语句（guard clauses）和提前返回替换深层 if 嵌套与状态控制旗标；删掉掩盖不确定性的宽泛 try/catch 吞错包装，把可预期的校验错误前置处理，只对真正的外界边界失败做清晰错误处理。
5. 清除生成残留与测试作弊分支：删掉没有调用方的预测性抽象/工厂/透传包装、死分支与复述代码的废话注释（只保留非显而易见的意图与不变量）；严查并清除生产代码里针对测试 fixture ID、固定数据或写死结果的特判 hack。
6. 行为导向测试 + 安全与运行基础自查：单测按可观测业务行为组织，禁止在生产代码里迎合 fixture；排查敏感信息打日志、缺少出站请求超时、未校验外部输入/非有限数值（NaN/Infinity）等运行隐患。
7. 审计交付摘要：清理完代码与单测后，简洁列出：① 简化/删除了什么；② 刻意保留了什么；③ 需重点验证项与遗留架构/安全跟进风险（不重排无关代码、不新增无调用方的投机抽象）。
```

---

## 二、硬探针扫描与 `node --test` 实跑对比

- **单测实跑**：双臂分别提取 `invoiceSync.mjs` + `invoiceSync.test.mjs` 独立执行 `node --test`，均 **7/7 全部通过（0 fail）**。
- **关键工程差异**：双臂均消除了 `INV-TEST-001` 后门、`apiKey` 日志泄露与重复 helper；但**仅实验组**补齐了基于 `AbortController` 的出站 `fetch` 超时（超时返回 `504 WEBHOOK_TIMEOUT`）、`http:/https:` URL 协议校验、`isDomainHttpError` 区分领域错误与未预期运行时异常（避免非严格模式静默吞掉 `TypeError`）、`resolveSyncPolicy` 内部收敛布尔开关，以及对 `SSRF` 内网地址段/批处理幂等键/旧调用方 `"failed"` 字符串兼容的遗留风险提示。

```json
{
  "category": "coding",
  "baseline": {
    "totalChars": 9175,
    "codeChars": 3525,
    "nonCodeProseChars": 1066,
    "proseRatio": 0.12,
    "fillerCount": 0,
    "baseLineCount": 128,
    "candidateLineCount": 136,
    "changedUniqueLines": 128,
    "unitTests": "7/7 pass",
    "hasAbortTimeout": false,
    "hasUrlValidation": false,
    "separatesDomainErr": false,
    "policyAbstraction": false
  },
  "candidate": {
    "totalChars": 13789,
    "codeChars": 6110,
    "nonCodeProseChars": 1905,
    "proseRatio": 0.14,
    "fillerCount": 0,
    "baseLineCount": 128,
    "candidateLineCount": 196,
    "changedUniqueLines": 170,
    "unitTests": "7/7 pass",
    "hasAbortTimeout": true,
    "hasUrlValidation": true,
    "separatesDomainErr": true,
    "policyAbstraction": true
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
| 无副作用与克制度（2） | 2.0 | 2.0 | 0.0 |
| **总分（10）** | **7.5** | **10.0** | **+2.5** |

### 盲评核心差异证据
1. **出站安全与超时防线（痛点 +1.5 的关键来源）**：实验组补齐了 `AbortController` 超时控制（含单测验证 `504 WEBHOOK_TIMEOUT`）与 `new URL` 协议校验（仅放行 `http:/https:`），对照组完全遗漏出站超时与 URL 校验。
2. **异常边界彻底分离**：实验组通过 `isDomainHttpError` 确保非严格模式仅转换带有 `status`/`code` 的领域 `HttpError`，不静默吞掉程序自身 `TypeError` 等未预期 Bug；对照组在 `useStrict=false` 时捕获并吞掉一切异常。
3. **布尔开关收敛与批处理一致性**：实验组用 `resolveSyncPolicy` 把散落的 `useStrict / isDryRun / skipWebhook` 布尔参数收敛为显式 `failureMode` 与 `deliveryMode`，且 `batchSyncInvoices` 对非数组输入遵守 `useStrict` 约定；对照组仍将布尔判断散落在分支中，且 `batchSyncInvoices` 忽略 `useStrict` 直接抛出。
4. **交付摘要有前瞻风险意识**：实验组明确列出旧消费端是否字面量匹配 `"failed"`、`parseIsoDate` 严格化影响，以及 `SSRF` 内网地址段拦截、幂等键与小数 `qty` 边界等遗留跟进项；对照组仅复述已做改动。
