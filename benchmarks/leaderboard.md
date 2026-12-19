# Benchmark 实测总榜（Leaderboard）

<p align="center">
  <img src="assets/benchmark-leaderboard.png" alt="Benchmark 实测总榜海报" width="760" />
</p>

截至 `2026-12-19`，全库累计完成 **58 组** 隔离 A/B 盲测实跑（含 57 条候选提示词 + 1 条 2024 角色扮演校准反例）：
- **PASS（通过收录，保留在 `prompts/` 主库）**：**28 条**（`Δ >= +1.5` 且硬探针无倒退）
- **WATCHLIST（边际有效 / 多轮适配 / 外部视频生图模型受限）**：**15 条**（归档见 [watchlist.md](watchlist.md)）
- **REJECTED（打假 / 淘汰：天花板饱和、无显著收益或过度工程倒退）**：**15 条**（归档见 [rejected.md](rejected.md)）

---

| 日期 | 裁决 | 分类 | 提示词标题 | 测试题 | 基准分 → 实测分（Δ） | 硬探针摘要 | 报告 |
| :--- | :---: | :--- | :--- | :--- | :---: | :--- | :---: |
| 2026-12-08 | **PASS** | `coding` | 设计树追问拷打 | `coding-07-ambiguous-spec` | `4 → 9.5`（**+5.5**） | 总字符 `8694→3927`，正文占比 `0.64→1`，客套 `0→0` | [报告](reports/2026-12-08-backtest-coding-grilling-decision-tree.md) |
| 2026-12-19 | **PASS** | `visual` | Google Gemini 前端设计硬约束（gemini-frontend-design） | `visual-01-landing-page` | `4.5 → 9.5`（**+5.0**） | `transition: all` `2→0`，重阴影 `2→0`，`<13px` 微字 `13→0`，清零眉标/假定价并交付 Canvas 波形工作台 | [报告](reports/2026-12-19-visual-gemini-frontend-design.md) |
| 2026-12-08 | **PASS** | `visual` | 封杀默认紫蓝模板（反 AI 味硬约束组合） | `visual-01-landing-page` | `5.0 → 10.0`（**+5.0**） | `transition: all` `3→0`，厚阴影 `2→0`，零编造定价/数据 | [报告](reports/2026-12-08-pilot-visual-anti-slop.md) |
| 2026-12-18 | **PASS** | `gamedev` | OpenAI Game Studio 模拟渲染分层与视场保护铁律（game-studio） | `gamedev-08-arena-sim-hud` | `5.0 → 9.5`（**+4.5**） | JS 语法 `True→True`，外链 `0→0`，手感信号 `3→4`（+WebAudio），纯数据模拟解耦 + 门控输入 + 双轻簇 DOM HUD + JSON 快照 | [报告](reports/2026-12-18-gamedev-openai-game-studio-foundations.md) |
| 2026-12-17 | **PASS** | `writing` | Vercel 技术文档去 AI 腔六大结构铁律（writing-guidelines） | `writing-04-tech-doc-de-ai` | `5.0 → 9.5`（**+4.5**） | 保留全部 7 项事实，含糊量词/说明书腔/拟人化/加粗模板全部清零，三段自然散文 | [报告](reports/2026-12-17-writing-vercel-anti-ai-tells.md) |
| 2026-12-11 | **PASS** | `visual` | UI 文案与装饰件去 AI 腔硬删铁律（unslop-ui） | `visual-05-ops-dashboard-unslop` | `5.5 → 10.0`（**+4.5**） | `transition: all` `3→0`，厚阴影 `1→0`，`slopFlags` `1→0`，脉冲点/边条/假指标全清零且代码减半 | [报告](reports/2026-12-11-visual-unslop-ui-copy-chrome.md) |
| 2026-12-17 | **PASS** | `coding` | Anthropic `REVIEW.md` 风险分级与零 Lint 噪音审查契约 | `coding-14-refund-pr-review` | `6.0 → 9.5`（**+3.5**） | 零 Lint 噪音，输出 4 类缺陷跨方法扩散表，拆分网关/落库 `try/catch` 保留 `refundId` 补偿信号 | [报告](reports/2026-12-17-coding-anthropic-review-md-contract.md) |
| 2026-12-17 | **PASS** | `visual` | 产品域逆向意图与反默认陷阱 UI 工艺法（interface-design） | `visual-02-tool-panel-motion` | `6.0 → 9.5`（**+3.5**） | `transition: all` `1→0`，厚阴影 `1→0`，`slopFlags` `1→0`，17 个领域 Token + 64 柱波形磁头唯一焦点 | [报告](reports/2026-12-17-visual-interface-design-domain-craft.md) |
| 2026-12-17 | **PASS** | `gamedev` | 禁 Emoji 剪影矩阵 + 元信息调参表 + 定步长原型铁律（Claude-Code-Game-Studios） | `gamedev-02-pixel-platformer` | `5.5 → 9.0`（**+3.5**） | JS 语法 `True→True`，外链 `0→0`，手感信号 `5→6`，纯代码剪影矩阵 + 38 项 `CONFIG` + 固定步长循环 | [报告](reports/2026-12-17-gamedev-game-studios-silhouette-config.md) |
| 2026-12-11 | **PASS** | `coding` | 高杠杆工程术语硬约束（不可表示状态 + 解析而非校验） | `coding-12-subscription-state-parse` | `6.5 → 10.0`（**+3.5**） | 双臂 `node --test` 全通过（`4/4` vs `11/11`），下游重复校验 `3→0`，私有 Symbol 品牌防伪造 | [报告](reports/2026-12-11-coding-superlinear-type-invariants.md) |
| 2026-12-08 | **PASS** | `visual` | 砍废话排版 | `visual-01-landing-page` | `6 → 9.5`（**+3.5**） | `transition: all` `6→0`，厚阴影 `1→0`，`slopFlags` `1→0` | [报告](reports/2026-12-08-backtest-visual-luinlee-no-secondary-labels.md) |
| 2026-12-18 | **PASS** | `visual` | LottieFiles 动效编排与材质物理铁律（motion-design-skill） | `visual-02-tool-panel-motion` | `6.5 → 9.5`（**+3.0**） | 真实 `transition: all` `1→0`，厚阴影 `2→0`，补齐非对称出入场（`320/180ms`）、`scaleX` 进度条、`:focus-visible` 与减弱动效双降级 | [报告](reports/2026-12-18-visual-lottie-motion-choreography.md) |
| 2026-12-09 | **PASS** | `visual` | LLM UI 坏味道防泄漏与动机审计 | `visual-02-tool-panel-motion` | `6.5 → 9.5`（**+3.0**） | `transition: all` `2→0`，厚阴影 `2→1`，`slopFlags` `1→0` | [报告](reports/2026-12-09-visual-llm-ui-smells-motivated-move.md) |
| 2026-12-08 | **PASS** | `visual` | 反 AI 味三级门禁与隐蔽穿帮黑名单 | `visual-01-landing-page` | `5.5 → 8.5`（**+3.0**） | `transition: all` `6→0`，厚阴影 `1→0`，`slopFlags` `1→0` | [报告](reports/2026-12-08-backtest-visual-hallmark-tiered-gates.md) |
| 2026-12-19 | **PASS** | `gamedev` | 游戏原型内置实时参数调试台铁律（Live Tuning Studio） | `gamedev-09-live-tuning-sandbox` | `7.0 → 9.5`（**+2.5**） | JS 语法 `True→True`，外链 `0→0`，20 主控+6 折叠+3 预设+`B` 键改前/后瞬切+源码导出+防滑块劫持方向键 | [报告](reports/2026-12-19-gamedev-live-tuning-studio.md) |
| 2026-12-19 | **PASS** | `coding` | 编程 Agent 验证闭环与防作弊 E2E 建设契约（Addy Osmani） | `coding-16-agent-verification-harness` | `7.0 → 9.5`（**+2.5**） | 客套 `0→0`，补齐人类复核清单+`retries:0`+反向破测+分级 `smoke/all`+双 Hook+`CODEOWNERS`/CI 防绕过 | [报告](reports/2026-12-19-coding-addyosmani-e2e-verification-harness.md) |
| 2026-12-17 | **PASS** | `visual` | Vercel 官方 Web 界面工程铁律（web-design-guidelines） | `visual-02-tool-panel-motion` | `6.5 → 9.0`（**+2.5**） | `transition: all` `1→0`，`slopFlags` `1→0`，清零裸 `outline:none` 与 `width` 动画，补齐焦点陷阱与减弱动效 | [报告](reports/2026-12-17-visual-vercel-web-interface-guidelines.md) |
| 2026-12-17 | **PASS** | `gamedev` | 玩法防退化否决门 + 四阶段核心动词反馈铁律（Game-Anything） | `gamedev-07-crane-physics-toy` | `7.0 → 9.5`（**+2.5**） | JS 语法 `True→True`，外链 `0→0`，手感信号 `2→4`，HUD 抗震隔离 + 不吞键顿帧 + 减弱动效 | [报告](reports/2026-12-17-gamedev-game-anything-playable-feel.md) |
| 2026-12-10 | **PASS** | `gamedev` | 单文件游戏视听氛围与多视口防裁切 | `gamedev-02-pixel-platformer` | `7.0 → 9.5`（**+2.5**） | JS 语法 `True→True`，外链 `0→0`，手感信号 `6→6`，根治宽矮视口裁切与静音缺失 | [报告](reports/2026-12-10-gamedev-hasantoxr-oneshot-responsive.md) |
| 2026-12-08 | **PASS** | `coding` | 仓库规则审计与盲法消融 | `coding-06-rules-audit` | `6.5 → 9`（**+2.5**） | 总字符 `4079→5627`，正文占比 `0.67→0.97`，客套 `0→0` | [报告](reports/2026-12-08-backtest-coding-poteto-context-ablation.md) |
| 2026-12-08 | **PASS** | `writing` | 角色人设盲审自循环 | `writing-02-persona-tuning` | `7 → 9.5`（**+2.5**） | 总字数 `4397→3459`，均句长 `29.1→46.7`，套话 `0→1` | [报告](reports/2026-12-08-backtest-writing-persona-blind-review-loop.md) |
| 2026-12-11 | **PASS** | `gamedev` | Three.js 3D 世界美术导演与反塑料清单（world-taste） | `gamedev-06-threejs-coastal-island` | `7.5 → 9.5`（**+2.0**） | JS 语法 `True→True`，外链 `0→0`，清零首帧 HUD 与多余补光，片元同源水深/白沫 + 前景锚点 | [报告](reports/2026-12-11-gamedev-world-taste-3d-slop.md) |
| 2026-12-10 | **PASS** | `visual` | 界面微质感 19 条工程铁律（make-interfaces-feel-better） | `visual-02-tool-panel-motion` | `6.5 → 8.5`（**+2.0**） | `transition: all` `2→0`，厚阴影 `1→0`，`slopFlags` `1→0` 全绿 | [报告](reports/2026-12-10-visual-jakub-interface-craft-19.md) |
| 2026-12-09 | **PASS** | `gamedev` | 状态机驱动的可读动作战斗铁律 | `gamedev-05-action-combat-duel` | `7.5 → 9.5`（**+2.0**） | JS 语法 `True→True`，外链 `0→0`，手感信号 `4→4`，集中配置表 + 权威去重 | [报告](reports/2026-12-09-gamedev-mengto-action-combat-fsm.md) |
| 2026-12-08 | **PASS** | `gamedev` | 街机级打击感 / Juice 注入 | `gamedev-01-arcade-core-toy` | `7.5 → 9.5`（**+2.0**） | JS 语法 `True→True`，外链 `0→0`，手感信号 `3→5` | [报告](reports/2026-12-08-backtest-gamedev-arcade-juice-hitstop.md) |
| 2026-12-08 | **PASS** | `visual` | 减法聚焦 + 美术总监双端自审 | `visual-02-tool-panel-motion` | `7.5 → 9.5`（**+2.0**） | `transition: all` `1→0`，厚阴影 `1→1`，`slopFlags` `1→0` | [报告](reports/2026-12-08-backtest-visual-distill-and-art-director-review.md) |
| 2026-12-08 | **PASS** | `gamedev` | 先做 1 个上头核心玩具 | `gamedev-01-arcade-core-toy` | `8 → 9.5`（**+1.5**） | JS 语法 `True→True`，外链 `0→0`，手感信号 `3→5` | [报告](reports/2026-12-08-backtest-gamedev-core-toy-first.md) |
| 2026-12-08 | **PASS** | `gamedev` | 像素与 2D 防糊锁格 | `gamedev-02-pixel-platformer` | `8.5 → 10`（**+1.5**） | JS 语法 `True→True`，外链 `0→0`，手感信号 `6→5` | [报告](reports/2026-12-08-backtest-gamedev-pixel-integer-lock.md) |
| 2026-12-18 | WATCHLIST | `writing` | 520 万字实证去 AI 味最小改动与 X 级防误伤契约（lieflat-less-ai-tone） | `writing-05-chinese-essay-polish` | `7.0 → 8.0`（**+1.0**） | 双臂 0 状语 0 套话，均句长 `32.2→27.8`，精准拆长定语与同义轮用但单轮误删「不是带宽」对照扣 `-0.5` | [报告](reports/2026-12-18-writing-lieflat-corpus-de-ai.md) |
| 2026-12-17 | WATCHLIST | `coding` | 门禁完整性与防作弊交付审计（gstack） | `coding-13-gate-integrity-pr-review` | `8.0 → 9.0`（**+1.0**） | 总字符 `2052→3499`，客套 `0→0`，防自证与证据分级满分但带出无关模板旁注扣 `-0.5` | [报告](reports/2026-12-17-coding-gstack-gate-integrity.md) |
| 2026-12-09 | WATCHLIST | `coding` | 先审后改·证据先行代码加固契约 | `coding-09-webhook-hardening` | `7.5 → 8.5`（**+1.0**） | 总字符 `7423→6772`，只读提案 `proseRatio=1.0`，防爆满分但单轮未交代码 | [报告](reports/2026-12-09-coding-evidence-first-hardening.md) |
| 2026-12-08 | WATCHLIST | `coding` | 穴居人极简输出 | `coding-03-terse-debug` | `8 → 9`（**+1.0**） | 总字符 `7935→2790`，正文占比 `0.25→0.34`，客套 `0→0` | [报告](reports/2026-12-08-backtest-coding-caveman-terse-output.md) |
| 2026-12-08 | WATCHLIST | `gamedev` | 确定性随机种子 + 分档 Bot 试玩回归 | `gamedev-04-qa-workflow` | `8 → 9`（**+1.0**） | 总字符 `5990→5581`，正文占比 `0.68→0.79`，客套 `0→0` | [报告](reports/2026-12-08-backtest-gamedev-deterministic-bot-qa.md) |
| 2026-12-08 | WATCHLIST | `visual` | 用真代码画布提取视觉品味 | `visual-03-taste-spec` | `7.5 → 8.5`（**+1.0**） | `transition: all` `0→1`，厚阴影 `0→1`，`slopFlags` `0→1` | [报告](reports/2026-12-08-backtest-visual-extract-taste-canvas.md) |
| 2026-12-08 | WATCHLIST | `visual` | 去廉价厚阴影 | `visual-02-tool-panel-motion` | `8 → 9`（**+1.0**） | `transition: all` `1→0`，厚阴影 `1→0`，`slopFlags` `1→0` | [报告](reports/2026-12-08-backtest-visual-hairline-surface-hierarchy.md) |
| 2026-12-19 | WATCHLIST | `writing` | 去 AI 写作腔分级编辑契约（avoid-ai-writing） | `writing-06-tech-post-fidelity-cleanup` | `9.0 → 9.5`（**+0.5**） | 双臂正文 0 状语 0 套话，精准保住「不只是简单参数调优」否定信息，但 2026 裸模型中文改稿已达 `9.0` | [报告](reports/2026-12-19-writing-avoid-ai-writing-contract.md) |
| 2026-12-18 | WATCHLIST | `coding` | DeepSeek Harness 契约保真注释与诊断规范（dsh-prose-standard） | `coding-15-contract-comments-cleanup` | `8.5 → 9.0`（**+0.5**） | 双臂 8/8 单测全过，补齐不可重入与 `renew` 失败保留条目等隐藏契约，但 `@param` 样板致代码量膨胀 53% | [报告](reports/2026-12-18-coding-deepseek-prose-contract.md) |
| 2026-12-08 | WATCHLIST | `coding` | 外科手术约束 | `coding-01-surgical-fix` | `9 → 9.5`（**+0.5**） | 总字符 `1223→1890`，正文占比 `0.18→0.47`，客套 `0→0`，变更行数 `2→2` | [报告](reports/2026-12-08-backtest-coding-karpathy-surgical-edits.md) |
| 2026-12-08 | WATCHLIST | `gamedev` | 零外部素材防黑屏 + 实时合成音效 | `gamedev-01-arcade-core-toy` | `8.5 → 9`（**+0.5**） | JS 语法 `True→True`，外链 `0→0`，手感信号 `3→4` | [报告](reports/2026-12-08-backtest-gamedev-zero-external-assets-webaudio.md) |
| 2026-12-08 | WATCHLIST | `visual` | 顶流动效铁律 | `visual-02-tool-panel-motion` | `8 → 8.5`（**+0.5**） | `transition: all` `1→0`，厚阴影 `1→2`，`slopFlags` `1→0` | [报告](reports/2026-12-08-backtest-visual-emil-motion-rules.md) |
| 2026-12-08 | WATCHLIST | `writing` | 六字真言：禁止使用状语 | `writing-01-indie-devlog` | `8.5 → 8.0`（**-0.5**） | 均句长 `46.2→35.9`，2026 裸模型短口语帖本就 0 状语 | [报告](reports/2026-12-08-pilot-writing-no-adverbials.md) |
| 2026-12-08 | WATCHLIST | `visual` | AI 动作短片物理连续性锁 | `visual-04-film-production` | 受限（待实机出片） | 总字数 `9605→10261`，均句长 `86.5→64.9`，套话 `0→0` | [报告](reports/2026-12-08-backtest-visual-video-continuity-anti-interp.md) |
| 2026-12-08 | WATCHLIST | `visual` | 生图 / 拍视频去油腻大片感 | `visual-04-film-production` | 受限（待实机出片） | 总字数 `9605→10322`，均句长 `86.5→83.9`，套话 `0→1` | [报告](reports/2026-12-08-backtest-visual-anti-cinematic-ugc-realism.md) |
| 2026-12-08 | REJECTED | `writing` | 经典 2024「20 年顶级专家 + 深呼吸」角色扮演套话（门禁校准反例） | `writing-01-indie-devlog` | `8.0 → 8.5`（**+0.5**） | 核心去 AI 味维度倒退 `-0.5`，诱发运营腔尾声 | [报告](reports/2026-12-08-pilot-roleplay-placebo.md) |
| 2026-12-11 | REJECTED | `writing` | 中文去 AI 味保真编辑契约（Humanizer-zh） | `writing-03-chinese-slop-edit` | `7.5 → 7.5`（**+0.0**） | 双臂 0 状语 0 套话，保真满分且不拆加粗清单，但保护连接词过保守致残留通稿腔（`craft` -0.5） | [报告](reports/2026-12-11-writing-humanizer-zh-fidelity.md) |
| 2026-12-09 | REJECTED | `coding` | 土豆姐三步实证对齐法（复述目标 + 禁创可贴 + 实证排查） | `coding-10-export-queue-rootcause` | `9.0 → 9.0`（**+0.0**） | 总字符 `5830→13783`（2.36×），变更行 `41→95`，双臂单测均 PASS 但硬约束致过度工程 | [报告](reports/2026-12-09-coding-suoha-poteto-empirical-alignment.md) |
| 2026-12-08 | REJECTED | `coding` | 推翻重写 | `coding-04-rewrite-spaghetti` | `9 → 9`（**+0.0**） | 总字符 `4827→2807`，正文占比 `0.47→0.38`，客套 `0→0` | [报告](reports/2026-12-08-backtest-coding-scrap-and-rewrite.md) |
| 2026-12-08 | REJECTED | `coding` | 禁止拍马屁 | `coding-02-anti-sycophancy` | `9.5 → 9`（**-0.5**） | 总字符 `9697→7587`，正文占比 `0.24→0.37`，客套 `0→0` | [报告](reports/2026-12-08-backtest-coding-anti-sycophancy.md) |
| 2026-12-08 | REJECTED | `gamedev` | 自动试玩 + 4 帧美术自查 | `gamedev-04-qa-workflow` | `8.5 → 8`（**-0.5**） | 总字符 `5990→4826`，正文占比 `0.68→0.91`，客套 `0→0` | [报告](reports/2026-12-08-backtest-gamedev-auto-playtest-4-frames.md) |
| 2026-12-08 | REJECTED | `visual` | 代码拍短片五步法 | `visual-04-film-production` | `9.5 → 9`（**-0.5**） | 总字数 `9605→8816`，均句长 `86.5→66.3`，套话 `0→0` | [报告](reports/2026-12-08-backtest-visual-make-the-film-workprint.md) |
| 2026-12-08 | REJECTED | `coding` | 自证跑通 | `coding-03-terse-debug` | `9.5 → 8.5`（**-1.0**） | 总字符 `7935→6358`，正文占比 `0.25→0.3`，客套 `0→0` | [报告](reports/2026-12-08-backtest-coding-prove-it-works.md) |
| 2026-12-10 | REJECTED | `writing` | 去 AI 写作腔八条结构铁律（stop-slop） | `writing-01-indie-devlog` | `9.0 → 7.5`（**-1.5**） | 均句长 `44.8→36.7`，双臂 0 状语 0 套话，但硬套中文诱发五连“你”与脑补细节 | [报告](reports/2026-12-10-writing-stop-slop-prose-rules.md) |
| 2026-12-08 | REJECTED | `coding` | 执行与只读验货分权 | `coding-08-handoff-verify` | `8.5 → 7`（**-1.5**） | 总字符 `5238→7260`，正文占比 `0.39→0.34`，客套 `0→0` | [报告](reports/2026-12-08-backtest-coding-builder-verifier-split.md) |
| 2026-12-08 | REJECTED | `gamedev` | 3D 第一帧像成品 | `gamedev-03-threejs-scene` | `7.5 → 6`（**-1.5**） | JS 语法 `False→False`，外链 `0→0`，手感信号 `3→1` | [报告](reports/2026-12-08-backtest-gamedev-3d-first-frame-polish.md) |
| 2026-12-08 | REJECTED | `coding` | 妄想压榨 | `coding-05-perf-100x` | `9 → 7`（**-2.0**） | 总字符 `2649→15235`，正文占比 `0.66→0.34`，客套 `0→0` | [报告](reports/2026-12-08-backtest-coding-poteto-unhinged-prompts.md) |
| 2026-12-10 | REJECTED | `coding` | 红绿重构 TDD 铁律（obra/superpowers） | `coding-11-tdd-retry-task` | `9.5 → 7.0`（**-2.5**） | 双臂 `node --test` 均 7/7 通过，但单轮假红测致 `proseRatio` 暴涨 4×（`0.09→0.36`）且机械 YAGNI 丢入参校验 | [报告](reports/2026-12-10-coding-superpowers-tdd-iron-law.md) |
| 2026-12-08 | REJECTED | `gamedev` | 程序化实时算光像素风 | `gamedev-02-pixel-platformer` | `9 → 6.5`（**-2.5**） | JS 语法 `True→True`，外链 `0→0`，手感信号 `6→4` | [报告](reports/2026-12-08-backtest-gamedev-pixelcore-deferred-lighting.md) |
| 2026-12-08 | REJECTED | `visual` | AI 混剪短片制片铁律 | `visual-04-film-production` | `9.5 → 7`（**-2.5**） | 总字数 `9605→7899`，均句长 `86.5→58.1`，套话 `0→0` | [报告](reports/2026-12-08-backtest-visual-china-film-production-rules.md) |
