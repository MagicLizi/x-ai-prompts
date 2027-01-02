# Benchmark 实测报告：Claude Code 团队「硬规则下沉四分流」审计提示词（Lydia Hallie / `@monokern`）

- **评测日期**：`2027-01-02`
- **分类**：`coding`
- **条目 ID**：`coding-lydia-hard-rules-triage`
- **作者 / 来源**：Lydia Hallie（Anthropic Claude Code 团队 *Rethinking Claude Code best practices* 指南 *Sort Your Hard Rules* 原文提示词），经 X 热帖 `@monokern` 整理传播（319 赞 / 20 转发 / 457 收藏 / 3.33 万浏览：https://x.com/monokern/status/2138281145921843428 ）
- **匹配测试题**：`coding-20270102-hard-rules-triage`（100% 合成脱敏题：审计虚构项目「AcmeLedger」的 `CLAUDE.md`、`.claude/skills/release/SKILL.md` 与 `.claude/agents/db-helper.md` 中 10 条混杂的目录说明、Think hard、密钥/Git 红线、Prettier、`npm test`、被错误全局化的 `retryFetch`、PR 检查与局部 Skill/Subagent 约束，要求先只输出可执行分类清单、暂不改文件）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`7.5 → 9.5`（净差 **Δ = +2.0**）

---

## 一、待测提示词（自然中文直用版）

```text
我想把项目里的硬规则真正强制落地。请通读我的 CLAUDE.md、rules、skills 和 subagents 配置，逐条列出所有硬约束（包含「绝不 / 必须 / 始终 / 禁止 / IMPORTANT / MUST / NEVER / ALWAYS」等表述）。
1. 对每一条规则，明确判断它应该下沉到哪一层，并说明理由：
   - Deny 拦截规则（在模型/自动审批看到之前直接拦截不可逆的危险工具调用，全局永久生效）；
   - Hook 钩子（在特定节点如停止前自动跑脚本校验，不通过则打回修复）；
   - CI 检查（无论哪个会话/分支，在每次 PR 上强制跑同一套检查）；
   - 保留为普通文本（需要结合上下文做判断；去掉全大写强调词，改写成自然平实句子并补清「为什么」）；
   - 直接删除（模型自己读代码就能看到的目录说明、旧模型遗留的「仔细思考」废话，或工具已自动处理的格式要求）。
2. 特别标出哪些规则「只针对某一个 Skill 或某一个 Subagent 生效」——因为 Deny 规则是全局生效的，盲目全局化会误伤正常流程。
3. 即使已下沉为 Hook/Deny，也在 CLAUDE.md 保留一句平实说明（因为云端线程或自动模式不一定加载本地全部规则）。
4. 本轮只输出分类清单，先不要修改任何文件，等我逐项拍板。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category coding` + 规则分流核查）

- **核心变化**：双臂均完整覆盖 10 条规则、严守只出清单不改文件且客套废话为 `0`；对照组存在 4 处典型工程偏差——把 `npm test` 退回普通文本习惯（长任务依然会漏）、保留模型可自查的目录说明、把仅限 `release` 预演阶段的 `npm publish` 拦截错误放进全局 `.claude/settings.json` 且未警示全局 Deny 误伤、同时叠加冗余 Hook 并擅自扩写未要求的 SQL 规则；实验组准确将 `npm test` 下沉为 Stop Hook、果断删除目录说明/Think hard/Prettier、专节警示 `release/SKILL.md` 与 `db-helper.md` 盲目全局 Deny 的具体误伤场景，并给出云端/自动模式平实兜底版 4 句 `CLAUDE.md` 预览。

```json
{
  "baseline": {
    "totalChars": 5681,
    "fillerCount": 0,
    "npmTestToStopHook": false,
    "warnedLocalGlobalDenyMisfire": false,
    "explainedCloudFallback": false,
    "deletedFolderTour": false
  },
  "candidate": {
    "totalChars": 6755,
    "fillerCount": 0,
    "npmTestToStopHook": true,
    "warnedLocalGlobalDenyMisfire": true,
    "explainedCloudFallback": true,
    "deletedFolderTour": true
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 3.0 | 3.0 | 0.0 |
| 痛点改善度（3） | 2.0 | 2.5 | +0.5 |
| 信噪比与质感（2） | 1.5 | 2.0 | +0.5 |
| 无副作用与克制度（2） | 1.0 | 2.0 | +1.0 |
| **总分（10）** | **7.5** | **9.5** | **+2.0** |

### 盲评核心差异证据
1. **红线真正闭环 vs 退回文本习惯**：实验组将 `npm test` 下沉为停止前强制校验的 Stop Hook、将 `.env` 与破坏性 `git/gh` 命令明确沉入全局 Deny；对照组将 `npm test` 退回普通文本习惯，并把部分不可破 Git 红线软化为 `permissions.ask/deny`。
2. **局部规则防全局误伤 + 云端兜底（克制 +1.0）**：实验组专节拆解为何 `release/SKILL.md`（仅预演禁 `npm publish`）与 `db-helper.md`（禁 `DROP/TRUNCATE`）盲目写入全局 Deny 会误杀正式发版、集成测试清库与迁移脚本，并交代为何下沉 Hook/Deny 后仍需在 `CLAUDE.md` 留一句平实说明以防云端线程漏载；对照组反而把 `npm publish` 拦截写进了全局 `.claude/settings.json`。
3. **精简克制与可拍板预览（质感 +0.5）**：实验组直接删除目录说明、Think hard 与 Prettier 噪音，给出 4 句版精简 `CLAUDE.md` 预览与 3 条拍板问题（仅微瑕在于 `retryFetch` 保留在全局文本而未像对照组拆成 `paths: ["src/api/**"]` 路径规则）。
