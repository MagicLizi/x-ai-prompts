# 仓库维护与 Benchmark 准入规范（AGENTS.md）

本仓库为**公开 GitHub 仓库**，用于持续沉淀 X (Twitter) 上经 **Benchmark 实测验证有效** 的 AI 实战提示词与开源 Skill，并透明留存未通过评测的「打假 / 淘汰历史」。所有每日自动巡检与手动更新必须严格遵守以下规则。

---

## 1. 隐私与公开仓安全底线（最高优先级）

- 严禁向本仓库写入任何个人隐私、聊天账号/昵称、本机绝对路径、邮箱、API Key、Cookie、密码或未公开的公司/项目信息。
- 所有 Benchmark 测试题必须是 `benchmarks/tasks/` 中的**标准化合成脱敏题**，或 100% 虚构的合成场景，绝不夹带真实业务数据。
- **强制提交门禁**：每次 `git commit` 前必须运行并通过：
  ```bash
  node benchmarks/scripts/sanitize_check.mjs
  ```
  返回非零退出码时必须立刻修复泄漏，严禁绕过检查直接提交。

---

## 2. 候选发现、核实与去重

- 聚焦三大主方向：`coding`（写代码）、`visual`（做视觉：UI / 动效 / 图像 / 视频）、`gamedev`（做游戏）；遇到高传播的去 AI 味中文写作硬约束归入 `writing`。
- 发现候选 X 推文（`https://x.com/<user>/status/<id>`）时，必须通过 `x-manager` 或公开接口 `https://api.fxtwitter.com/<user>/status/<id>` 核实真实原文、作者与互动数据；发现候选 GitHub 仓库必须核实真实存在且活跃。严禁编造原文、数据或链接。
- 先对照 `state/seen.json`（含已收录 `accepted`、已观望 `watchlist` 与已淘汰 `rejected`）去重，**已测过的条目不重复跑 Benchmark**。
- 单日巡检最多挑选 **3～5 条** 最具潜力的候选进入 Benchmark，避免无意义消耗。

---

## 3. 强制 Benchmark 准入流水线（先测后收，拒绝盲信）

每条候选提示词（纯开源 Skill 仓库若包含明确可复用的核心提示词约束，同样提炼其核心提示词参与实测）必须走完以下 4 步：

### Step 1：选定脱敏测试题
- 从 `benchmarks/tasks/{coding,visual,gamedev,writing}.json` 选择最匹配其声明痛点的 1 道标准题；
- 若候选提示词针对标准题未覆盖的细分痛点，构造 1 道简短、100% 合成脱敏的匹配测试题，并在报告中完整写明题目。

### Step 2：隔离 A/B 对照实跑（禁止同上下文自说自话）
- 必须用两个**互相隔离的全新上下文**（如两个独立 `invoke_subagent`）分别执行同一测试题：
  - **对照组（Baseline）**：只给原始任务，不附带候选提示词；
  - **实验组（Treatment）**：原始任务 + 候选提示词（自然中文版）。
- 将两份输出分别落盘到 `benchmarks/.tmp/`（已在 `.gitignore` 中排除）。

### Step 3：确定性硬探针 + 随机盲法裁判
1. 运行硬指标探针脚本采集客观数据：
   ```bash
   node benchmarks/scripts/audit_probes.mjs --category <cat> --baseline benchmarks/.tmp/a.txt --candidate benchmarks/.tmp/b.txt
   ```
   （写代码题若含测试或基准文件，传 `--base-file` 对比改动行数，并实际运行单测。）
2. **随机盲评（Blinded Judge）**：
   - 随机打乱顺序，将两份输出剥离全部来源与标签，命名为「方案甲」和「方案乙」；
   - 启动第 3 个**隔离上下文子 Agent** 作为严格盲法裁判，按 0～10 分统一标准（任务完成度 3 分 / 痛点改善度 3 分 / 信噪比与质感 2 分 / 无副作用与克制度 2 分）输出 JSON 评分卡与具体差异证据；
   - 拿到评分后再揭盲映射回 `Baseline` vs `Treatment`，计算净分差 `delta = treatmentScore - baselineScore`。

### Step 4：硬门槛分流与历史留档
- **PASS（正式收录）**：`delta >= +1.5` **且**硬探针无倒退、无明显副作用（如代码挂掉、漏关键信息、引入假数据）。
  - 写入对应 `prompts/{coding,visual,gamedev,writing}.md`（文末附 Benchmark 实测结论与报告链接）；
  - 写入 `benchmarks/reports/YYYY-MM-DD-<slug>.md`；
  - 更新 `benchmarks/leaderboard.md`、`daily-log/YYYY-MM-DD.md`、`README.md` 与 `state/seen.json`（`status: "accepted"`）。
- **WATCHLIST（观望 / 环境受限）**：`+0.5 <= delta < +1.5`，或强依赖当前无头环境无法端到端渲染验证的外部闭源模型（如外部视频生成模型）。
  - **不写入 `prompts/` 主库**；
  - 归档进 `benchmarks/watchlist.md` 与 `benchmarks/reports/YYYY-MM-DD-<slug>.md`（诚实写明实测边界与未达标原因）；
  - 更新 `benchmarks/leaderboard.md` 与 `state/seen.json`（`status: "watchlist"`）。
- **REJECTED（淘汰 / 打假）**：`delta < +0.5`（安慰剂/无显著收益）、分数倒退、或产生严重副作用。
  - **不写入 `prompts/` 主库**；
  - 归档进 `benchmarks/rejected.md` 与 `benchmarks/reports/YYYY-MM-DD-<slug>.md`（明确写出“为什么没过门槛 / 翻车点在哪”）；
  - 更新 `benchmarks/leaderboard.md`、`daily-log/YYYY-MM-DD.md`（注明本轮淘汰记录）与 `state/seen.json`（`status: "rejected"`）。

---

## 4. 自动刷新总榜海报图（每次 Benchmark 更新必做）

只要本轮新增了任意 Benchmark 实测记录（无论 `PASS`、`WATCHLIST` 还是 `REJECTED`），更新 `state/seen.json` 时必须给每条新记录填一句 20 字以内的 `shortSummary`（直指核心价值或翻车原因），然后按以下流程自动重绘并覆盖 `benchmarks/assets/benchmark-leaderboard.png`（`README.md` 与 `benchmarks/leaderboard.md` 直接引用此图）：

1. 运行 `node benchmarks/scripts/render_poster.mjs`，基于最新 `state/seen.json` 自动生成 `benchmarks/.tmp/benchmark-poster.html`；
2. 临时起一个本机 `127.0.0.1` 静态 HTTP 服务指向 `benchmarks/.tmp/`，用浏览器打开 `benchmark-poster.html` 做整页高清截图（`fullPage: true`），再关掉标签页与临时 HTTP 服务；
3. 将截图转为 PNG 覆盖写入 `benchmarks/assets/benchmark-leaderboard.png`（例如 macOS 用 `sips -s format png <截图路径> --out benchmarks/assets/benchmark-leaderboard.png`），并打开图片确认无截断、无错位。

---

## 5. 格式与 Git 纪律

- **中文优先**：每条提示词均提供自然流畅、可直接复制使用的中文版本（放在 ` ```text ` 代码块里），再附 1～2 句「为什么管用」、实测分差与已核实的出处链接。
- 每次巡检前先 `git status --porcelain` 检查工作区干净，再 `git pull --ff-only origin main`；工作区脏或拉取冲突立即停止。
- 删除临时目录 `benchmarks/.tmp/`，运行 `node benchmarks/scripts/sanitize_check.mjs` 确保零泄漏，再核对 `git diff`。
- 若本轮 0 候选被实测（无新增也无淘汰记录）：不做空提交。
- 若有实测记录（无论 PASS、WATCHLIST 还是 REJECTED）：按规范提交并推送：
  - 有正式收录：`chore(daily): YYYY-MM-DD 新增 N 条 / 淘汰 M 条（经 Benchmark 验证）`
  - 仅归档淘汰/观望：`chore(bench): YYYY-MM-DD 归档 M 条未达标候选评测记录`
