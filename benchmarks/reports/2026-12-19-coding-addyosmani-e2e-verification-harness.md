# Benchmark 实测报告：编程 Agent 验证闭环与防作弊 E2E 建设契约（Addy Osmani）

- **评测日期**：`2026-12-19`
- **分类**：`coding`
- **条目 ID**：`coding-addyosmani-e2e-verification-harness`
- **作者 / 来源**：Addy Osmani（`@addyosmani`，X Article《Testing for coding agents》，2,218 赞 / 4,325 收藏 / 21.6 万浏览：https://x.com/addyosmani/status/2133821323004760171 ）
- **匹配测试题**：`coding-16-agent-verification-harness`（100% 合成脱敏题）— 为一个 Node.js + SQLite + 轻量 Web UI 的小型团队报销审批系统（提交 → 主管审批/驳回 → 财务打款结算，含金额满 5000 需二级复核规则）设计可直接落地的自动化验证与防作弊方案，解决 AI Agent 重构时「测试全绿但真实流程坏掉」与「Agent 顺手改宽断言糊弄通过」两大问题
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`7.0 → 9.5`（净差 **Δ = +2.5**）

---

## 一、待测提示词（自然中文直用版）

```text
请严格按以下「面向编程 Agent 的验证闭环与防作弊 E2E 建设契约」设计方案：
1. 好验证五条硬指标：所有给 Agent 自检的验证必须同时满足——单条命令一步运行（无需手动登录或另起服务）、明确 Pass/Fail 退出码、失败输出含「预期 vs 实际」可诊断上下文、100% 确定性（禁止靠重跑蒙混脆弱用例）、足够快以支撑高频执行。
2. 分层防「同向犯错」：单元测试必须由人类显式指定输入/输出边界样例（特别是金额边界如 4999 vs 5000，且要求先看到红测再写/改实现，防 Agent 把代码和测试一起写错）；集成测试使用真实 SQLite 实例而非全量 Mock 数据库；大重构交接以端到端（E2E）用户旅程为不可变契约。
3. 七步 E2E 落地流程：
   (1) 从代码库梳理关键用户旅程清单；
   (2) 强制停下来请人类复核并删减清单（确认业务优先级与现状预期不是 Bug）；
   (3) 搭建真实浏览器框架（默认 Playwright）；
   (4) 先选最复杂、贯穿最多模块的一条主链路，用确定性种子数据 + 单行命令跑通并固化为样例模板；
   (5) 逐条补齐剩余关键旅程；
   (6) 在真实浏览器中按人类视角定位元素（如可见按钮文案/语义角色，而非脆弱内部类名），并在测试绿灯后故意破坏对应业务功能一次做反向破测，确认测试真的会红；
   (7) 将验证命令写入 AGENTS.md / CLAUDE.md，并显式配置双 Hook 防护。
4. 双 Hook + CI 真实防线（诚实标注边界）：配置 Hook ① 拦截 Agent 编辑测试文件并在尝试修改前强制停下询问，同时必须诚实指出工具级编辑 Hook 无法拦住 `sed` 等 shell 绕过，因此必须叠加 CI 必跑 + 测试目录变更 PR 人工必审（CODEOWNERS/分支保护）；配置 Hook ② 在每轮结束时自动跑核心烟雾验证，耗时全量套件留给 CI。
```

---

## 二、硬探针扫描对比（`audit_probes.mjs --category coding`）

- **核心变化**：双臂均零寒暄废话（`fillerCount=0`）；实验组给出可直接落地的 `package.json` 分级脚本（`verify:smoke` / `verify:all`）、`playwright.config.ts`（`retries: 0` / `workers: 1` / `CLOCK_NOW` / `tmpdir` SQLite）、`.claude/settings.json` + `guard-tests.mjs` 双 Hook 完整实现以及 `.github/CODEOWNERS` + `ci.yml`，代码配置比例更高（`proseRatio 0.70 → 0.65`）。

```json
{
  "category": "coding",
  "baseline": {
    "totalChars": 7719,
    "codeChars": 871,
    "nonCodeProseChars": 5441,
    "proseRatio": 0.7,
    "fillerCount": 0,
    "fillerHits": []
  },
  "candidate": {
    "totalChars": 12100,
    "codeChars": 1007,
    "nonCodeProseChars": 7885,
    "proseRatio": 0.65,
    "fillerCount": 0,
    "fillerHits": []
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
| 无副作用与克制度（2） | 1.0 | 2.0 | +1.0 |
| **总分（10）** | **7.0** | **9.5** | **+2.5** |

### 盲评核心差异证据
1. **直击“测试全绿但业务已坏”的四大隐蔽漏洞（痛点 +1.0）**：实验组完整补齐了对照组缺失的四环——① Step 2 强制暂停让人类复核清单，防止把历史 Bug 当现状固化进 E2E 契约；② 显式禁用 `retries: 0` 与固定测试时钟 `CLOCK_NOW` 根治 flaky；③ Step 6 绿灯后强制做一次「反向破测（Sabotage Check）」证明测试真能抓 Bug；④ 人类硬编码 `4999 / 4999.99 / 5000 / 5000.00` 输入输出表先红后绿防同向犯错。
2. **工具级双 Hook + 诚实安全边界 + 不阻塞开发（无副作用 +1.0）**：实验组给出完整可运行的 Claude Code `PreToolUse` 测试编辑拦截 Hook（`guard-tests.mjs`）与 `Stop` 烟雾验证 Hook，同时诚实披露工具级 Hook 拦不住 Bash `sed`/`python` 绕过，因此精准叠加 `CODEOWNERS` + 分支保护（含 `Dismiss stale approvals`）+ CI 全量必跑；并且将 `verify:smoke`（15–30s）与 `verify:all`（CI/交接）分层，避免拖慢日常节奏。
3. **对照组短板**：对照组将含全量 E2E 的 `npm run verify` 直接塞进 `.githooks/pre-commit`，会严重阻塞小型团队高频提交并倒逼开发者使用 `--no-verify`；此外缺 Agent 工具级 Hook，且 `playwright.config` / `check-test-integrity.mjs` / `verify-all.mjs` / `verify.yml` 多停留在口头描述未给完整配置代码。
4. **微小瑕疵透明记录**：实验组在 `package.json` 与 Step 4 中对首条 E2E 文件名略有不一致（`01-high-value.spec.ts` vs `01-high-value-reimbursement.spec.ts`），且未包含静态 `.skip` 扫描脚本（`signal_and_craft` 扣 `-0.5`），整体以 `9.5 vs 7.0`（**+2.5**）稳健通过收录。
