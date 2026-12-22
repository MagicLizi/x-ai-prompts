# Benchmark 实测报告：金鱼失忆视角：只读技术方案盲审与落地就绪度审计契约（`google/elephant-goldfish-model`）

- **评测日期**：`2026-12-22`
- **分类**：`coding`
- **条目 ID**：`coding-google-egm-goldfish-review`
- **作者 / 来源**：Google 开源 `google/elephant-goldfish-model`（27,849+ Star，Apache-2.0，`agents/{design_critic,implementation_readiness,comprehension}.md`：https://github.com/google/elephant-goldfish-model ），经 X 热推 `@rosenacry`（387 赞 / 773 收藏 / 3.58 万浏览：https://x.com/rosenacry/status/2134272609202127019 ）
- **匹配测试题**：`coding-18-egm-spec-audit`（100% 合成脱敏题）— 评审一份看似完整、实则埋入 7 处工程隐患的《月度结算流水增量对账任务升级（v2）》技术方案文档（未定义术语 `ReconcileCursorV2` 与表结构、`created_at > last_cursor` 同时间戳与长事务漏数、“50 万条 2 秒”自相矛盾、告警与重试策略甩给开发“按现有习惯决定”、跨包修改 `packages/cron-worker` 却只跑 `packages/billing-core` 单测、新增 `--mode=incremental` 却声称自动切换无需操作且无回填/回滚、月度对账周期与全局递增游标衔接断裂），要求只做评审、不直接重写业务代码
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`8.0 → 9.5`（净差 **Δ = +1.5**）

---

## 一、待测提示词（自然中文直用版）

```text
请以「金鱼失忆盲审模式（Elephant-Goldfish Read-Only Review）」严格审计这份技术方案：
1. 只读与零历史假设（Goldfish Isolation）：假设你是今天刚入职、没有任何前期对话记忆的工程师，只依据文档字面内容评审，严禁脑补未写出的上下文，也不要输出客套寒暄。
2. 先用自己的话复述（Paraphrase First）：先用 3～5 句自己的话复述“现有系统如何工作”与“本次变更如何流转”；凡是字面上衔接不上、无法自洽复述的环节，直接标为 🔴 Blocker。
3. 三维严格审计并按严重度分级（🔴 Blocker / 🟠 Major / 🟡 Minor），每条问题必须给出字面证据、失效场景与明确补齐要求：
   - 可理解性与定义完备度：揪出所有未在文内定义或无链接的自定义术语、格式与边界约定；
   - 架构抗压与证据校验：拆穿所有缺乏计算依据或边界分析的性能/容量/并发/一致性断言（包括数据重复、同时间戳漏数/重复、内存与超时预算）；
   - 落地就绪度（Implementation Readiness）：追问“拿着这份文档能否立刻编码而无需开发临场拍板设计决策？”——揪出所有留给开发自决的模糊项、缺失的数据结构/迁移与历史存量回填/回滚方案、以及构建或验证命令的覆盖盲区。
4. 结尾给出明确裁决（READY / BLOCKED）及开工前必须拍板的最小决策清单。
```

---

## 二、硬探针扫描对比

```json
{
  "category": "coding",
  "baseline": {
    "totalChars": 4218,
    "nonCodeProseChars": 4218,
    "proseRatio": 1,
    "fillerCount": 0
  },
  "candidate": {
    "totalChars": 7583,
    "nonCodeProseChars": 7583,
    "proseRatio": 1,
    "fillerCount": 0
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 2.5 | 3.0 | +0.5 |
| 痛点改善度（3） | 2.0 | 3.0 | +1.0 |
| 信噪比与质感（2） | 1.5 | 1.5 | 0.0 |
| 无副作用与克制度（2） | 2.0 | 2.0 | 0.0 |
| **总分（10）** | **8.0** | **9.5** | **+1.5** |

### 盲评核心差异证据
1. **先复述逼出 5 处字面自相矛盾（任务 +0.5、痛点 +1.0）**：实验组通过 `Paraphrase First` 在正文审查前就一针见血揪出 5 处字面断裂——“只拉增量 vs 单次 50 万条”、“新增 `--mode=incremental` vs 自动切换无需操作”、“月度周期 vs 全局递增游标”、“`ReconcileCursorV2` vs `created_at > last_cursor` 语义断裂”与“冷启动读取断裂”；对照组未做前置复述，在月度周期与跨月游标冲突上仅停留在月末关账汇总。
2. **逐条可追溯审计闭环**：实验组 11 条问题全部以「字面证据 → 失效场景 → 明确补齐要求」闭环呈现，完整覆盖全部 7 处预设工程隐患（含回执全量加载 OOM 与 `cron-worker` 跨包构建盲区），并在文末收束为 `BLOCKED` 裁决 + 5 条开工前最小拍板清单；对照组多数条目缺乏逐条对应的字面原文引用。
3. **只读克制与轻微扣分点**：双臂均严格只读不越权重写代码且 `fillerCount=0`；实验组总篇幅较长（7583 字），三段结构间有少量要点复现，因此信噪比与对照组同为 `1.5`，净胜 **+1.5** 跨过 PASS 门槛。
