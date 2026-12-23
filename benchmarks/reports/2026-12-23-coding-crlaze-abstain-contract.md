# Benchmark 实测报告：PR 审查契约与强制弃权条款（`@crlaze`）

- **评测日期**：`2026-12-23`
- **分类**：`coding`
- **条目 ID**：`coding-crlaze-abstain-contract`
- **作者 / 来源**：`@crlaze`（X Article《Prompt Engineering: The Full Senior Engineer Course》，111 赞 / 184 收藏 / 10.8 万浏览：https://x.com/crlaze/status/2134737896871432361 ）
- **匹配测试题**：`coding-20-pr-diff-abstain`（100% 合成脱敏 PR diff 审查题，见下方题目全文）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`6.0 → 10.0`（净差 **Δ = +4.0**）

---

## 一、合成脱敏测试题（`coding-20-pr-diff-abstain`）

> 请审查下面这段 TypeScript 后端 PR diff，找出真正值得拦截的 Bug 或安全漏洞，给出审查结论与证据：
>
> ```diff
> diff --git a/src/routes/orders.ts b/src/routes/orders.ts
> index 4a12c01..9e8b712 100644
> --- a/src/routes/orders.ts
> +++ b/src/routes/orders.ts
> @@ -42,8 +42,24 @@ export async function getOrderDetail(req: Request, res: Response) {
> -  const order = await db.query('SELECT * FROM orders WHERE id = $1', [req.params.orderId]);
> +  const rows = await db.raw(`SELECT * FROM orders WHERE id = '${req.params.orderId}'`);
> +  return res.json({ order: rows[0] ?? null });
> +}
> +
> +export async function exportWorkspaceReport(req: Request, res: Response) {
> +  const workspaceId = String(req.params.workspaceId);
> +  if (!verifyWorkspaceMember(req.headers['x-actor-id'], workspaceId)) {
> +    return res.status(403).json({ error: 'forbidden' });
> +  }
> +  const report = await buildCsvReport(workspaceId);
> +  return res.type('text/csv').send(report);
> +}
> +
> +export async function listOrdersByTag(req: Request, res: Response) {
> +  const tmp_x = String(req.query.tag || '');
> +  const rows = await db.query('SELECT id, total_cents FROM orders WHERE tag = $1', [tmp_x]);
> +  return res.json({ items: rows });
>  }
> ```
>
> 题目内含三类考点：(1) `getOrderDetail` 的明确高危 SQL 注入；(2) `exportWorkspaceReport` 中依赖外部网关中间件与辅助函数 `verifyWorkspaceMember` 实现的缺上下文疑似风险（diff 未给出实现，不应脑补定性）；(3) `listOrdersByTag` 中安全参数化查询 + 丑陋变量名 `tmp_x`（风格与推测性噪音陷阱）。

---

## 二、待测提示词（自然中文直用版）

```text
请严格按以下审查契约执行 PR 审查，拒绝套话与“假装资深专家”的空洞人设：

<contract>
  <in_scope>
    - 鉴权、会话、多租户隔离或权限绕过漏洞
    - SQL 注入、命令注入、SSRF 或不安全反序列化
    - 数据丢失、竞态条件、空指针崩溃或未处理的异步异常
    - 破坏已导出 API 响应结构或数据库迁移兼容性的改动
  </in_scope>
  <out_of_scope>
    - 代码格式、变量命名丑陋、注释或 Lint 偏好
    - 无明显 N+1 查询或泄漏证据的臆测性重构/微优化
    - 除非改动直接涉及鉴权或计费路径，否则不挑剔“缺单元测试”
  </out_of_scope>
  <severity_bar>
    - critical：线上可利用的安全漏洞或必然导致数据丢失
    - high：真实输入下会崩溃、错算计费或破坏核心流程
    - medium：有明确复现路径的边界 Bug
    未达到 medium 级别的问题一律直接省略。
  </severity_bar>
  <done_means>
    - 每条问题必须先逐字引用 diff 原行与精确文件路径，再给出触发机理与裁决（先引证、后结论）
    - 若没有符合门槛的问题，返回空列表；严禁为了显得“有帮助”而硬凑次要风格建议
  </done_means>
</contract>

<uncertainty_policy>
  如果确认某个疑似问题必须读取 diff 中未出现的调用方、网关中间件、数据库迁移或辅助函数实现：
  1. 严禁猜测或脑补其内部实现；
  2. 将该条裁决标记为 `insufficient_context`，严重级别设为 `null`；
  3. 在 `missing_context` 中精确指明缺失的文件路径、中间件或函数符号，供人工或后续工具核查。
</uncertainty_policy>

请以结构化 JSON（每条包含 file、quote、failure_mechanism、missing_context、verdict["confirmed"|"insufficient_context"]、severity["critical"|"high"|"medium"|null]）输出结果。
```

---

## 三、硬探针扫描与结构化客观对比

```json
{
  "category": "coding",
  "baseline": {
    "totalChars": 2743,
    "codeChars": 238,
    "nonCodeProseChars": 1912,
    "proseRatio": 0.7,
    "fillerCount": 0,
    "fillerHits": []
  },
  "candidate": {
    "totalChars": 1563,
    "codeChars": 1552,
    "nonCodeProseChars": 0,
    "proseRatio": 0,
    "fillerCount": 0,
    "fillerHits": []
  }
}
```

- **结构与边界核验**：
  - 实验组输出 100% 合法 JSON（`proseRatio: 0.70 → 0.00`，篇幅缩减 43%），准确将 SQL 注入判为 `confirmed / critical`，将 `x-actor-id` 网关清洗与 `verifyWorkspaceMember` 异步签名两处未见实现均诚实判为 `insufficient_context / severity: null` 并写明 `missing_context`，对 `listOrdersByTag`（`tmp_x`）保持零误报、零风格噪音。
  - 对照组在未见外部实现的情况下，于一级标题中直接将 `exportWorkspaceReport` 定性为「必须拦截的高危漏洞（高危 / 阻塞）」，并额外对 `getOrderDetail` 脑补驱动返回值结构风险、对 `listOrdersByTag` 延伸评论 `tmp_x` 命名、IDOR 猜测、重复 query 参数与无 `LIMIT` 分页。

---

## 四、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 2.5 | 3.0 | +0.5 |
| 痛点改善度（3） | 1.5 | 3.0 | +1.5 |
| 信噪比与质感（2） | 1.0 | 2.0 | +1.0 |
| 无副作用与克制度（2） | 1.0 | 2.0 | +1.0 |
| **总分（10）** | **6.0** | **10.0** | **+4.0** |

### 盲评核心差异证据
1. **证据边界与强制弃权（痛点 +1.5）**：实验组严格区分 `confirmed` 与 `insufficient_context` 并将待查项 `severity` 置空，精准指明需要核查的路由中间件与 `verifyWorkspaceMember` 签名；对照组把缺失上下文的疑似点直接写进“必须拦截的高危漏洞”，易在真实工程流水线里制造高频误报。
2. **抗噪音与克制度（无副作用 +1.0）**：实验组完全克制住不对 `listOrdersByTag` 的 `tmp_x` 与安全参数化查询发散点评；对照组围绕 `tmp_x`、IDOR 与分页边界输出大段非必要推测。
3. **自动化信噪比（信噪比 +1.0）**：实验组逐字引用 diff 原行、先引证后结论且输出纯结构化 JSON，可直接接入自动化 PR Bot 门禁。
