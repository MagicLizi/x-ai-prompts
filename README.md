# X (Twitter) 高能实战 AI 提示词库

面向 **写代码 / 做视觉（UI・图像・视频） / 做游戏** 三个高频创作场景，持续收录 X (Twitter) 上经实战验证、真正能拉高模型上限的高杠杆提示词与开源 Skill。

> 核心原则：**不要 2024 年式的「角色扮演长咒语」**，只收简短、锋利、反常识、贴上去就能立刻减少「AI 味」和返工率的硬约束。全库**中文直用**，复制即发。

---

## 目录导航

| 分类 | 内容重点 | 入口 |
| :--- | :--- | :--- |
| **写代码** | 推翻重写、自证跑通、极限压榨、规则盲测消融、外科手术约束、反拍马屁、设计树追问拷打、穴居人极简输出、执行与只读验货分权 | [prompts/coding.md](prompts/coding.md) |
| **做视觉** | 反 AI 味网页排版、封杀默认紫蓝模板、顶级动效铁律、美术总监自审、去廉价阴影、生图/拍视频去油腻、代码拍短片五步法、真代码品味画布、AI 混剪短片制片铁律、反 AI 味三级门禁、动作短片物理连续性锁 | [prompts/visual.md](prompts/visual.md) |
| **做游戏** | 核心玩具优先、街机打击感（Juice）、像素锁格、程序化防黑屏 + 实时合成音效、3D 第一帧成品感、自动试玩 4 帧自查、程序化实时算光像素风、确定性种子与分档 Bot 试玩回归 | [prompts/gamedev.md](prompts/gamedev.md) |
| **去 AI 味写作（附）** | 极简中文写作约束（「禁止使用状语」）、角色人设盲审自循环 | [prompts/writing.md](prompts/writing.md) |
| **高星开源 Skill 仓** | 已核实可装的工程、设计、动效、游戏开发 Agent Skills 仓库 | [skills-and-repos.md](skills-and-repos.md) |
| **Benchmark 总榜** | 隔离 A/B 实测 + 硬探针 + 盲评跑分总表（含通过 / 观望 / 淘汰） | [benchmarks/leaderboard.md](benchmarks/leaderboard.md) |
| **打假 / 淘汰档案** | 实测无效、安慰剂或翻车的 X 热门提示词公开归档（全脱敏） | [benchmarks/rejected.md](benchmarks/rejected.md) |
| **观望 / 受限档案** | 边际提升不足或强依赖外部闭源模型的候选记录 | [benchmarks/watchlist.md](benchmarks/watchlist.md) |

---

## 收录标准（先跑 Benchmark，宁缺毋滥）

1. **短而狠，能直用**：能用一两句硬约束解决的问题，绝不塞进一段空泛套话。
2. **必须过 Benchmark 门禁（2026-12-08 起强制执行）**：所有新候选提示词必须在标准化脱敏合成题上跑隔离 A/B 对照 + 硬指标探针 + 随机盲法裁判；只有净提升 `Δ >= +1.5` 分（10 分制）且无副作用才会正式收录进 `prompts/` 主库。
3. **淘汰与翻车也公开留档**：测出来无效、纯安慰剂或产生副作用的提示词不进主库，但全部脱敏归档到 [benchmarks/rejected.md](benchmarks/rejected.md) 与 [benchmarks/reports/](benchmarks/reports/)，不删历史。
4. **中文优先 & 零隐私泄漏**：全库提供可直接复制的自然中文版，提交前强制通过 `node benchmarks/scripts/sanitize_check.mjs` 公开脱敏门禁。
5. **每日巡检，有真干货才推送**：每日自动追踪 X 上新冒头的高信号提示词；没通过 Benchmark 的不打扰推送，但脱敏评测记录会透明归档进仓库。

> 评测规则与运行脚本详见 [benchmarks/README.md](benchmarks/README.md)。

---

## 最近更新

- **2026-12-08（架构升级）** — 正式上线 **Benchmark 准入门禁与脱敏淘汰档案**：新增合成脱敏题库、硬指标探针脚本、公开脱敏门禁脚本，并完成首批 3 组隔离 A/B 盲测（前端反 AI 味硬约束 `5.0→10.0 PASS` / 「禁止使用状语」短口语帖回测 `8.5→8.0 WATCHLIST` / 2024 角色扮演套话 `去 AI 味 -0.5 REJECTED`）。详见 [benchmarks/leaderboard.md](benchmarks/leaderboard.md)。
- **2026-12-08** — 新增 **4 条** 中文直用提示词（执行与只读验货分权 / 反 AI 味三级门禁 / AI 动作短片物理连续性锁 / 确定性随机种子与分档 Bot 试玩回归）与 **3 个** 已核实开源 Skill / 实战仓库（`Nutlope/hallmark`、`majidmanzarpour/threejs-game-skills`、`bakboem/ai-3d-character-pipeline`）。详见 [daily-log/2026-12-08.md](daily-log/2026-12-08.md)。
- **2026-12-07** — 新增 **4 条** 中文直用提示词（穴居人极简输出 / 用真代码画布提取视觉品味 / AI 混剪短片制片铁律 / 角色人设盲审自循环）与 **4 个** 已核实开源 Skill / 实战仓库（`JuliusBrussee/caveman`、`ibelick/skills`、`zahT3/china`、`Eas00000n/persona-loop`）。详见 [daily-log/2026-12-07.md](daily-log/2026-12-07.md)。
- **2026-12-06** — 新增 **3 条** 中文直用提示词（设计树追问拷打 / 代码拍短片五步法 / 程序化实时算光像素风）与 **3 个** 已核实开源 Skill 仓库（`mattpocock/skills`、`JamesDimachkie/make-the-film`、`xikhar/pixelcore`）。详见 [daily-log/2026-12-06.md](daily-log/2026-12-06.md)。
- **2026-12-05** — 初始化提示词库：收录 **19 条** 中文直用实战提示词（写代码 6 条 / 做视觉 6 条 / 做游戏 6 条 / 写作附赠 1 条）与 **6 个** 已核实高星开源 Skill 仓库。详见 [daily-log/2026-12-05.md](daily-log/2026-12-05.md)。
