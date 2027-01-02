# 高星开源 Agent Skills 仓库精选

下面都是已核实真实存在、社区验证度极高的开源 Skill / 规则仓（最近核实日期：`2027-01-02`），可直接按需安装到 Claude Code、Codex、Cursor、Antigravity 等工具中，与本库提示词搭配使用。

---

## 写代码（工程约束与严谨工作流）

### 1. `multica-ai/andrej-karpathy-skills`（23.8 万+ Star）
- **仓库地址**：https://github.com/multica-ai/andrej-karpathy-skills
- **核心价值**：基于 Andrej Karpathy 对 LLM 编程常见失误的总结提炼成的单文件规则（思考先行、拒绝过度抽象、外科手术式改动、目标驱动验证），轻巧无废话。

### 2. `backnotprop/pstack`（6,000+ Star）& `michael-denyer/pstack-claude`（5,200+ Star）
- **仓库地址**：
  - https://github.com/backnotprop/pstack
  - https://github.com/michael-denyer/pstack-claude
- **核心价值**：源自 `@poteto`（土豆姐）的 `pstack` 严谨工程工作流社区移植版（支持 Claude Code / Codex / Antigravity / Pi 等），强调根因排错、可验证测试单元、多模型评审与结构化执行剧本。

### 3. `mattpocock/skills`（34 万+ Star）
- **仓库地址**：https://github.com/mattpocock/skills
- **核心价值**：Matt Pocock 持续维护的一线工程 Agent Skills 合集，代表作 `grilling`（设计树分层追问，把查事实和做决策彻底分开）、`tdd`、`domain-modeling`、`implement-spec`、`diagnosing-bugs` 等，极适合在动手写代码前把需求与边界聊透。

### 4. `JuliusBrussee/caveman`（12.5 万+ Star）
- **仓库地址**：https://github.com/JuliusBrussee/caveman
- **核心价值**：HN #1 / GitHub Trending #1 现象级编程 Agent 减冗余 Skill 与本地代理（获 Adobe Research 与 JetBrains 实测验证），保留全部技术载荷与代码精确度，砍掉寒暄和过程废话，显著降低 Token 消耗与上下文噪音。

### 5. `google/elephant-goldfish-model`（2.7 万+ Star，经本库 Benchmark PASS `+1.5` 验证）
- **仓库地址**：https://github.com/google/elephant-goldfish-model
- **核心价值**：Google 开源的「大象起草 + 金鱼失忆只读盲审」软件设计与技术方案审查插件（Apache-2.0，支持 Claude Code / Cursor / Antigravity / Windsurf），用零历史记忆的独立只读审查 Agent 强制先复述系统机制再三维压测技术方案，本库盲测净提 `+1.5`。

### 6. `DietrichGebert/ponytail`（21.8 万+ Star，经本库 Benchmark PASS `+1.5` 验证）
- **仓库地址**：https://github.com/DietrichGebert/ponytail
- **核心价值**：「懒惰资深工程师」模式 Agent Skill 套件（MIT，支持 Claude Code / Codex / Cursor 等 20 种工具），主打最小完整改动阶梯 + 非平凡逻辑必附轻量 assert 自检 + `// shortcut:` 债务台账（`/ponytail-debt`）与全仓审计（`/ponytail-audit`），本库盲测净提 `+1.5`。

### 7. `affaan-m/ECC`（32.9 万+ Star，经本库 Benchmark PASS `+2.5` 验证）
- **仓库地址**：https://github.com/affaan-m/ECC
- **核心价值**：原 `everything-claude-code` 升级版全栈 Agent 工程套件（覆盖规划、代码审查、安全审计、测试与钩子体系），其中 `skills/change-impact/SKILL.md` 强制改动前只读六维取证、上下文外未知依赖显式标 `unverified`、缺回滚四要素直接 `BLOCKER` 并附改码后对齐清单，本库盲测拿下满分 `+2.5`。

### 8. `mblode/agent-skills`（279+ Star，MIT，经本库 Benchmark PASS `+3.0` 验证）
- **仓库地址**：https://github.com/mblode/agent-skills
- **核心价值**：围绕「拒绝把 AI Slop 推上线」打造的工程与前端多技能仓（含 `test-audit`、`tidy`、`ui-design`、`typography-audit`、`ci-speedup` 等），其中 `test-audit` 将清理低价值测试、联动移除测试专用生产导出、绝不随手删 `skip`（先验真 Bug）与错位测试迁移写成硬门槛，本库盲测拿下满分 `+3.0`。

### 9. `huggingface/open-defense`（Hugging Face 团队开源，经本库 Benchmark PASS `+3.0` 验证）
- **仓库地址**：https://github.com/huggingface/open-defense
- **核心价值**：Hugging Face 联合创始人 Thomas Wolf（`@Thom_Wolf`）开源的个人开发机、账号、AI Agent 权限与仓库只读安全审计剧本（含 `prompt.md`、确定性脱敏解析器与主动渗透测试模式），其「第一阶段严格只读 + 零明文密钥回显 + 防间接提示词注入 + 空输出必标 `not checked`」硬纪律在本库盲测净提 `+3.0`。

---

## 做视觉（反 AI 味 UI、设计工程动效与代码短片）

### 10. `pbakaus/impeccable`（12.2 万+ Star）
- **仓库地址**：https://github.com/pbakaus/impeccable
- **核心价值**：专治前端 AI 塑料味的设计语言 Skill 集，内置 `polish`、`bolder`、`distill`、`critique`、`audit` 等可组合命令，交付前先做设计审查。

### 11. `Leonxlnx/taste-skill`（12.5 万+ Star）
- **仓库地址**：https://github.com/Leonxlnx/taste-skill
- **核心价值**：给编程 Agent 注入审美约束：强制先定美术方向、配合参考图与真实浏览器渲染验收，封杀千篇一律的 AI 默认落地页。

### 12. `Nutlope/hallmark`（6.8 万+ Star）
- **仓库地址**：https://github.com/Nutlope/hallmark
- **核心价值**：Together AI 出品、Hassan El Mghari 开源的反 AI 味网页设计 Skill（支持 Claude Code / Codex / Cursor / OpenCode），内置 50 套材质主题、`Floor / Reflex / Finish` 三级门禁、真实浏览器 `sloplint` 隐蔽机器味扫描与零上下文独立复审流程。

### 13. `emilkowalski/skills`（6.2 万+ Star）
- **仓库地址**：https://github.com/emilkowalski/skills
- **核心价值**：设计工程师 Emil Kowalski 开源的 UI 与动效 Skill 合集（核心包含 `emil-design-eng`、`animate`、`animation-performance`、`apple-design` 等），把 300ms 动效时长、自定义缓动曲线和硬件合成性能规则写进 Agent 肌肉记忆。

### 14. `ibelick/skills`（1,800+ Star）
- **仓库地址**：https://github.com/ibelick/skills
- **核心价值**：设计工程师 Julien Thibeaut（`@ibelick`）开源的界面工程 Skills 合集，核心亮点 `extract-taste` 可把任意网站、图片或视频直接实测提取为带精确数值规则的真代码品味画布（Taste Canvas），并附带未见新组件迁移验证与 1:1 视觉核对。

### 15. `JamesDimachkie/make-the-film`（660+ Star）
- **仓库地址**：https://github.com/JamesDimachkie/make-the-film
- **核心价值**：仅 57 行的极简短片与动态影像制作 Skill（不依赖外部视频生成模型和模板），引导编程 Agent 写自定义渲染器与同轴合成音轨，通过「因果两句话 → 风险最小验证 → 音画粗剪 → 5 处关键帧抽查 → 成片双重验收」完整产出短片。

### 16. `jakubkrehel/make-interfaces-feel-better`（4,500+ Star，经本库 Benchmark PASS 验证）
- **仓库地址**：https://github.com/jakubkrehel/make-interfaces-feel-better
- **核心价值**：设计工程师 Jakub Krehel 开源的界面微质感工程 Skill（支持快速与全量审查模式），将“手作感”沉淀为 19 条可验证细则：同心圆角公式、光学对齐、分层透明阴影与结构描边分离、可中断 CSS transition、`scale(0.96)` 按压反馈、伪元素外扩 `40–44px` 热区与统一线宽单 SVG 图标切态。

### 17. `felipebasurto/unslop-ui`（1,100+ Star，经本库 Benchmark PASS +4.5 验证）
- **仓库地址**：https://github.com/felipebasurto/unslop-ui
- **核心价值**：专注清理 Web 界面、数据看板与图表 AI 装饰腔的开源 Agent Skill（含 U1–U25 可引用编码细则），一键清除眉标、01/02/03 伪编号、机器人解说、呼吸脉冲点、彩色粗边条与图表多重冗余编码，坚持“能删就删、绝不编造界面未绑定的指标”。

### 18. `zahT3/china`（150+ Star，百万播放短片开源实战）
- **仓库地址**：https://github.com/zahT3/china
- **核心价值**：全网 97.7 万+ 播放量爆款宣传片《China》的完整 Claude Code 制片仓库（含代码、提示词、锁弧/卡顿测量脚本与《用 coding agent 做短片的十步》通用工作流），沉淀了 Agent 调度生成模型拍片的报价、测机制与防假感铁律。

### 19. `vercel-labs/agent-skills`（3.6 万+ Star，经本库双 PASS `+2.5 / +4.5` 验证）
- **仓库地址**：https://github.com/vercel-labs/agent-skills
- **核心价值**：Vercel 官方维护的 Agent Skills 集合，覆盖前端工程规范（`web-design-guidelines`，强约束语义可访问性、`:focus-visible`、合成器动效、`prefers-reduced-motion` 与防滚动穿透）、技术写作去 AI 腔铁律（`writing-guidelines`，精准封杀六类 AI 写作穿帮结构）以及 React 最佳实践与 View Transitions。

### 20. `Dammyjay93/interface-design`（6,100+ Star，经本库 Benchmark PASS `+3.5` 验证）
- **仓库地址**：https://github.com/Dammyjay93/interface-design
- **核心价值**：面向工具类仪表盘、工作台与数据界面的设计工程 Skill，核心通过「意图先行 → 产品领域词汇/色彩探索 → 领域命名 CSS Token → 唯一视觉焦点 + 60/30/10 克制配比 + 专属标志件」强力打破 AI 默认 SaaS 模板感。

### 21. `LottieFiles/motion-design-skill`（4,600+ Star，经本库 Benchmark PASS `+3.0` 验证）
- **仓库地址**：https://github.com/LottieFiles/motion-design-skill
- **核心价值**：LottieFiles 官方开源的通用 UI 动效工程 Skill（MIT），将迪士尼动画与材质物理沉淀为可落 CSS 变量的工程常数表：单一动效人格（招牌曲线 + 三档时长 + 统一入场）、非对称出入场时长（退场比入场短 30-50%、弹窗 0% 过冲）、双「三分之一」法则与 `<500ms` 交错预算，适配 CSS / Framer Motion / GSAP / Lottie。

### 22. `google-gemini/demolab`（8,000+ Star，经本库 Benchmark PASS `+5.0` 验证）
- **仓库地址**：https://github.com/google-gemini/demolab
- **核心价值**：Google Gemini 官方开源的 Demo Skills 与提示词仓库（Apache-2.0），代表作 `skills/gemini-frontend-design/SKILL.md` 用硬量化约束彻底封杀第一代深色紫蓝与第二代米白陶土模板、50/50 分栏、眉标/装饰徽章与 `<13px` 微字，锁定严格三级正文字号与单一强调色，本库盲测净提 `+5.0`。

### 23. `zarazhangrui/frontend-slides`（3.4 万+ Star，经本库 Benchmark PASS `+5.0` 验证）
- **仓库地址**：https://github.com/zarazhangrui/frontend-slides
- **核心价值**：零依赖单文件 HTML 网页演示文稿（Slides / Pitch Deck）制作 Skill，以「固定 `1920×1080` 等比缩放舞台 + 禁断点重排 + 禁 `display:none/block` 切页 + 演讲密度控制 + `prefers-reduced-motion`」彻底解决 AI 写网页 PPT 在多屏裁切叠页和 SaaS 模板腔痛点，本库盲测满分 `+5.0`。

### 24. `heydamir/unslop`（3.2 万+ Star，经本库 Benchmark PASS `+3.5` 验证）
- **仓库地址**：https://github.com/heydamir/unslop
- **核心价值**：Damir Sokolovsky（`@heydamir`）开源的反 AI 塑料味 UI 重绘 Skill（CC BY 4.0），以「安静外壳 + 单一焦点 + 5 行方向锁 + 九轮红线顺序」清零毛玻璃/重阴影/发光紫蓝模板，并罕见内置完整的中文/日文/韩文 CJK 排版专项覆写规则（`references/cjk.md`），本库盲测 `+3.5`。

### 25. `benjitaylor/skills`（`stageshow`，4,700+ Star，经本库 Benchmark PASS `+5.0` 验证）
- **仓库地址**：https://github.com/benjitaylor/skills
- **核心价值**：Benji Taylor 开源的产品主图与示意 UI Agent Skill（MIT），其中 `stageshow` 沉淀了产品主视觉五大翻车禁区（太满 / 线框糊弄 / 死板套框 / 扁平无重心 / 平庸套壳）与「安静灰阶占位 + 有意图出血裁切（crop & bleed）+ 跨边缘轻量卫星卡」构图法，本库盲测满分 `+5.0`。

### 26. `ibelick/ui-skills`（`baseline-ui`，1.2 万+ Star，经本库 Benchmark PASS `+4.5` 验证）
- **仓库地址**：https://github.com/ibelick/ui-skills
- **核心价值**：Julien Thibeaut（`@ibelick`）开源的设计工程师 UI Skills 注册表、CLI 与 MCP 服务（MIT，技能本体托管于 `ibelick/skills`），其中 `baseline-ui` 将合成层动效（`<= 200ms`、禁 `width`/大面积 `blur`）、`100dvh`、固定 `z-index` 标尺、单强调色、原生弹窗与空状态引导写成零歧义基线，本库盲测满分 `+4.5`。

### 27. `LeoStehlik/no-slop-ui`（300+ Star，经本库 Benchmark PASS `+4.0` 验证）
- **仓库地址**：https://github.com/LeoStehlik/no-slop-ui
- **核心价值**：Leo Stehlik 开源的业务后台、表格、表单与工具面板反 AI 塑料味设计与审查 Skill（MIT，含 `SKILL.md` 与 `references/banned-patterns.md` 黑名单），直击“装饰性 KPI 墙、毛玻璃、厚阴影、999px 胶囊、中点拼接、眉标与 `transition: all`”等内部工具高频塑料味，本库盲测净提 `+4.0`。

### 28. `prathameshagrawal/design-anti-slop`（125+ Star，经本库 Benchmark PASS `+1.5` 验证）
- **仓库地址**：https://github.com/prathameshagrawal/design-anti-slop
- **核心价值**：专治 AI 界面模板趋同的三模式（生成前 5 轴 Brief 约束 / 生成后三层深度审计 / 逐资产打磨）反塑料味 Skill，核心将塑料味按「概念层 C > 结构层 S > 视觉层 V」分层并内置「何时不算塑料味」防误杀条款，本库盲测净提 `+1.5`。

### 29. `agshinrajabov/no-slop-design`（149+ Star，经本库 Benchmark PASS `+3.0` 验证）
- **仓库地址**：https://github.com/agshinrajabov/no-slop-design
- **核心价值**：围绕「主动决策检验（这是选出来的还是默认长出来的）+ 60/30/10 同色相微调中性灰 + 首屏签名级实操交互（≤ 2 步可见结果）」打造的反 AI 塑料味 UI 设计工程 Skill（MIT，v1.24.0），同时封杀第一代紫蓝模板与第二代无理由米白陶土红套壳，本库盲测净提 `+3.0`。

### 30. `nextlevelbuilder/ui-ux-pro-max-skill`（175.8k+ Star，MIT，经本库 Benchmark PASS `+4.0` 验证）
- **仓库地址**：https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
- **核心价值**：社区超高星跨端 UI/UX 设计智能 Skill，内置 10 维优先级规则（无障碍对比度/焦点环/减弱动效 → 44px 触控 → 性能与合成层动效 → 语义变量与内联 SVG → 渐进披露）及 141 条离线可查 UX 避坑规则，提炼核心优先级约束在本库工具面板盲测净提 `+4.0`。


### 31. `flohoeller/affectui`（3,100+ Star，MIT，经本库 Benchmark PASS `+4.0` 验证）
- **仓库地址**：https://github.com/flohoeller/affectui
- **核心价值**：专为 AI Agent、工具流与 SaaS 产品打造的零依赖单文件 React 组件与 `skills/affectui` 克制规范（单区单动效、常规状态静音灰阶仅异常介入高亮、状态切换零跳动占位、决策留痕与禁用 `confirm()`/裸转圈），提炼规范在本库音频批处理队列面板盲测净提 `+4.0`。

### 32. `anthropics/skills`（`frontend-design`，21.4 万+ Star，经本库 Benchmark PASS `+5.0` 验证）
- **仓库地址**：https://github.com/anthropics/skills/tree/main/skills/frontend-design
- **核心价值**：Anthropic 官方维护的 Agent Skills 仓库，其中新版 `frontend-design` 精准校准 2026/2027 五大 AI 默认网页套路（暖米白+陶土橘、近黑+酸绿、报刊细线分栏、等宽白卡片+灰阴影与中点/全大写眉标壳），强迫写码前做两段自检并把表现力聚焦在单一核心锚点上，本库落地页盲测净提 `+5.0`。

### 33. `noemuch/skills`（`showcase-ui`，95★，MIT，X 原帖 1,534 赞 / 1,828 收藏，经本库 Benchmark PASS `+5.5` 验证）
- **仓库地址**：https://github.com/noemuch/skills/tree/main/skills/showcase-ui
- **核心价值**：面向设计工程师的 UI 发布短片自动化录制与声画规范 Skill（Playwright + Chromium + FFmpeg 离线音频合成），以「真实 DOM 采集、黑白灰舞台仅靠业务状态破色、正交定镜硬切 <1.25× 微漂、零 BGM 一瞬一音、先验 15 张静帧再渲 4K」十律彻底告别模板 SaaS 广告片，本库分镜与制片规格盲测净提 `+5.5`。

---

## 做游戏（多引擎游戏开发、3D 角色管线与程序化像素）

### 34. `gamedev-skills/awesome-gamedev-agent-skills`（1.3 万+ Star）
- **仓库地址**：https://github.com/gamedev-skills/awesome-gamedev-agent-skills
- **核心价值**：汇总 79 个经真实引擎验证的游戏开发 Skills 与路由器，覆盖 Godot、Unity、Unreal、Roblox、Three.js、Phaser、Bevy 等主流引擎，包含打击感（Juice）、像素规范、关卡与性能检查等实用模块。

### 35. `majidmanzarpour/threejs-game-skills`（3,400+ Star）
- **仓库地址**：https://github.com/majidmanzarpour/threejs-game-skills
- **核心价值**：面向 Codex、Claude Code、Antigravity 的 10 技能 Three.js 浏览器游戏开发套件（含 `threejs-game-director` 导演路由、AAA 视觉/VFX、音频与 QA 发布），自带确定性随机种子、测试钩子与 Playwright 自动化 Bot 试玩/视觉回归基线模板。

### 36. `xikhar/pixelcore`（820+ Star，持续升温）
- **仓库地址**：https://github.com/xikhar/pixelcore
- **核心价值**：`@xikhar` 开源的零依赖 WebGL2 像素艺术游戏与动画 Agent Skill，内置 2D 延迟光照引擎与无头截帧检查脚本；摒弃静态精灵图，用景深平面 + 剪影/法线/材质 + 实时光照算子 + 色板吸附生成“活着”的像素游戏与无缝循环动画。

### 37. `MengTo/Skills`（9,800+ Star，含 40+ 游戏开发与设计工程 Skills）
- **仓库地址**：https://github.com/MengTo/Skills
- **核心价值**：设计师兼开发者 `@MengTo` 持续维护的跨 Agent 技能库（适配 Claude Code / Codex / Cursor），其中 `agent-skills/game-development` 目录包含 40 余个细分游戏开发 Skill，覆盖动作战斗状态机（`design-action-combat`）、游戏音频反馈（`build-game-audio-feedback`）、镜头控制、钓鱼/耕种/烹饪循环与 Web 游戏发布验收（`ship-web-games`）。

### 38. `StarKnightt/world-taste`（270+ Star，经本库 Benchmark PASS +2.0 验证）
- **仓库地址**：https://github.com/StarKnightt/world-taste
- **核心价值**：Prasenjit Nayak（`@prasenx`）面向 Three.js / React Three Fiber / WebGPU 开源的 3D 世界美术导演与浏览器视觉检查 Skill，覆盖单一光向定调、反塑料清单（禁用高环境光洗平、水面岸深、干湿粗糙度、前景锚点与纯净首帧）以及 Playwright 截图比对循环。

### 39. `HKUDS/Game-Anything`（8,000+ Star，经本库 Benchmark PASS +2.5 验证）
- **仓库地址**：https://github.com/HKUDS/Game-Anything
- **核心价值**：HKUDS 开源的浏览器可玩游戏构建与 Playwright 评测 Agent Harness（含 30+ 细分开发 Skill），其中 `ga-game-design`（玩法防退化六票否决门）与 `ga-camera-feel`（稳态 HUD 抗震隔离、四阶段核心动词反馈、表现层顿帧不吞输入缓冲与减弱动效降级）经本库实测显著拉开可玩成品感。

### 40. `Donchitos/Claude-Code-Game-Studios`（4.3 万+ Star，经本库 Benchmark PASS `+3.5` 验证）
- **仓库地址**：https://github.com/Donchitos/Claude-Code-Game-Studios
- **核心价值**：将编程 Agent 组织为完整独立游戏工作室的 49 角色 + 75 技能仓库，涵盖单次浏览器可玩原型（`/prototype` 禁 Emoji/色块剪影、`{value,min,max,step}` 集中配置表与固定步长仿真）、平衡审计（`/balance-check` 缺数据时强制 `NOT ASSESSED` 防假通过）与美术/音效/QA 验收。

### 41. `openai/plugins`（`plugins/game-studio`，1.1 万+ Star，经本库 Benchmark PASS `+4.5` 验证）
- **仓库地址**：https://github.com/openai/plugins/tree/main/plugins/game-studio
- **核心价值**：OpenAI 官方开源的浏览器游戏开发插件套件（含 `web-game-foundations`、`game-ui-frontend`、`phaser-2d-game`、`three-webgl-game`、`game-playtest` 等 9 个专项 Skill），强约束模拟与渲染解耦、显式动作输入映射与弹窗门控、DOM 低干扰双簇 HUD 视场保护、可序列化纯 JSON 存档边界与自动化试玩验收。

### 42. `htdt/godogen`（7,700+ Star，经本库 Benchmark PASS `+3.5` 验证）
- **仓库地址**：https://github.com/htdt/godogen
- **核心价值**：覆盖 Godot 4、Bevy、Babylon.js、Three.js 与 DOM/HTML 的多引擎游戏开发与无头截帧录制 Skill 套件，其 `engine-guide` 精准沉淀各引擎「能编译但运行期静默失效」的工程暗坑（零 `innerHTML` 重绘、等宽禁 Emoji、墙钟防后台降频、手势解锁音频、Three.js `SRGBColorSpace` 与物理衰减等），本库盲测 `+3.5`。

### 43. `bakboem/ai-3d-character-pipeline`（X 179 赞 / 245 收藏）
- **仓库地址**：https://github.com/bakboem/ai-3d-character-pipeline
- **核心价值**：中文独立开发者 `@icebakbum` 从实机 WebGPU ARPG《千甲者》抽离开源的 Agent 通用 3D 角色管线（四视图出图 → Tripo Studio MCP → Blender 精修与 Meshopt 压制 → Mixamo 动作烘焙与 19 项修复工具），以「整身穿装建模 + 骨骼朝向 <0.5° 对齐」直出 ~1.1 MB 60fps 绑骨 GLB，彻底省掉传统分件换装刷权重穿模噩梦。

### 44. `scenario-labs/skills`（5,700+ Star，经本库 Benchmark PASS `+3.5` 验证）
- **仓库地址**：https://github.com/scenario-labs/skills
- **核心价值**：Scenario Labs（`@hervenivon`）开源的 MIT 许可多引擎与 3D/DCC 制作 Agent Skills 套件（覆盖 Godot、Unity、Unreal、Blender、Maya、ZBrush 等 180+ 生产技能），其 `scenario-godot-2d` 将 2D 跳跃物理手感沉淀为「瓦片跳高反解 + `+0.5*g*dt` 离散补偿 + 60Hz 整数 Tick 宽容窗口 + `moveToward` 零抖动减速 + 前瞻解耦相机」，本库盲测满分 `+3.5`。

### 45. `Moh4696/open-3d-skills`（840+ Star，经本库 Benchmark PASS `+4.0` 验证）
- **仓库地址**：https://github.com/Moh4696/open-3d-skills
- **核心价值**：开源的纯代码交互式 3D 场景、爆炸图与镜头录制 Agent Skills 套件（MIT），其 `threejs-scene` 将建筑模型级实时 3D 场景沉淀为「真实米制常量 + `InstancedMesh` 合批与 `LatheGeometry` 车削 + 程序化天空 `PMREMGenerator` 环境反射 + 低仰角阴影/物理 `decay: 2`/零强度灯关闭 + 38° 长焦弧线运镜与减弱动效降级」，本库盲测满分 `+4.0`。

### 46. `starwakelabs-sketch/game-model-detail`（46+ Star，经本库 Benchmark PASS `+3.5` 验证）
- **仓库地址**：https://github.com/starwakelabs-sketch/game-model-detail
- **核心价值**：`@0xTanlang` 开源的 3D 游戏场景与道具几何细化 Skill（含 14 条分部位实操提示词，兼容 Blender / UE / Three.js），专治“贴图糊盒子与塑料反光”，将房屋门窗进深、车辙三态干湿铺石、交错编织藤筐、分片木桶与同机位灰模前后对照拆成可落地工序，本库盲测满分 `+3.5`。

### 47. `marginsystems/threejs-game-rendering`（39+ Star，经本库 Benchmark PASS `+2.0` 验证）
- **仓库地址**：https://github.com/marginsystems/threejs-game-rendering
- **核心价值**：MIT 开源的 12 技能 Three.js 浏览器游戏开发套件（覆盖固定步长循环、Cycles 烘焙光照与方向探针、角色动作过渡、物理碰撞与调试），其 `threejs-game-loop` 将零 DOM 纯模拟解耦、累加器追赶封顶、车与相机同源插值与假时钟自检写进工程铁律，本库盲测净提 `+2.0`。

### 48. `ProfesseurHaipeng/godot-indie-game-skill`（MIT，经本库 Benchmark PASS `+4.0` 验证）
- **仓库地址**：https://github.com/ProfesseurHaipeng/godot-indie-game-skill
- **核心价值**：面向独立游戏端到端制作的 Agent Skill（`build-godot-games`）与脚手架工具，核心强约束「先立垂直切片契约 → 规则层与表现层硬解耦 → 占位视觉验证碰撞/镜头/闭环 → 无头与渲染帧验收」，提炼的纯逻辑解耦约束在本库 2D 像素跳跃盲测中拿下满分 `+4.0`。

### 49. `patch-gg/pixelfx`（14.4k+ Star，MIT，经本库 Benchmark PASS `+2.5` 验证）
- **仓库地址**：https://github.com/patch-gg/pixelfx
- **核心价值**：244 种纯代码像素风 VFX 特效库（火焰、爆炸、斩击、受击、拾取、状态与天气）及专属 Claude Code Skill（`skills/pixelfx/SKILL.md`），核心工艺包含颜色/发光双缓冲硬色阶、1-2 帧纯白爆发核心、`easeOutQuart/outExpo` 节奏、延迟次级粒子、零 `Math.random` 确定性随机与前摇/顿帧/震屏同常量绑定，提炼约束在本库 2D 像素跳跃盲测中 7/7 手感探针全满并净提 `+2.5`。


### 50. `DeadInternetStudios/wet-pixels`（2,100+ Star，MIT，经本库 Benchmark PASS `+3.5` 验证）
- **仓库地址**：https://github.com/DeadInternetStudios/wet-pixels
- **核心价值**：面向任意游戏引擎与 Godot 4.8 动态 3D 光照的像素艺术 Agent Skill 与工具链（`skills/pixel/SKILL.md`），核心强约束原生网格整数缩放、脚底接触基线锁死、贴地接触影、有限色板阶梯明暗与整格像素位移，提炼纪律在本库 2D 像素跳跃盲测拿下满分 `+3.5`。

---

## 去 AI 味写作与角色人设

### 51. `Eas00000n/persona-loop`（90+ Star）
- **仓库地址**：https://github.com/Eas00000n/persona-loop
- **核心价值**：源自 X 实战角色账号 `@dafeifish` 二十余轮调优的 Agent Skill，用真正上线的模型批量生成上百条回复，交由看不到人设的独立评审 Agent 盲审，定位并删改诱发客服味、油腻腔与乱编事实的设定句，并用封存新场景做泛化验收。

### 52. `zenstory-ai/oh-story-claudecode`（9,600+ Star，经本库 Benchmark PASS `+3.0` 验证）
- **仓库地址**：https://github.com/zenstory-ai/oh-story-claudecode
- **核心价值**：面向中文长短篇与网文连载的开源写作 Agent 技能包（适配 Claude Code / Codex），涵盖扫榜、拆文、大纲细纲、伏笔追踪与收尾去 AI 味；其核心 `story-deslop` 表达/用笔/局部因果三层去味法则（清辩证评述腔、砍三层同义复述、禁鸡汤尾与电报体）经本库中文冲突叙事实测净提 `+3.0`。

### 53. `blader/humanizer`（8.3 万+ Star，经本库 Benchmark PASS `+2.0` 验证）
- **仓库地址**：https://github.com/blader/humanizer
- **核心价值**：基于维基百科 *Signs of AI writing* 沉淀的 v5 去 AI 味写作 Skill（MIT），将「直接引语与事实口径最高优先级保护」「作者风格样本只借语气不借经历」与「26 类高频 AI 句式与装饰性加粗清单清扫」结合，本库带样本中文改写实测净提 `+2.0`。

### 54. `weijt606/anti-vibe-writing`（143+ Star，经本库 Benchmark PASS `+3.5` 验证）
- **仓库地址**：https://github.com/weijt606/anti-vibe-writing
- **核心价值**：中英双语分开建模的去 AI 味编辑 Skill（MIT，含专门的中文 AI 味清单与前后基准），精准拔除中文高频对比骨架（“不是 X 而是 Y / 不是……就是……”）、三连排比、营销口号与模板收尾，把推广通稿压回真人社区口吻，本库盲测净提 `+3.5`。
