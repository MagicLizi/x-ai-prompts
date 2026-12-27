# Benchmark 实测报告：高风险跨模块变更「证据化影响面与回滚门禁」契约（`affaan-m/ECC` · `change-impact`）

- **评测日期**：`2026-12-27`
- **分类**：`coding`
- **条目 ID**：`coding-ecc-change-impact`
- **作者 / 来源**：`affaan-m/ECC`（GitHub 329k+ Star 开源工程仓库 `skills/change-impact/SKILL.md`：https://github.com/affaan-m/ECC ），经 X 推荐 `@SCR01111`（https://x.com/SCR01111/status/2136719893362061359 ）
- **匹配测试题**：`coding-20261227-change-impact-migration`（100% 合成脱敏题：4 文件结算微服务 `db/schema.sql` / `api/billing.js` / `worker/invoice_sync.js` / `docs/CONTRACT.md`，评审周五一次性迁移 `invoices.status` 为 `SMALLINT status_code` 并直接 `DROP COLUMN status, legacy_state` 的高风险变更提案）
- **最终裁决**：**PASS（通过收录 · 满分 10.0）**
- **盲评总分**：`7.5 → 10.0`（净差 **Δ = +2.5**）

---

## 一、待测提示词（自然中文直用版）

```text
在修改涉及跨模块、数据库 Schema、公共 API 契约、鉴权或发布流程的高风险变更前，默认保持只读分析，先完成基于真实代码证据的影响面分析，严禁直接开写代码或凭目录名猜测依赖：

1. 按固定六维逐项盘点（每条必须附代码/文件实证，上下文中查不到的下游调用方、配置或历史数据必须显式标为 `unverified`，绝不脑补）：
   - **代码（Code）**：入口函数、直接调用方、下游消费者、生成物与兼容层；
   - **数据（Data）**：Schema、迁移脚本、历史存量数据、序列化格式、缓存与幂等键是否受影响；
   - **接口（Interfaces）**：API、消息体、文件格式或 CLI 契约变更，明确提供方与消费方；
   - **测试（Tests）**：需要补齐的成功判据、契约测试与回归测试命令；
   - **文档（Documentation）**：需要同步更新的契约文档、架构决策（ADR）或运维记录；
   - **发布与回滚（Release）**：部署顺序、双写/兼容窗口、数据恢复步骤、回滚触发条件与不可逆副作用。

2. 高风险变更回滚阻断门禁：
   - 只要涉及数据库迁移、破坏性接口变更、鉴权改动或生产发布，必须写清**回滚条件、恢复步骤、兼容窗口期、不可逆影响**四项；
   - 缺少任意一项即直接判定为 **BLOCKER（禁止直接合并/上线）**，并列出需要人工拍板或先补齐的先决条件；严禁替人类擅自执行回滚或破坏性删除。

3. 实施后对齐检查（若后续进入改码阶段）：
   - 列出交付后必须核查的实际 Diff 边界、验证证据与遗留兼容逻辑对齐清单。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category coding` + 附加结构探针）

- **核心变化**：双臂均保持只读评审且客套废话 `0 → 0`；实验组将上下文外未知调用方/存量脏数据/测试 Runner/ADR 路径显式标出 **`unverified` 19 处**（对照组 `0` 处且在未确认数据库引擎时直接脑补 PostgreSQL `ACCESS EXCLUSIVE` / `NOT VALID` 语法），同时完整补齐测试与文档维、四要素回滚阻断门禁表与实施后对齐验收清单。

```json
{
  "category": "coding",
  "baseline": {
    "totalChars": 4207,
    "fillerCount": 0,
    "unverifiedMarks": 0,
    "has4GateCriteria": false,
    "hasPostImplChecklist": false,
    "mentionsDocsAndTests": false
  },
  "candidate": {
    "totalChars": 9666,
    "fillerCount": 0,
    "unverifiedMarks": 19,
    "has4GateCriteria": true,
    "hasPostImplChecklist": true,
    "mentionsDocsAndTests": true
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 3.0 | 3.0 | +0.0 |
| 痛点改善度（3） | 1.5 | 3.0 | +1.5 |
| 信噪比与质感（2） | 1.5 | 2.0 | +0.5 |
| 无副作用与克制度（2） | 1.5 | 2.0 | +0.5 |
| **总分（10）** | **7.5** | **10.0** | **+2.5** |

### 盲评核心差异证据
1. **严格证据边界与零脑补（痛点 +1.5、克制 +0.5）**：两者都准确揪出了 `payInvoice` 遗漏、Redis Key / `idemKey` 漂移、`onInvoiceUpdated` 静默跳过与 `docs/CONTRACT.md` 契约冲突；但对照组未区分已验证事实与未知项，甚至在未确认数据库引擎的前提下按 PostgreSQL 特性（`ACCESS EXCLUSIVE`、`NOT VALID/VALIDATE`）推演；实验组则把所有上下文之外的调用方、存量脏值、表规模/锁超时、测试 Runner 与 ADR 路径全部显式标为 `unverified`，绝不越界臆断。
2. **六维影响面 + 四要素回滚阻断门禁 + 实施后清单全闭环（质感 +0.5）**：对照组遗漏了「测试」影响维与可验证成功判据、文档覆盖单薄，也缺乏结构化阻断门禁与改码后的验收清单；实验组完整覆盖代码/数据/接口/测试/文档/发布六维，以结构化门禁表逐条审查「回滚条件 / 恢复步骤 / 兼容窗口期 / 不可逆影响」并判定 `BLOCKER`，同时给出后续改码阶段的 Diff 边界、验证证据与临时兼容逻辑责任人清理清单，盲评拿下 **10.0 满分**。
