# X (Twitter) 高能实战 AI 提示词库（经 Benchmark 盲测验证）

面向 **写代码 / 做视觉（UI・动效） / 做游戏 / 去 AI 味调教** 场景，持续追踪 X (Twitter) 上高热度 AI 提示词与开源 Skill。

> 核心原则：**不盲信 X 高赞标题党，全部先跑隔离 A/B 盲测 + 硬指标探针**。只有相对 2026 旗舰裸模型跑出 **净提升 Δ >= +1.5 分且无副作用** 的硬核提示词才会进入 `prompts/` 主库；测出来边际有效、天花板饱和或反作用翻车的，**全部脱敏留档**进 [观望档案](benchmarks/watchlist.md) 与 [打假/淘汰档案](benchmarks/rejected.md)。

<p align="center">
  <img src="benchmarks/assets/benchmark-leaderboard.png" alt="X AI Prompt Benchmark 自动盲测总榜" width="820" />
</p>

---

## 目录导航（主库仅收 PASS，全库 100% 已实测）

| 分类 | 内容重点 | 入口 |
| :--- | :--- | :--- |
| **写代码（14 条 PASS）** | 设计树追问拷打（+5.5）、PR 审查契约与强制弃权条款（+4.0）、高杠杆工程术语硬约束（+3.5）、Anthropic REVIEW.md 审查契约（+3.5）、AI 冗余测试审计与契约保留门槛 / test-audit（+3.0）、高风险跨模块变更影响面与回滚门禁 / ECC（+2.5）、仓库规则审计与盲法消融（+2.5）、编程 Agent 验证闭环与防作弊 E2E 契约（+2.5）、AI 生成代码去 Slop 审计与修复契约（+2.5）、993 条对话提炼的交付与交接 6 条契约（+2.5）、老仓库历史故障复盘→静态 CI 护栏 / @bcherny（+2.0）、PR 审查前回滚代价与未验盲区自述简报 / @addyosmani（+2.0）、Google 金鱼失忆技术方案盲审契约（+1.5）、懒惰资深工程师最小改动契约（+1.5） | [prompts/coding.md](prompts/coding.md) |
| **做视觉（24 条 PASS）** | 封杀默认紫蓝模板（+5.0）、Google Gemini 前端设计硬约束（+5.0）、固定 16:9 舞台 HTML 演示文稿铁律（+5.0）、产品主图 UI 五大翻车禁区与裁切框景法则（+5.0）、UI 文案与装饰硬删铁律（+4.5）、反 AI 塑料味 UI 硬基线 / baseline-ui（+4.5）、AI 产品与工具面板克制规范 / affectui（+4.0）、10 维优先级 UI/UX 硬约束 / ui-ux-pro-max（+4.0）、高扫描密度与渐进展开+Tooltip 去副标签 / @gwevans6（+4.0）、8 步 UI 塑料感深度清除审计 / @Sujay__Raj（+4.0）、业务后台反 AI 塑料味操作契约 / no-slop-ui（+4.0）、安静外壳 + 中文 CJK 反塑料味重绘（+3.5）、砍废话排版（+3.5）、产品域逆向意图工艺法（+3.5）、主动决策检验 + 签名级实操交互 / no-slop-design（+3.0）、反 AI 味三级门禁（+3.0）、LLM UI 坏味道防泄漏（+3.0）、LottieFiles 动效编排铁律（+3.0）、Vercel Web 界面工程铁律（+2.5）、6 大官方设计系统基准约束 / @RealMarvelX（+2.5）、减法与美术总监自审（+2.0）、界面微质感工程铁律（+2.0）、隐含审美决策追踪反 Slop / @trq212（+1.5）、三层反 AI 塑料味审计与防误杀契约 / design-anti-slop（+1.5） | [prompts/visual.md](prompts/visual.md) |
| **做游戏（21 条 PASS）** | OpenAI Game Studio 模拟渲染分层与视场保护（+4.5）、纯代码 Three.js 建筑级 3D 场景硬约束 / open-3d-skills（+4.0）、独立游戏垂直切片契约与规则/表现硬解耦 / build-godot-games（+4.0）、像素风 2D 精灵与动态光照锁格纪律 / wet-pixels（+3.5）、3D 场景与道具几何细化防塑料感 / game-model-detail（+3.5）、禁 Emoji 剪影与定步长原型铁律（+3.5）、Web/DOM 游戏静默失效排雷铁律（+3.5）、可量化 2D 物理手感与整数 Tick 宽容窗口契约（+3.5）、玩法闭环+单事件音画同步+干净重试 / @renproton（+2.5）、纯代码像素风 VFX 与同拍打击感工艺 / pixelfx（+2.5）、单文件游戏多视口防裁切（+2.5）、玩法防退化与四阶段反馈铁律（+2.5）、游戏原型内置实时参数调试台（+2.5）、3D 浏览器游戏高质感渲染与打磨约束 / @TokenGremlin（+2.0）、固定步长与视渲染解耦防抖动契约 / threejs-game-loop（+2.0）、街机级打击感 Juice（+2.0）、状态机动作战斗铁律（+2.0）、Three.js 3D 美术导演清单（+2.0）、先做核心玩具（+1.5）、像素整数锁格（+1.5）、GPT-Ada 五段式游戏构建与交付自检契约（+1.5） | [prompts/gamedev.md](prompts/gamedev.md) |
| **写作与人设（7 条 PASS）** | Vercel 技术文档去 AI 腔六大结构铁律（+4.5）、只读品味编辑与逐句违规定罪法（+4.0）、中文防 AI 味与「不是 X 而是 Y」骨架清除 / anti-vibe-writing（+3.5）、中文叙事三层去 AI 味法则（+3.0）、角色人设盲审自循环（+2.5）、Humanizer v5 声音保真与 AI 句式清理契约（+2.0）、初稿 → 18 条逐句自审只输出定稿 / @ai_suxiaole（+2.0） | [prompts/writing.md](prompts/writing.md) |
| **高星开源 Skill 仓** | 已核实可装的工程、设计、动效、游戏开发 Agent Skills 仓库 | [skills-and-repos.md](skills-and-repos.md) |
| **Benchmark 总榜（103 组实测）** | 全量隔离 A/B 盲测跑分总表（66 PASS / 20 WATCHLIST / 17 REJECTED） | [benchmarks/leaderboard.md](benchmarks/leaderboard.md) |
| **打假 / 淘汰档案（17 条）** | 实测无效、天花板饱和或过度工程倒退的 X 热门提示词公开归档（全脱敏） | [benchmarks/rejected.md](benchmarks/rejected.md) |
| **观望 / 受限档案（20 条）** | 边际有效（+0.5~+1.0）或强依赖外部闭源视频/生图模型的记录 | [benchmarks/watchlist.md](benchmarks/watchlist.md) |

---

## 收录标准（先跑 Benchmark，宁缺毋滥）

1. **短而狠，能直用**：能用一两句硬约束解决的问题，绝不塞进一段空泛套话。
2. **必须过 Benchmark 门禁**：所有新候选提示词必须在标准化脱敏合成题上跑隔离 A/B 对照 + 硬指标探针 + 随机盲法裁判；只有净提升 `Δ >= +1.5` 分（10 分制）且无副作用才会正式收录进 `prompts/` 主库。
3. **淘汰与翻车也公开留档**：测出来无效、纯安慰剂或产生副作用的提示词不进主库，但全部脱敏归档到 [benchmarks/rejected.md](benchmarks/rejected.md) 与 [benchmarks/reports/](benchmarks/reports/)，不删历史。
4. **中文优先 & 零隐私泄漏**：全库提供可直接复制的自然中文版，提交前强制通过 `node benchmarks/scripts/sanitize_check.mjs` 公开脱敏门禁。
5. **每日巡检，有真干货才推送**：每日自动追踪 X 上新冒头的高信号提示词；没通过 Benchmark 的不打扰推送，但脱敏评测记录会透明归档进仓库。

> 评测规则与运行脚本详见 [benchmarks/README.md](benchmarks/README.md)。

---

## 最近更新

- **2026-12-31（每日巡检 + Benchmark 实测）** — 实测 4 条近 72 小时高信号候选：**3 条 PASS 正式收录**（`AI 产品与工具面板克制规范 / flohoeller/affectui` **+4.0**、`像素风 2D 精灵与动态光照锁格纪律 / DeadInternetStudios/wet-pixels` 满分 **+3.5**、`3D 浏览器游戏高质感渲染与打磨约束 / @TokenGremlin` **+2.0**）、**1 条 WATCHLIST 观望**（`三步实证证伪闭环 / frankchu91/elemental-agent-skills` 实测 **+1.0**，量化门槛闭环强但裸模型基线已达 7.5）；新增 2 个经 PASS 验证的千星开源 Skill 仓 `flohoeller/affectui`（3.1k★）与 `DeadInternetStudios/wet-pixels`（2.1k★）。详见 [daily-log/2026-12-31.md](daily-log/2026-12-31.md)。
- **2026-12-30（每日巡检 + Benchmark 实测）** — 实测 4 条近 72 小时高信号候选：**4 条全线 PASS 正式收录**（`10 维优先级 UI/UX 硬约束 / nextlevelbuilder/ui-ux-pro-max-skill` **+4.0**、`AI 冗余测试审计与契约保留门槛 / mblode/agent-skills · test-audit` 满分 **+3.0**、`玩法闭环优先 + 单事件音画同步 + 干净重试约束 / @renproton` **+2.5**、`隐含审美决策追踪反 Slop 提示词 / @trq212` **+1.5**）；新增 2 个经 PASS 验证的开源 Skill 仓 `nextlevelbuilder/ui-ux-pro-max-skill`（175.8k★）与 `mblode/agent-skills`。详见 [daily-log/2026-12-30.md](daily-log/2026-12-30.md)。
- **2026-12-29（每日巡检 + Benchmark 实测）** — 实测 4 条近 72 小时高信号候选：**3 条 PASS 正式收录**（`高扫描密度 + 渐进展开 + Tooltip 去副标签 UI 约束 / @gwevans6` 满分 **+4.0**、`纯代码像素风 VFX 与同拍打击感工艺约束 / patch-gg/pixelfx` **+2.5**、`老仓库「历史故障复盘 → 静态 CI 护栏」迭代加固提示词 / @bcherny` **+2.0**）、**1 条 WATCHLIST 观望**（12k+ Star `miqdadbadjuber/anti-slop` · `antislop-copywriting` 中文短帖实测 **+1.0**，严守事实未脑补且口吻更自然，但 2026 裸模型基线已达 8.0）；新增 1 个经 PASS 验证的万星开源 Skill 仓 `patch-gg/pixelfx`。详见 [daily-log/2026-12-29.md](daily-log/2026-12-29.md)。
- **2026-12-28（每日巡检 + Benchmark 实测）** — 实测 4 条近 72 小时高信号候选：**4 条全线 PASS 正式收录**（`独立游戏「垂直切片契约 + 规则/表现硬解耦」开发约束 / ProfesseurHaipeng/godot-indie-game-skill` 满分 **+4.0**、`「主动决策检验 + 签名级实操交互」反 AI 塑料味 UI 规范 / agshinrajabov/no-slop-design` **+3.0**、`PR 审查前「回滚代价排序 + 未验盲区 + 隐含决策」自述简报 / @addyosmani` **+2.0**、`「初稿 → 18 条逐句自审 → 只输出定稿」中文去 AI 味提示词 / @ai_suxiaole` **+2.0**）；新增 2 个经 PASS 验证的开源 Skill 仓 `agshinrajabov/no-slop-design` 与 `ProfesseurHaipeng/godot-indie-game-skill`。详见 [daily-log/2026-12-28.md](daily-log/2026-12-28.md)。
- **2026-12-27（每日巡检 + Benchmark 实测）** — 实测 4 条近 72 小时高信号候选：**3 条 PASS 正式收录**（`高风险跨模块变更「证据化影响面与回滚门禁」契约 / affaan-m/ECC · change-impact` 满分 **+2.5**、`固定步长与视渲染解耦防抖动契约 / marginsystems/threejs-game-rendering · threejs-game-loop` **+2.0**、`三层反 AI 塑料味审计与防误杀契约 / prathameshagrawal/design-anti-slop` **+1.5**）、**1 条 WATCHLIST 观望**（`@andrewallday` `CLAUDE.md` 5 条「绝不做什么」反幻觉交付规则实测 **+1.0**，堵住提问误当上线授权与删历史日志缺口，但 2026 裸模型基线已达 8.5）；新增 3 个经 PASS 验证的开源 Skill 仓 `affaan-m/ECC`、`prathameshagrawal/design-anti-slop` 与 `marginsystems/threejs-game-rendering`。详见 [daily-log/2026-12-27.md](daily-log/2026-12-27.md)。
- **2026-12-26（每日巡检 + Benchmark 实测）** — 实测 5 条近 72 小时高信号候选：**4 条 PASS 正式收录**（`8 步 UI 塑料感深度清除审计 / @Sujay__Raj` **+4.0**、`3D 场景与道具几何细化防塑料感 / starwakelabs-sketch/game-model-detail` 满分 **+3.5**、`中文防 AI 味与「不是 X 而是 Y」骨架清除 / weijt606/anti-vibe-writing` **+3.5**、`6 大官方设计系统基准约束 / @RealMarvelX` **+2.5**）、**1 条 WATCHLIST 观望**（`taxueseek/plainspoken-writing` · `tech-anti-noise` 实测 **+1.0**，清零复述 JSDoc 且切分已改/待验，但裸模型基线已达 8.5）；新增 2 个经 PASS 验证的开源 Skill 仓 `starwakelabs-sketch/game-model-detail` 与 `weijt606/anti-vibe-writing`。详见 [daily-log/2026-12-26.md](daily-log/2026-12-26.md)。
- **2026-12-25（每日巡检 + Benchmark 实测）** — 实测 4 条近 72 小时高信号候选：**3 条 PASS 正式收录**（`纯代码 Three.js 建筑级 3D 场景硬约束 / Moh4696/open-3d-skills` **+4.0**、`业务后台与工具面板反 AI 塑料味操作契约 / LeoStehlik/no-slop-ui` **+4.0**、`993 条对话提炼的 Agent 交付与交接 6 条契约 / @chiraagaarya` **+2.5**）、**1 条 REJECTED 打假淘汰**（X 55 赞 `@stephdreals` 去 AI 味编辑器硬约束实测 **+0.0**，拆散三连排比有效但硬塞 3 处 `[待补充]` 与 293 字改动说明破坏直接发布体验）；新增 2 个经 PASS 验证的开源 Skill 仓 `LeoStehlik/no-slop-ui` 与 `Moh4696/open-3d-skills`。详见 [daily-log/2026-12-25.md](daily-log/2026-12-25.md)。
- **2026-12-24（每日巡检 + Benchmark 实测）** — 实测 4 条近 72 小时高信号候选：**4 条全线 PASS 正式收录**（`反 AI 塑料味 UI 硬基线 / ibelick/ui-skills · baseline-ui` **+4.5**、`Humanizer v5 声音保真与 AI 句式清理契约 / blader/humanizer` **+2.0**、`懒惰资深工程师最小改动契约 / DietrichGebert/ponytail` **+1.5**、`GPT-Ada 五段式游戏构建与交付自检契约 / @shamimai1` **+1.5**）；新增 3 个经 PASS 验证的高星开源 Skill 仓 `DietrichGebert/ponytail`、`ibelick/ui-skills` 与 `blader/humanizer`。详见 [daily-log/2026-12-24.md](daily-log/2026-12-24.md)。
- **2026-12-23（每日巡检 + Benchmark 实测）** — 实测 4 条近 72 小时高信号候选：**3 条 PASS 正式收录**（`产品主图 UI 五大翻车禁区与裁切框景法则 / stageshow` **+5.0**、`PR 审查契约与强制弃权条款 / @crlaze` **+4.0**、`中文叙事三层去 AI 味法则 / oh-story-claudecode` **+3.0**）、**1 条 REJECTED 打假淘汰**（X 473 赞 / 737 收藏 `@RealMarvelX`「扮演资深游戏团队」一站式宏口号实测 **-1.0**，诱发 4.1× 篇幅膨胀并硬塞标题遮罩与商店存档破坏极简原型）；新增 2 个经 PASS 验证的高星开源 Skill 仓 `benjitaylor/skills` 与 `zenstory-ai/oh-story-claudecode`。详见 [daily-log/2026-12-23.md](daily-log/2026-12-23.md)。
- **2026-12-22（每日巡检 + Benchmark 实测）** — 实测 4 条近 72 小时高信号候选：**3 条 PASS 正式收录**（`安静外壳 + 单一焦点 + 中文 CJK 反 AI 塑料味重绘契约 / heydamir/unslop` **+3.5**、`可量化 2D 物理手感与整数 Tick 宽容窗口契约 / scenario-labs/skills` **+3.5**、`金鱼失忆视角：只读技术方案盲审与落地就绪度审计契约 / google/elephant-goldfish-model` **+1.5**）、**1 条 WATCHLIST 观望**（SWE-bench 论文 `2612.04613` 极简改动防过度工程短约束单轮实测 **+0.5**）；新增 3 个经 PASS 验证的高星开源 Skill 仓 `heydamir/unslop`、`google/elephant-goldfish-model` 与 `scenario-labs/skills`。详见 [daily-log/2026-12-22.md](daily-log/2026-12-22.md)。
- **2026-12-20（每日巡检 + Benchmark 实测）** — 实测 4 条近 72 小时高信号候选：**4 条全线 PASS 正式收录**（`固定 16:9 舞台与零溢出 HTML 演示文稿工程铁律 / frontend-slides` **+5.0**、`只读品味编辑与逐句违规定罪法 / @Ali_Homsi` **+4.0**、`Web / DOM 游戏引擎静默失效排雷铁律 / godogen` **+3.5**、`AI 生成代码去 Slop 审计与修复契约 / audit-ai-code` **+2.5**）；新增 2 个经 PASS 验证的高星开源 Skill 仓 `zarazhangrui/frontend-slides` 与 `htdt/godogen`。详见 [daily-log/2026-12-20.md](daily-log/2026-12-20.md)。
- **2026-12-19（每日巡检 + Benchmark 实测）** — 实测 4 条近 72 小时高信号候选：**3 条 PASS 正式收录**（`Google Gemini 前端设计硬约束 / gemini-frontend-design` **+5.0**、`游戏原型内置实时参数调试台铁律 / Live Tuning Studio` **+2.5**、`编程 Agent 验证闭环与防作弊 E2E 建设契约 / Addy Osmani` **+2.5**）、**1 条 WATCHLIST 观望**（6.8k+ Star `conorbronsdon/avoid-ai-writing` 去 AI 写作腔编辑契约中文实测 **+0.5**）；新增 1 个经 PASS 验证的开源 Skill 仓 `google-gemini/demolab`。详见 [daily-log/2026-12-19.md](daily-log/2026-12-19.md)。
- **2026-12-18（每日巡检 + Benchmark 实测）** — 实测 4 条近 72 小时高信号候选：**2 条 PASS 正式收录**（`OpenAI Game Studio 模拟渲染分层与视场保护铁律 / game-studio` **+4.5**、`LottieFiles 动效编排与材质物理铁律 / motion-design-skill` **+3.0**）、**2 条 WATCHLIST 观望**（10.9k+ Star `lieflat-less-ai-tone` 520 万字去 AI 味规则单轮实测 **+1.0**、296k+ Star DeepSeek 官方 `dsh-prose-standard` 契约注释规范实测 **+0.5**）；新增 2 个经 PASS 验证的开源 Skill 仓 `openai/plugins`（`game-studio`）与 `LottieFiles/motion-design-skill`。详见 [daily-log/2026-12-18.md](daily-log/2026-12-18.md)。
- **2026-12-17（每日巡检 + Benchmark 实测）** — 全日两批共实测 7 条高信号候选：**6 条 PASS 正式收录**（`Vercel 技术文档去 AI 腔六大结构铁律` **+4.5**、`Anthropic REVIEW.md 风险分级与零 Lint 噪音审查契约` **+3.5**、`产品域逆向意图与反默认陷阱 UI 工艺法 / interface-design` **+3.5**、`禁 Emoji 剪影矩阵与定步长原型铁律 / Claude-Code-Game-Studios` **+3.5**、`Vercel 官方 Web 界面工程铁律` **+2.5**、`玩法防退化否决门 + 四阶段核心动词反馈铁律 / Game-Anything` **+2.5**）、**1 条 WATCHLIST 观望**（144k+ Star `garrytan/gstack` 门禁完整性与防作弊交付审计实测 **+1.0**）；新增 4 个经 PASS 验证的开源 Skill 仓 `vercel-labs/agent-skills`、`HKUDS/Game-Anything`、`Dammyjay93/interface-design` 与 `Donchitos/Claude-Code-Game-Studios`。详见 [daily-log/2026-12-17.md](daily-log/2026-12-17.md)。
- **2026-12-11（每日巡检 + Benchmark 实测）** — 实测 4 条近 72 小时高信号候选：**3 条 PASS 正式收录**（`UI 文案与装饰件去 AI 腔硬删铁律 / unslop-ui` **+4.5**、`高杠杆工程术语硬约束` **+3.5**、`Three.js 3D 世界美术导演清单 / world-taste` **+2.0**）、**1 条 REJECTED 打假淘汰**（24.7k+ Star 中文去 AI 味仓 `Humanizer-zh` 实测 **+0.0**，保真满分但过度保守残留机器通稿过渡腔）；新增 2 个经 PASS 验证的开源 Skill 仓 `felipebasurto/unslop-ui` 与 `StarKnightt/world-taste`。详见 [daily-log/2026-12-11.md](daily-log/2026-12-11.md)。
- **2026-12-10（每日巡检 + Benchmark 实测）** — 实测 4 条近 72 小时高信号候选：**2 条 PASS 正式收录**（`单文件游戏视听氛围与多视口防裁切` **+2.5**、`界面微质感 19 条工程铁律` **+2.0**）、**2 条 REJECTED 打假淘汰**（335k+ Star `obra/superpowers` TDD 铁律单轮实测 **-2.5**、19.5k+ Star `hardikpandya/stop-slop` 硬套中文短帖实测 **-1.5**）；新增高星界面工程仓 `jakubkrehel/make-interfaces-feel-better`。详见 [daily-log/2026-12-10.md](daily-log/2026-12-10.md)。
- **2026-12-09（每日巡检 + Benchmark 实测）** — 实测 4 条近 72 小时高信号候选：**2 条 PASS 正式收录**（`LLM UI 坏味道防泄漏与动机审计` **+3.0**、`状态机驱动的可读动作战斗铁律` **+2.0**）、**1 条 WATCHLIST 观望**（`先审后改·证据先行代码加固契约` **+1.0**）、**1 条 REJECTED 打假淘汰**（X 2,897 赞热帖 `土豆姐三步实证对齐法` **+0.0**，裸模型已根治，打包硬约束反致输出膨胀 2.36×）；新增高星游戏开发 Skill 仓 `MengTo/Skills`。详见 [daily-log/2026-12-09.md](daily-log/2026-12-09.md)。
- **2026-12-08（全量历史回测清库）** — 完成全库 **30 条历史提示词 + 1 条 2024 校准反例（共 31 组）** 100% 隔离 A/B 盲测回测：**10 条 PASS** 保留在主库并附实测分差，**10 条 WATCHLIST**（含 7 条边际有效、1 条条件有效、2 条外部视频生图模型受限），**11 条 REJECTED** 移入公开打假/淘汰档案（全部附单条脱敏报告）。详见 [daily-log/2026-12-08-backtest.md](daily-log/2026-12-08-backtest.md) 与 [benchmarks/leaderboard.md](benchmarks/leaderboard.md)。
- **2026-12-08（架构升级）** — 上线 Benchmark 准入门禁、合成脱敏题库、硬探针脚本与公开脱敏检查门禁。
- **2026-12-08** — 每日巡检捕获 4 条候选提示词与 3 个开源 Skill 仓，详见 [daily-log/2026-12-08.md](daily-log/2026-12-08.md)。
- **2026-12-07** — 每日巡检捕获 4 条候选提示词与 4 个开源 Skill 仓，详见 [daily-log/2026-12-07.md](daily-log/2026-12-07.md)。
- **2026-12-06** — 每日巡检捕获 3 条候选提示词与 3 个开源 Skill 仓，详见 [daily-log/2026-12-06.md](daily-log/2026-12-06.md)。
- **2026-12-05** — 初始化提示词库与 6 个高星开源 Skill 仓，详见 [daily-log/2026-12-05.md](daily-log/2026-12-05.md)。
