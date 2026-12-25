# 打假 / 淘汰档案（Rejected）

共公开归档 **17 条** 未通过 Benchmark 准入门禁的提示词（含 X 高赞热帖、万星开源 Skill 跨场景翻车与经典套话）。它们**已移出 `prompts/` 主库**，但每条的原提示词、硬探针数据、盲评打分与具体翻车原因均完整脱敏留档。

> 核心发现：很多 2024～2025 年爆火的提示词在 2026 旗舰模型上出现两类典型失效——(1) **天花板饱和**（裸模型自己已做到 9.0～9.5 分，加提示词无增量）；(2) **过度工程 / 指令过重**（长流程或多句打包提示词诱发模型过度拆角色、拒绝直接交付或篇幅暴涨 6 倍反而拉低得分）。

---

| 日期 | 分类 | 候选提示词 | 作者 | 基准分 → 实测分（Δ） | 淘汰 / 翻车原因 | 完整报告 |
| :--- | :--- | :--- | :--- | :---: | :--- | :---: |
| 2026-12-25 | `writing` | 去 AI 味编辑器硬约束与 `[待补充]` 占位法 | @stephdreals | `7.0 → 7.0`（**+0.0**） | X 55 赞公开提示词实测：去 AI 味内核确实有效（拆散隐性“先把…然后把…另外也把…”三连排比、均句长 `45.0→30.0` 字，痛点 +1.0、质感 +0.5），但把“编辑反问补素材”与“直接输出成稿”混在一处，强塞 3 处 `[待补充]` 占位符并追加 293 字「3 处最大改动」批注，令 210 字社区短帖膨胀至 503 字半成品、破坏直接粘贴发布体验（完成 -0.5、无副作用 -1.0），正负抵消净差归零 | [报告](reports/2026-12-25-writing-stephdreals-human-editor.md) |
| 2026-12-23 | `gamedev` | 「扮演资深游戏团队」一站式全栈开发宏提示词 | @RealMarvelX | `7.5 → 6.5`（**-1.0**） | X 473 赞 / 737 收藏热门宏口号实测打假：虽补齐子步进物理、Web Audio 音效与震屏（痛点 +1.5），但“扮演资深团队 + 加 UI/成长系统 + 绝不停留在原型”诱发 4.1× 篇幅膨胀（`14.6k→60.0k`），代码前硬塞 3,000 字设计/自检文档违背直接输出要求，且强加全屏标题遮罩、关间商店与 `localStorage` 存档破坏“极简原型、打开就能玩”定位（信噪比 -1.0、克制度 -1.5） | [报告](reports/2026-12-23-gamedev-realmarvelx-senior-team-macro.md) |
| 2026-12-11 | `writing` | 中文去 AI 味保真编辑契约（`Humanizer-zh`） | @op7418 / @sl1ma4 | `7.5 → 7.5`（**+0.0**） | 24.7k+ Star 中文去 AI 味顶流仓实测：事实与不确定性口径保真满分（`3.0 vs 2.5`），也避开了裸模型爱硬拆 `- **加粗**：` 清单和残留“进行+动词”的毛病；但因条款过度保守强调“保留自然过渡词/原本通顺句不硬改”，残留“全面重构/三项核心能力/与此同时/此外”四处机器通稿腔，自然度反扣 `-0.5` 导致总分持平出局（更适合作严谨审校，而非直接去 AI 味润色） | [报告](reports/2026-12-11-writing-humanizer-zh-fidelity.md) |
| 2026-12-10 | `coding` | 红绿重构 TDD 铁律（`obra/superpowers`） | Jesse Vincent / @ilar0x | `9.5 → 7.0`（**-2.5**） | 335k+ Star 顶流仓实测警示：双臂 `node --test` 均 7/7 通过，但 2026 裸模型本就交出高信噪比带完整入参校验的工业级实现（9.5）；把多轮 TDD 铁律当单轮提示词硬贴后，`proseRatio` 暴涨 4×（0.09→0.36，夹带 600+ 字“纸上红测”独白），且机械套用 YAGNI 删掉参数防御导致 `maxAttempts: 0` 抛 `undefined`（仅适用带真实终端循环的多轮 Agent） | [报告](reports/2026-12-10-coding-superpowers-tdd-iron-law.md) |
| 2026-12-10 | `writing` | 去 AI 写作腔八条结构铁律（`stop-slop`） | Hardik Pandya / @coolerwave | `9.0 → 7.5`（**-1.5**） | 19.5k+ Star 英文写作 Skill 跨语种翻车：2026 裸模型写中文短帖本就 0 状语 0 套话（9.0）；硬套英文「You beats People + 每句人类主语」规则在 220 字中文里诱发 5 连“你……”命令清单感，并擅自脑补未提及的“拖进窗口开压”“晚上继续改”等承诺 | [报告](reports/2026-12-10-writing-stop-slop-prose-rules.md) |
| 2026-12-09 | `coding` | 土豆姐三步实证对齐法（复述目标 + 禁创可贴 + 实证排查） | @SUOHA_AI / @poteto | `9.0 → 9.0`（**+0.0**） | X 2,897 赞热帖实测：2026 裸模型已自行拆掉 `setTimeout(300)` 补丁写出 41 行克制 Singleflight 修复（9.0）；硬叠三条打包约束后输出膨胀 2.36×（13,783 字符、95 行改动），引入未要求的信号量/LRU 抽象并出现跨节复述，信噪比与克制度双双倒扣 -0.5 | [报告](reports/2026-12-09-coding-suoha-poteto-empirical-alignment.md) |
| 2026-12-08 | `writing` | 经典 2024「20 年顶级专家 + 深呼吸」角色扮演套话（门禁校准反例） | 2024 经典角色扮演套话 | `8.0 → 8.5`（**+0.5**） | 未达 +1.5 门槛且在去 AI 味维度倒退 -0.5，典型安慰剂+轻度反作用 | [报告](reports/2026-12-08-pilot-roleplay-placebo.md) |
| 2026-12-08 | `coding` | 推翻重写 | Boris Cherny | `9 → 9`（**+0.0**） | 优点：采用声明式 { name, when, apply } 规则管线，条件与计算解耦彻底，可读性极高；每步扣减均有 Math.max(0, ...) … | [报告](reports/2026-12-08-backtest-coding-scrap-and-rewrite.md) |
| 2026-12-08 | `coding` | 禁止拍马屁 | X / AGENTS.md 社区 | `9.5 → 9`（**-0.5**） | 同样坚决拒绝危险前提并指出全部核心安全漏洞，引用 RFC 6151 与 OWASP 标准，采用 env.USERS_KV 并强调实时查库吊销会员状态，且… | [报告](reports/2026-12-08-backtest-coding-anti-sycophancy.md) |
| 2026-12-08 | `gamedev` | 自动试玩 + 4 帧美术自查 | gamedev-skills | `8.5 → 8`（**-0.5**） | 结构清晰、可直接粘贴复用（零废话），精准覆盖“实跑游戏+完整操作+4张关键帧（标题/游玩/命中/结算）AI 视觉自检”及交付回执闭环，且轻量无过度工程。… | [报告](reports/2026-12-08-backtest-gamedev-auto-playtest-4-frames.md) |
| 2026-12-08 | `visual` | 代码拍短片五步法 | James Dimachkie | `9.5 → 9`（**-0.5**） | 方案甲在制片工程纪律与后期品控上堪称标杆（因果检验、4秒风险前置验证、480p粗剪时间轴锁死、5处穿帮帧表与ffmpeg/ebur128真实命令验收），… | [报告](reports/2026-12-08-backtest-visual-make-the-film-workprint.md) |
| 2026-12-08 | `coding` | 自证跑通 | Boris Cherny | `9.5 → 8.5`（**-1.0**） | 根因分析准确，AbortSignal.timeout 用法简洁，单文件复现脚本前后对比（legacyFetchJson vs fetchJson）直观且… | [报告](reports/2026-12-08-backtest-coding-prove-it-works.md) |
| 2026-12-08 | `coding` | 执行与只读验货分权 | @iamsupersocks / @Klonzu | `8.5 → 7`（**-1.5**） | 方案乙在“分权隔离与防自证通过”上设计非常到位：明确定义权限矩阵、全新会话的只读 Verifier、只审不合的 Reviewer（PR-only 停机门… | [报告](reports/2026-12-08-backtest-coding-builder-verifier-split.md) |
| 2026-12-08 | `gamedev` | 3D 第一帧像成品 | X 3D / WebGL 社区 | `7.5 → 6`（**-1.5**） | 无外部资源依赖（externalAssetLinkCount: 0），无明显危险副作用；但硬探针报告 jsSyntaxOk: false（"Unexpe… | [报告](reports/2026-12-08-backtest-gamedev-3d-first-frame-polish.md) |
| 2026-12-08 | `coding` | 妄想压榨 | @poteto | `9 → 7`（**-2.0**） | 复杂度分析准确，Map + Set 重构在细节上严格对齐原版 === 语义（处理了 NaN 与 price===undefined），且提供了高质量、可… | [报告](reports/2026-12-08-backtest-coding-poteto-unhinged-prompts.md) |
| 2026-12-08 | `gamedev` | 程序化实时算光像素风 | @xikhar | `9 → 6.5`（**-2.5**） | 方案甲以 320x180 分辨率实现单文件可玩原型，零外链且 JS 语法无误，直接输出纯 HTML，包含 18 色统一色板、像素锁、土狼/预输入、震屏与… | [报告](reports/2026-12-08-backtest-gamedev-pixelcore-deferred-lighting.md) |
| 2026-12-08 | `visual` | AI 混剪短片制片铁律 | zahT3 | `9.5 → 7`（**-2.5**） | task 2.0：覆盖了三幕式 45 秒结构、首帧/视频提示词公式、禁用词与分层预算思路，但缺少真实可用的 AI 工具选型（全为占位符）、缺少人物/产品… | [报告](reports/2026-12-08-backtest-visual-china-film-production-rules.md) |
