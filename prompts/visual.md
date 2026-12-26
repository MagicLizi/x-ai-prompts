# 做视觉（网页 UI・动效 · 经 Benchmark 实测验证）

仅保留经隔离 A/B 盲测与硬探针验证、能显著清除「AI 塑料味」（胶囊徽章、厚阴影、`transition: all`、假数据编造）的提示词。外部闭源视频/生图类提示词因无头环境无法像素级验片，已诚实归档至 [观望档案](../benchmarks/watchlist.md)。

---

## 1. 封杀默认紫蓝模板（先定美术方向再写代码）

**适用场景**：从零生成一个前端页面或产品官网，避免每次都长得像同一套 Tailwind 模板。

**直接复制（中文）**

```text
严禁使用以下 AI 默认套路：
- 居中大标题配两个胶囊按钮
- 紫蓝渐变背景或霓虹发光特效
- 三张并排、顶部带小图标的相同功能卡片
- 编造假数据或假客户评价

写任何代码之前，先用两句话定死一种鲜明的视觉方向、配色克制方案和字体气质，再按这个方向执行。
```

- **为什么管用**：负向黑名单直接切断模型最高概率的平庸分布，前置两句视觉宣言则给后续所有组件提供统一锚点。
- **出处与参考**：`impeccable`（https://github.com/pbakaus/impeccable）与 `taste-skill`（https://github.com/Leonxlnx/taste-skill）。
- **Benchmark 实测（2026-12-08 PASS）**：盲评 `5.0 → 10.0`（**Δ = +5.0**），`transition: all` `3→0`，厚阴影 `2→0`，零编造定价/数据。详见 [实测报告](../benchmarks/reports/2026-12-08-pilot-visual-anti-slop.md)。

---

## 2. 砍废话排版（瞬间去掉一半 AI 塑料味）

**适用场景**：做落地页、仪表盘、工具界面、移动端页面时，治好 AI 爱在每个标题下面硬塞两行解释小字的毛病。

**直接复制（中文）**

```text
去掉所有不必要的副标题、引导小字、装饰性徽章和解释说明。让排版、留白和视觉层级自己说话。
```

- **为什么管用**：AI 缺乏视觉自信时，习惯用大量解释文字去填满画面；强行砍掉冗余说明后，模型被迫用字号对比、留白和对齐来建立信息层级。
- **出处与参考**：`@luinlee`（8,000+ 赞高传播句，原句：*Avoid unnecessary secondary labels and descriptions. Let the layout do the explaining.*）。
- **Benchmark 实测（2026-12-08 PASS）**：盲评 `6 → 9.5`（**Δ = +3.5**），`transition: all` `6→0`，厚阴影 `1→0`，`slopFlags` `1→0`。详见 [实测报告](../benchmarks/reports/2026-12-08-backtest-visual-luinlee-no-secondary-labels.md)。

---

## 3. 反 AI 味三级门禁与隐蔽穿帮黑名单（专治新一代“精致模板腔”）

**适用场景**：让 Claude Code / Cursor / Codex 从零做产品官网、落地页或重设计旧页面时，模型已经学会避开紫蓝渐变，但依然会满屏堆“眉标小字、主标题局部变色、假邮箱订阅框、假数据卡片”等隐蔽机器味。

**直接复制（中文）**

```text
做这个页面前先执行三道质量门禁，不达标不许交付：
1. 动笔前只问我一次真实素材：有哪些真实截图、照片、数据、客户原话或授权 Logo 可用；没有就留清晰占位，严禁编造假指标、假客户评价、假 Logo 墙，更不许写“提交后只弹一句感谢却不发请求”的假表单；
2. 封杀隐蔽 AI 味套路：禁止在每个标题上方加眉标小字（eyebrow）；禁止拉大字距的全大写微标签；禁止在主标题里把单个词改成彩色或斜体；禁止用中点（·）拼元数据、往链接文字里硬粘箭头或放无意义的装饰状态圆点；禁止卡片套卡片、拿 Emoji 当图标、手绘假浏览器窗口，以及不分场景在页尾硬塞邮箱订阅框；
3. 工程与版面底线：所有颜色和字体必须统一声明在 `:root` 变量里，正文样式中严禁散落硬编码色值；1280×800 首屏内必须不滚动就完整看到主标题、一句话说明和主操作按钮；单屏文案控制在约 80 字以内；横向防溢出用 `overflow-x: clip`（禁用 `100vw`），宽屏只增两侧留白不拉宽内容区；
4. 零上下文终审：写完后在真实浏览器按桌面和手机视口渲染核查，再另起一个没看过编写过程的独立审查视角挑刺，只有零硬伤才交付；如因设计意图必须破例某条惯性禁令，须书面写明理由。
```

- **为什么管用**：相比笼统地喊“不要像 AI 做的”，这套分级门禁把 2026 年模型最容易偷渡进页面的隐蔽机器特征（眉标、单字高亮、假表单、首屏溢界）逐条钉成可机检的死线，再用“零上下文独立复审”消除模型对自身代码的惯性盲区。
- **出处与参考**：Together AI 出品、Hassan El Mghari（Nutlope）开源的反 AI 味设计 Skill `Nutlope/hallmark`（6.8 万+ Star，内置 `Floor / Reflex / Finish` 三级门禁与真实浏览器 `sloplint` 检查）— https://github.com/Nutlope/hallmark
- **Benchmark 实测（2026-12-08 PASS）**：盲评 `5.5 → 8.5`（**Δ = +3.0**），`transition: all` `6→0`，厚阴影 `1→0`，`slopFlags` `1→0`。详见 [实测报告](../benchmarks/reports/2026-12-08-backtest-visual-hallmark-tiered-gates.md)。

---

## 4. 减法聚焦 + 美术总监双端自审

**适用场景**：页面初稿已经写出来了，但看起来杂乱、缺乏重点、手机端容易错位。

**直接复制（中文）**

```text
按以下两步精修当前页面：
1. 减法：整张页面只围绕一个核心动作做减法，砍掉多余的边框、分割线、卡片套卡片和重复装饰；
2. 自审：改完后分别按电脑屏和手机屏实际截图查看，以挑剔的美术总监标准逐项挑刺（对齐、对比度、截断、留白节奏），自己改完确认过关再交给我。
```

- **为什么管用**：把“写界面”升级为“看图返工闭环”，视觉问题靠眼看比靠读 CSS 源码容易发现十倍。
- **出处与参考**：`impeccable` 的 `distill` + `polish` 工作流（https://github.com/pbakaus/impeccable）与 `taste-skill` 浏览器自查流程。
- **Benchmark 实测（2026-12-08 PASS）**：盲评 `7.5 → 9.5`（**Δ = +2.0**），`transition: all` `1→0`，厚阴影 `1→1`，`slopFlags` `1→0`。详见 [实测报告](../benchmarks/reports/2026-12-08-backtest-visual-distill-and-art-director-review.md)。

---

## 5. LLM UI 坏味道防泄漏与动机审计（专治上下文泄漏、伪遥测与“第二代文艺模板”）

**适用场景**：用 AI 做工具面板、后台列表、桌面端 Web App 或表单弹窗时，清除“把提示词里的技术栈写进界面文案”“到处放闪烁绿点 ACTIVE 徽章”“卡片套卡片”以及“避开紫蓝后又集体跌进米白衬线陶土红”等隐蔽 AI 坏味道。

**直接复制（中文）**

```text
做任何界面元素前，用“动机原则”逐条审计：如果一个装饰、动效、边框或标签不能帮助用户理解工具用途、当前状态或下一步操作，就立刻删掉。严格清除以下 7 类 LLM UI 坏味道：
1. 严禁上下文泄漏：绝不要把提示词里的技术实现或架构约束（如“纯前端本地运行”“单文件 HTML”“原生 JS 零依赖”）写进面向用户的标题、副标题或页脚说明里；文案必须站在最终使用者视角，直白交代动作与状态。
2. 严禁无动机徽章与伪遥测：不要给常态元素加闪烁绿点、“ACTIVE / LIVE / READY”徽章；状态徽章只留给异常或进行中变化（如错误、同步中）。
3. 严禁等宽装饰眉标与无用 Emoji：删掉标题上方类似 `01 // QUEUE` 的战术编号眉标，禁止把 Emoji 当按钮/标题图标用。
4. 严禁卡片套卡片（Card Inception）：优先用留白、分割线和字号层级组织信息，不要把所有内容都套在圆角带阴影的小卡片盒子里。
5. 严禁空洞营销腔与废话提示：去掉“释放效率”“智能工作流”或重复按钮字面含义的说明句，用朴素直白的动词短语。
6. 避开第一代紫蓝渐变模板，也别矫枉过正跌入第二代“米白底+衬线+陶土红+双斜杠”文艺模板——按工具本身的真实气质选克制的中性高对比色板与单一强调色。
7. 输出前按“动机、防泄漏、去徽章、去眉标、去套娃”逐项自查一遍再落笔。
```

- **为什么管用**：用电影导演“无动机运镜即噪音”的单一原则统领 7 类具体穿帮清单，连“上下文泄漏”与“第二代文艺腔过校正”一并封死，逼出高信噪比的真实专业工具布局。
- **出处与参考**：`birep` 在 Hacker News 获 1,135 pts 热议的 `LLM UI Smells` 清单（https://gist.github.com/birep/bb865b2799d3f86d55fde62d7911afbb ，HN：https://news.ycombinator.com/item?id=50783703 ）与 `@pgllmt` X 拆解（https://x.com/pgllmt/status/2130302873800167780 ）。
- **Benchmark 实测（2026-12-09 PASS）**：盲评 `6.5 → 9.5`（**Δ = +3.0**），`transition: all` `2→0`，厚阴影 `2→1`，`slopFlags` `1→0`，彻底消除卡片套娃与无效格式耦合。详见 [实测报告](../benchmarks/reports/2026-12-09-visual-llm-ui-smells-motivated-move.md)。

---

## 6. 界面微质感工程铁律（同心圆角 + 可中断动效 + 外扩热区）

**适用场景**：精修桌面端 Web App、交互组件、弹窗与工具栏时，把“看起来还行但摸起来总觉得哪里怪”的 AI 界面打磨出真实设计工程师的手作质感。

**直接复制（中文）**

```text
在完成或精修当前界面时，严格遵守以下界面微质感工程铁律（沿用项目现有样式体系，不引入第二套框架）：
1. 同心圆角：嵌套容器必须满足 外圆角 = 内圆角 + 内边距，禁止父子元素写死相同圆角。
2. 光学对齐与排版细节：根节点开启 -webkit-font-smoothing: antialiased；标题用 text-wrap: balance，正文用 text-wrap: pretty；所有动态数字（计数、时长、进度、文件大小）强制 font-variant-numeric: tabular-nums 防抖动；图标与文字并排时按光学视觉微调对齐。
3. 阴影分层、描边表结构：仅表达高度/浮层层次的卡片与按钮优先使用多层低透明 box-shadow，边框只保留给结构分割线与选中/聚焦态。
4. 可中断克制动效：所有交互态切换（悬浮、筛选、弹窗开关）只用 CSS transition，禁用 @keyframes；严禁 transition: all，必须显式列出属性（如 transform, opacity）；退场比入场更轻、用小位移 translateY 且进出均用 ease-out；按钮按压反馈精确到 active 时 scale(0.96)（绝不小于 0.95）；高频切换（如筛选、行悬浮）不做拖沓入场动画且必须配有静态颜色/文字反馈。
5. 图标与点击热区：可点击控件热区在桌面密集界面至少 40×40px（视觉元素较小时用伪元素外扩，热区互不重叠）；同一界面图标线宽统一并与字重匹配（常规字重用 1.5px），单 SVG 用 currentColor 切态，图标切换用 opacity + scale(0.25→1) + blur(4px→0) 过渡。
```

- **为什么管用**：把“高级感”拆成 5 组可精确量化的 CSS 数学公式（同心圆角公式、`scale(0.96)`、伪元素外扩 `40×40px`、退场时长轻于入场、显式属性过渡），直接消除普通前端生成中最高频的塑料感细节瑕疵。
- **出处与参考**：设计工程师 Jakub Krehel 开源的 `jakubkrehel/make-interfaces-feel-better`（4,569+ Star：https://github.com/jakubkrehel/make-interfaces-feel-better ）与 `@EXM7777`（X 556 赞 / 1,253 收藏推荐：https://x.com/EXM7777/status/2130694234227478676 ）。
- **Benchmark 实测（2026-12-10 PASS）**：盲评 `6.5 → 8.5`（**Δ = +2.0**），`transition: all` `2→0`，厚阴影 `1→0`，`slopFlags` `1→0` 全绿零违规；实测也提示在专注打磨样式时需提醒模型核对业务状态筛选枚举全集。详见 [实测报告](../benchmarks/reports/2026-12-10-visual-jakub-interface-craft-19.md)。

---

## 7. UI 文案与装饰件去 AI 腔硬删铁律（专治 Dashboard 脉冲点、彩色边条与多重数据编码）

**适用场景**：用 AI 做数据看板、监控后台、KPI 指标页或带 SVG/Canvas 图表的业务页面时，治好 AI 惯性堆叠“呼吸脉冲绿点、卡片彩色粗边条、彩色方块图标、机器人解说副标题、编造未给同比/SLO 指标、四张完全等权 KPI 卡片、图例+网格+数字四重叠加”的典型塑料味。

**直接复制（中文）**

```text
界面与数据看板必须遵守“能删就删、绝不灌水”的反 AI 装饰铁律：
1. 清零冗余文案（U1-U8）：删除标题上方的大写眉标（Eyebrow/胶囊标签）、非步骤清单的装饰性编号（01/02/03）、只复述标题的废话副标题、解说控件用途的“机器人解说”（如“点击下方查看详情”“此图表展示趋势”）、暴露设计意图的括号注脚（如“实时更新”“AI 驱动”）以及用“· / |”串成一串的多余状态条。
2. 清零虚假装饰（U9-U11, U24）：禁止无真实状态绑定的装饰性徽章（LIVE/NEW/PRO）、呼吸脉冲圆点（animate-pulse）、放在彩色方块里的装饰性图标/Emoji，以及卡片边缘的彩色粗竖条（border-l-4 / 彩色伪元素边条）——改用统一 1px 中性细描边或层级底色。
3. 图表与指标零重复编码（U12-U16）：图表标题不写“柱状图/折线图”等图表类型名；删除读图说明书；同一数值只表达一次（不要柱子+顶部数字+Y轴刻度+密集网格线四重叠加，KPI 卡片不堆砌重复占比和多余进度条）；能直接标在数据旁的就删掉图例盒；主核心指标必须视觉加权，禁止一排完全等权平铺的 KPI 卡片。
4. 克制链接与留白：按钮和链接不加装饰性 `→` 箭头；凡是无法对应到界面真实数据的夸大数字或宣传语一律不写。
```

- **为什么管用**：把“能删就删”和“每个数值只编码一次”两条视觉编辑纪律钉死在具体 DOM/SVG 穿帮点上，不仅清零脉冲点、彩色边条和编造的 SLO/P95 假数据，还把冗余 HTML/CSS 体量直接压掉一半以上。
- **出处与参考**：Felipe Basurto 开源的 `felipebasurto/unslop-ui`（1,148+ Star，GitHub 周涨 +6,517%：https://github.com/felipebasurto/unslop-ui ）与 `@RoundtableSpace` 推荐（https://x.com/RoundtableSpace/status/2131158266075906392 ）。
- **Benchmark 实测（2026-12-11 PASS）**：盲评 `5.5 → 10.0`（**Δ = +4.5**），`transition: all` `3→0`，厚阴影 `1→0`，`slopFlags` `1→0` 全绿，脉冲点/彩色边条/装饰图标框/编造指标全部清零，代码体量压缩 57% 并拿下满分。详见 [实测报告](../benchmarks/reports/2026-12-11-visual-unslop-ui-copy-chrome.md)。

---

## 8. Vercel 官方 Web 界面工程铁律（可访问性、焦点环、合成器动效与系统级交互细节）

**适用场景**：用 AI 写任何需要直接上线的工具面板、弹窗表单、列表卡片或深色 Web 应用时，专治“视觉乍看还行，但一用键盘、触控或深色系统滚动条就露馅（裸 `outline: none`、隐藏弹窗还能 Tab 进去、`transition: all`、用 `width` 动画进度条、缺 `prefers-reduced-motion`）”的工程通病。

**直接复制（中文）**

```text
构建或改造 Web 界面时，必须逐条遵守以下前端工程与交互细节硬规范：
1. 可访问性与语义：动作按钮必须用 `<button>`、跳转用 `<a>`（禁止 `<div onClick>`）；纯图标按钮必须带 `aria-label`；装饰图标标 `aria-hidden="true"`；异步状态提示（Toast/进度变化）加 `aria-live="polite"`；表单控件必须配可点击的 `<label>`。
2. 焦点与键盘：所有可交互元素必须有清晰可见的 `:focus-visible` 焦点环，严禁裸写 `outline: none` 却不提供替代焦点样式；弹窗/抽屉打开时支持键盘操作与 ESC 关闭。
3. 动效硬约束：仅动画合成器属性 `transform` 与 `opacity`，严禁使用 `transition: all`（必须显式列出属性）；动画可被用户中途打断；必须声明 `@media (prefers-reduced-motion: reduce)` 降级或关闭动效。
4. 排版与数据防溢出：加载/进行态使用规范省略号 `…` 而非三个点 `...`；数字列、进度百分比与文件大小强制使用 `font-variant-numeric: tabular-nums`；标题用 `text-wrap: balance`；Flex 子项允许截断时必须加 `min-w-0` 并妥善处理长文件名与空状态。
5. 触控、滚动与深色主题：按钮/控件加 `touch-action: manipulation`；弹窗/抽屉内加 `overscroll-behavior: contain` 防止穿透滚动；深色界面在 `<html>` 上显式声明 `color-scheme: dark`；表单输入禁止拦截粘贴，保留合理 `name`/`autocomplete`。
```

- **为什么管用**：把一线前端团队最常在 Code Review 里打回的 20 条硬工程细节（焦点环、弹窗 Tab 陷阱、合成器 `transform: scaleX()`、减弱动效双降级、深色滚动条与防滚动穿透）浓缩成 5 条可自动核验约束，一贴就能把“演示稿”拉到“可上线组件”水准（搭配去厚阴影规则食用更佳）。
- **出处与参考**：Vercel Labs 官方开源 `vercel-labs/agent-skills`（36,016+ Star，`skills/web-design-guidelines`：https://github.com/vercel-labs/agent-skills ）与 `@Dionisselamii` 推荐（190 赞 / 231 收藏：https://x.com/Dionisselamii/status/2131795878436384888 ）。
- **Benchmark 实测（2026-12-17 PASS）**：盲评 `6.5 → 9.0`（**Δ = +2.5**），清零 `transition: all`（`1→0`）、`slopFlags`（`1→0`）与表单裸 `outline: none`，进度条改为纯合成器 `transform: scaleX()`，并一次性补齐 `:focus-visible`、弹窗 `hidden` + Tab 焦点陷阱、`prefers-reduced-motion`（CSS + JS 双降级）、`color-scheme: dark`、`touch-action: manipulation`、`overscroll-behavior: contain`、`text-wrap: balance` 与规范省略号 `…`。详见 [实测报告](../benchmarks/reports/2026-12-17-visual-vercel-web-interface-guidelines.md)。

---

## 9. 产品域逆向意图与反默认陷阱 UI 工艺法（领域 Token + 唯一焦点 + 专属标志件）

**适用场景**：用 AI 设计并实现工具型产品界面（工作台、批处理队列、专业仪表盘、设置面板）时，彻底打破“浅灰底白卡片 + 蓝色按钮 + 四色胶囊 + `--gray-700/--surface-2`”万能 SaaS 模板感，逼出像 Linear / Vercel / 专业硬件机台一样有产品世界观的专属界面。

**直接复制（中文）**

```text
设计并实现工具型产品界面（仪表盘/工作台/数据面板）时，先打破 AI 默认模板再写代码：
1. 意图与领域先行（把思考内化到配色、布局与代码命名中，不要在页面或回复里写说明废话）：明确使用者此刻的真实动作与界面体感（禁止“干净现代”这类空词）；所有 CSS Token 必须用产品自身领域词汇命名（如 `--ink`、`--tape-track`、`--cue-amber`），严禁使用 `--gray-700`、`--surface-2` 这类通用模板变量名。
2. 唯一视觉焦点与三杠杆层级：每个视图只允许 1 个压倒性的视觉焦点，其余信息主动降级；用「字号比例（约 1.25 阶梯）+ 字重（600/500/400）+ 色彩透明度」三杠杆建立层级，禁止所有卡片同大小、同字重、同间距的“停车场式扁平布局”。
3. 60/30/10 克制配比与单强调色：约 60% 主中性底面、30% 次级结构层次、最多 10% 单一高意图强调色；优先用留白、字重对比和细微底色分层（Subtle Layering）构建结构，克制边框与厚阴影。
4. 非对称空间节奏与专属标志件：关联控件紧密成组、功能区之间拉开呼吸感；为该产品设计 1 个只属于该领域、换到别的产品就不成立的标志性核心组件（Signature Element），数字一律启用 `tabular-nums`，动效只做 `transform/opacity` 且拒绝 `transition: all`。
```

- **为什么管用**：强迫模型在落笔前用产品自身物理世界词汇命名 CSS Token 并设计 1 个不可替换的领域标志件（Signature Element），直接把代码生成从“通用模板记忆”拉进“特定工具工艺”轨道，同时用 60/30/10 与 1.25 字号阶梯封死平铺扁平感。
- **出处与参考**：开源设计工程仓 `Dammyjay93/interface-design`（6,144+ Star，MIT：https://github.com/Dammyjay93/interface-design ）与 `@aitoolboxnews` X 推荐（https://x.com/aitoolboxnews/status/2133259099232223491 ）。
- **Benchmark 实测（2026-12-17 PASS）**：盲评 `6.0 → 9.5`（**Δ = +3.5**），`transition: all`（`1→0`）、厚阴影（`1→0`）与 `slopFlags`（`1→0`）全绿，17 个 CSS Token 全部领域命名（`--rack-chassis` / `--deck-bay` / `--cue-amber`），打造出内置 64 柱音频波形包络与实时磁头指针的唯一视觉焦点监视总台，与对照组通用浅灰蓝白列表拉开明显代差。详见 [实测报告](../benchmarks/reports/2026-12-17-visual-interface-design-domain-craft.md)。

---

## 10. LottieFiles 动效编排与材质物理铁律（单一动效人格 + 非对称出入场 + 双 1/3 法则）

**适用场景**：用 AI 实现含筛选切换、进度反馈、开关控件与弹窗抽屉的交互界面时，专治“动效曲线东拼西凑、弹窗只进不退、滥用 `transition: all` / `width` 重排与持续 `pulse` 呼吸闪烁、缺少 `prefers-reduced-motion` 降级”的廉价动效感。

**直接复制（中文）**

```text
设计并实现界面动效与微交互时，严格遵守 LottieFiles 动效编排铁律：
1. 选定单一动效人格并统一全站：项目只锁定一种人格（工具/仪表盘默认「克制商务」：主时长 200-400ms、缓动 `cubic-bezier(0.2, 0, 0, 1)`、0-3% 极低过冲），抽离为 3 个固定常量：招牌缓动曲线（覆盖 80% 动效）、三档时长色板（快/标准/慢）、统一入场方式。
2. 按方向与体量选曲线和时长：入场必须减速（`ease-out` 系，快进轻落），退场必须加速（`ease-in` 系，且比入场短 30-50%），屏内状态切换用 `ease-in-out`；按体量分级：微提示/悬浮 <100ms、按钮按压 <150ms、卡片/面板 200-350ms、弹窗/遮罩 300-400ms 且严禁过冲（0% overshoot）。
3. 克制属性与三层质感：单元素优先只动画 1-2 个合成属性（`transform` / `opacity`），严禁 `transition: all`；用「主动作 + 次级微反馈（如按压缩放/图标轻移/细阴影收敛）」代替笨重整体位移，不滥用持续闪烁环境动效。
4. 编排双「三分之一」法则与交错预算：同屏 3 个以上元素时，同一时刻活跃运动的不超过 1/3，单次位移不超过视口 1/3；列表微级联交错延迟 20-40ms、总交错预算严格 <200ms（卡片面板 <400ms，全局上限 <500ms），并支持 `prefers-reduced-motion` 降级。
```

- **为什么管用**：把动效质感从主观形容词变成可落 CSS 变量的工程常数表（单一招牌缓动、退场比入场短 30-50%、体量分级与 0% 弹窗过冲、`<200ms` 微级联上限），逼出纯 GPU 合成属性、非对称出入场与完整 `prefers-reduced-motion` 降级。
- **出处与参考**：LottieFiles 官方开源 `LottieFiles/motion-design-skill`（4,684+ Star，MIT：https://github.com/LottieFiles/motion-design-skill ）与 `@renproton` X 高赞推荐（244 赞 / 285 收藏：https://x.com/renproton/status/2133650350259536348 ）。
- **Benchmark 实测（2026-12-18 PASS）**：盲评 `6.5 → 9.5`（**Δ = +3.0**），真实 CSS `transition: all` 清零（`1→0`）、重阴影清零（`2→0`），补齐弹窗非对称进退（`320ms/180ms`，0% 过冲）、列表微级联（`90ms < 200ms`）、`transform: scaleX()` 进度条、`:focus-visible` 与 CSS+JS 双端 `prefers-reduced-motion` 降级。详见 [实测报告](../benchmarks/reports/2026-12-18-visual-lottie-motion-choreography.md)。

---

## 11. Google Gemini 前端设计硬约束（反 50/50 模板 + 严格三级正文 + 零装饰噪音）

**适用场景**：从零做产品落地页、独立工具首页或重设计网页时，专治模型惯性套用「米白+陶土棕 / 深石板+霓虹紫」「左文右图 50/50 + 底部 KPI 指标条」「发光圆点眉标 + 双胶囊按钮 + 假定价数字卡片 + `10px–12px` 微字」等新一代 AI 模板腔。

**直接复制（中文）**

```text
请严格按以下 Google Gemini 前端设计硬约束构建页面：
1. 定制视觉方向与配色：从产品真实材质与使用场景推导配色，严禁默认使用「米白+陶土棕」或「深石板+霓虹紫渐变」模板；定义清晰的 `:root` 语义变量（背景、次级表面、主文字、次文字 WCAG AA ≥4.5:1、仅 1 个克制强调色）。
2. 首屏构图纪律：单行紧凑顶栏且品牌字标明显强于导航链接，首屏背景无缝贴合顶边 `y=0`；摒弃「左半边 H1+长段落+双按钮+底部 3~4 栏指标条，右半边媒体框」的 50/50 模板，改用通栏/居中纪念碑式大标题（`clamp(3.2rem, 7vw, 7rem)`）或宽幅交互演示台主导首屏；首屏辅助说明最多 1~2 行（≤35 中文字）+ 仅 1 个主 CTA，绝不在首屏底部拼接 3~4 项 KPI 指标条或分割线栏。
3. 严格排版层级：全站最多 2 套字体，数字一律用 `font-variant-numeric: tabular-nums`（不额外引入第 3 套等宽字体）；正文区严格锁定最多 3 级字号（首屏主 `<h1>` 与顶栏品牌字标除外），所有正文段落与列表使用同一正文字号（不做超大 `.lead` 段落也不把列表缩成小注脚），首屏内绝不出现 `< 13px` 微小文字。
4. 零装饰性 UI 噪音：每个区块直接以 `<h1>`/`<h2>` 开篇，严禁眉标/kicker（如全大写小字或 `分类 · 状态` 标签）、严禁任何形状（圆角或方框）的非交互装饰徽章/胶囊、严禁 `01/02` 装饰编号或假 `LIVE`/`SCROLL` 提示；每个内容区最多 1 个主按钮（模式/筛选切换改用分段控件而非按钮墙），禁止卡片套卡片。
5. 文案与动效卫生：标题直接说用户收益而非堆砌冰冷参数，禁用 `<br><em>` 强拆斜体标题，禁用长破折号（——）；所有交互过渡显式声明属性（如 `transform`/`opacity`，`140ms–240ms` ease-out，严禁 `transition: all`），并遵守 `@media (prefers-reduced-motion: reduce)`。
```

- **为什么管用**：同时封死第一代深色紫蓝模板与第二代米白陶土文艺模板，把字体数、正文字号级数、最小字号、眉标/徽章禁令与单 CTA 纪律全部量化为硬死线，不仅清零 `transition: all` / 重阴影 / 假商业定价，还逼出高信噪比的真实交互演示台。
- **出处与参考**：Google Gemini 官方开源 `google-gemini/demolab`（8,060+ Star，Apache-2.0，`skills/gemini-frontend-design/SKILL.md`：https://github.com/google-gemini/demolab/blob/main/skills/gemini-frontend-design/SKILL.md ）。
- **Benchmark 实测（2026-12-19 PASS）**：盲评 `4.5 → 9.5`（**Δ = +5.0**），`transition: all`（`2→0`）、重阴影（`2→0`）、`slopFlags`（`1→0`）与 `< 13px` 微字（`13→0`）全部清零，代码体量反降 29%，交付广播氧化铝浅底单强调色排版与支持本地音频解码的 Canvas 波形工作台。详见 [实测报告](../benchmarks/reports/2026-12-19-visual-gemini-frontend-design.md)。


---

## 12. 固定 16:9 舞台与零溢出 HTML 演示文稿工程铁律（`frontend-slides`：等比缩放 + 禁 `display:none` 切页）

**适用场景**：让编程 Agent 用单文件 HTML 制作产品宣讲 PPT、技术分享 Deck、路演汇报或离线交互演示文稿。专治 AI 写网页 PPT 时套用响应式落地页断点（导致手机竖屏折成单列微缩蚂蚁字）、用 `display: none/block` 切页被 `.slide-content { display: flex }` 覆写叠页，以及满屏蓝紫渐变 SaaS 卡片模板腔。

**直接复制（中文）**

```text
用单文件 HTML 制作网页演示文稿（Slides / Pitch Deck）时，严格遵守以下工程与设计铁律：
1. 零依赖单文件 HTML：所有 CSS 与 JS 内联在一个 HTML 文件中，不引入任何构建工具或第三方运行时依赖。
2. 固定 1920×1080（16:9）不可妥协舞台：
   - 外层视口容器占满整个浏览器窗口（100vw × 100dvh，overflow: hidden），内部放一个固定尺寸 width: 1920px; height: 1080px 的演示舞台；
   - 舞台按 Math.min(window.innerWidth / 1920, window.innerHeight / 1080) 整体等比缩放并居中展示，允许上下/左右留白（letterbox/pillarbox），绝不使用响应式媒体查询断点在手机或窄屏重排幻灯片内部布局；
   - 舞台内全部元素使用面向 1920×1080 的固定像素尺寸，严禁页面滚动、内容溢出或面板重叠。
3. 禁用 display: none / block 切页陷阱：
   - 幻灯片显隐必须仅通过 .active 搭配 visibility、opacity 和 pointer-events 控制（防止后续布局类如 .slide-content { display: flex } 覆写导致所有页叠在一起同时显示）。
4. 密度克制与反 AI 模板美学：
   - 按演讲主讲型密度控制：每页只讲 1 个核心观点、大字号强视觉层级、充足留白、最多 1–3 条核心要点；内容宁可精炼或拆页也不缩字硬塞；
   - 彻底避开白底/暗底紫蓝渐变套模板和平庸居中卡片堆砌，用 CSS 变量定义鲜明克制的主色、底色与锐利强调色，主视觉入场使用有节奏的错峰动画（animation-delay），不使用 transition: all 和重模糊阴影。
5. CSS 健壮性与无障碍：
   - 支持 prefers-reduced-motion: reduce 降级动画；
   - 绝不对 CSS 数学函数直接取负号（禁止 -clamp() / -min() / -max()，必须用 calc(-1 * ...)）；clamp() 仅用于舞台外的悬浮控制条。
```

- **为什么管用**：演示文稿不是流动网页，把「1920×1080 固定舞台 + 整体等比缩放 + 舞台外独立触控条 + `visibility` 切页」锁成不可妥协不变量，立刻根治手机/投影仪切分辨率时的版式崩坏与叠页 Bug，同时把版面从密集 SaaS 卡片拉回到真正的大字号演讲质感。
- **出处与参考**：Zara Zhang 开源 `zarazhangrui/frontend-slides`（34,786+ Star：https://github.com/zarazhangrui/frontend-slides ），经 X 热推 `@0xCodez`（https://x.com/0xCodez/status/2134393810767732790 ）。
- **Benchmark 实测（2026-12-20 PASS）**：盲评 `5.0 → 10.0`（**Δ = +5.0**），零重排断点、零紫蓝渐变、重阴影 `1→0`、`tabular-nums` 与 `prefers-reduced-motion` 全绿，交付广电监视器硬朗工业风 4 页演示文稿（含舞台点击与 1–4 跳页），追平视觉分类最高净提升。详见 [实测报告](../benchmarks/reports/2026-12-20-visual-frontend-slides-stage-contract.md)。


---

## 13. 安静外壳 + 单一焦点 + 中文 CJK 反 AI 塑料味重绘契约（`heydamir/unslop`：5 行方向锁 + 4px 网格 + CJK 排版覆盖）

**适用场景**：用 AI 做中文官网、独立工具落地页、工作台或改造已有“AI 塑料感”界面。专治常见反 AI 味提示词照搬拉丁排版习惯导致中文页面发虚（只写 Inter 回退系统字体、中文标题字重不够、斜体拉歪笔画、行高挤成一团），以及毛玻璃顶栏、英文全大写眉标、重阴影与到处抢戏的伪装饰。

**直接复制（中文）**

```text
请按「安静外壳 + 单一焦点 + 中文 CJK 反 AI 塑料味重绘契约」完成页面（不输出多余解释，直接交付完整单文件 HTML）：
1. 动手前先在 HTML 顶部注释锁定 5 行方向：产品一句话、气质（2～3 个具体词，禁用 clean/modern/sleek/minimal/premium 等空洞模板词）、材质世界、1～2 个焦点时刻、1 个产品专属签名细节。
2. 安静外壳 + 单一亮眼焦点：导航、按钮、容器与文字严格使用带微弱色调倾向的中性色阶与 1 个强调色，零发光阴影、零紫蓝渐变、零玻璃拟态彩边、零模糊色块背景；把全部色彩与精致度集中到页面上 1 个代表产品真实世界的核心视觉焦点（如真实感音频波形/静音切除预览画布）。
3. 严格按 4px 间距网格排布，清除一切任意像素值；禁止 Emoji/✨ 图标、全大写宽字距英文装饰标签、感叹号/问候式废话标题与虚假背书数字；标题落在留白安静区，主/次动作各不超过 1 个且不堆叠附属元素。
4. 中文 CJK 专项排版规则（优先级高于拉丁排版习惯）：
   - 根节点必须声明 `lang="zh-Hans"`；字体栈必须显式指定包含多字重的中文字体（如 Noto Sans SC / PingFang SC / Source Han Sans SC），绝不能只写 Inter/Geist 让中文回退系统默认字体；
   - 中文笔画稠密，主标题字重用 600～700（全站严控 400 / 500 / 700 三档字重），全站禁用斜体（`italic`）；
   - 正文行高 1.5～1.7、字距 0，大标题字距不超过 -0.02em；正文加 `line-break: strict`，短标题加 `text-wrap: balance`；
   - 严格使用规范全角中文标点，不中英混排；完整句保留句号，标签/按钮/标题不加句号；不为每条标题上方硬挂无意义的小号加粗眉标。
5. 数字统一使用 `tabular-nums`，禁止 `transition: all` 与 `scale(0)` 动效。
```

- **为什么管用**：它把“高级感”拆成一条极容易执行的结构原则——外壳彻底静音（去毛玻璃、重阴影、英文眉标与彩边），只留 1 个真实产品交互焦点吃满质感；再叠加上手即生效的中文 CJK 排版覆写规则（`lang="zh-Hans"`、中文字体栈、`line-break: strict`、`text-wrap: balance`、禁斜体），精准补齐多数英文设计 Skill 在中文页面上的短板。
- **出处与参考**：Damir Sokolovsky（`@heydamir`）开源 `heydamir/unslop`（32,669+ Star，CC BY 4.0，`skills/unslop/{SKILL.md,references/signs.md,references/cjk.md}`：https://github.com/heydamir/unslop ），经 X 热推 `@itsharmanjot`（https://x.com/itsharmanjot/status/2134178453067030828 ）。
- **Benchmark 实测（2026-12-22 PASS）**：盲评 `6.0 → 9.5`（**Δ = +3.5**），彻底清零毛玻璃顶栏、重阴影（`1→0`）、英文全大写装饰眉标与特殊符号（`1→0`），完整落地 `lang="zh-Hans"`、`line-break: strict`、`text-wrap: balance` 与 `tabular-nums`，并交付支持 3 档预设与剪前/剪后联动重绘的 SVG 全轨波形 + 局部毫秒级刀口放大画布。详见 [实测报告](../benchmarks/reports/2026-12-22-visual-heydamir-unslop-cjk.md)。


---

## 14. 产品主图 UI 五大翻车禁区与裁切框景法则（`benjitaylor/skills` · `stageshow`）

**适用场景**：为独立工具或 SaaS 产品做落地页首屏主视觉、产品示意界面（Faux Product UI）与交互演示卡片。专治 AI 一写产品页就惯性滑回“胶囊眉标 + 双按钮 + 把整个窗口四周留均等边距塞进居中圆角卡片 + 下方硬拼三栏卡片/对比表/FAQ 墙”的模板感。

**直接复制（中文）**

```text
页面中的产品界面主视觉与整页设计，严格遵守以下「真实产品主图与框景减法」规则：
1. 先定单一焦点与视觉层级：界面必须一眼像真实可用产品，把全部注意力集中在唯一核心动作上；次要区域用安静灰层级和简洁占位线条交代上下文，只对当前核心故事写真实文字，绝不把每一行都塞满假文字和假数字。
2. 彻底避开五大翻车模式：
   - 忌太满（Too much）：拒绝信息堆砌、无意义统计卡片、虚假用户背书与满屏浮动徽章；
   - 忌线框糊弄（Wireframe）：不要用粗糙灰块敷衍，保留产品可辨识的真实控件与结构；
   - 忌死板套框（Boxed）：不要把整个产品窗口四周留均等边距塞进居中卡片，用有意图的裁切与出血框景（crop & bleed）把视线直接落到核心功能区，必要时仅配 1 个跨边缘的轻量卫星细节卡；
   - 忌扁平无重心（Flat）：拒绝所有元素同权重、到处套相同边框卡片，用表面明暗、字重对比与留白拉开主次；
   - 忌平庸套壳（Bland）：禁用紫蓝渐变背景和通用 SaaS 居中双按钮模板，配色克制（安静底色 + 细腻 1px 描边 + 最多 1 个刻意强调色）。
3. 动效克制有因果：若有交互或演示动画，每个动作必须有清晰因果（仅动画 transform/opacity，拒绝 transition: all），在“更花哨的剧情”和“更稳重清晰的画面”之间永远选后者。
4. 交付前按苛刻设计师标准自查细节：检查数字 tabular-nums 对齐、无孤立换行单位、无文案贴边、桌面与移动端分别做适配重构而非硬挤缩放。
```

- **为什么管用**：它直接指出了产品落地页主图最常见的五类构图败笔（太满、线框糊弄、死板套框、扁平无重心、平庸套壳），用“局部出血裁切（crop & bleed）+ 次要区安静灰阶占位线 + 唯一跨边缘卫星细节卡”把画面焦点钉死在产品真实核心动作上。
- **出处与参考**：Benji Taylor 开源 `benjitaylor/skills`（4,786+ Star，MIT，`stageshow/SKILL.md`：https://github.com/benjitaylor/skills ），经 X 推荐 `@Dionisselamii`（https://x.com/Dionisselamii/status/2135286381358227582 ）。
- **Benchmark 实测（2026-12-23 PASS）**：盲评 `5.0 → 10.0`（**Δ = +5.0**），`transition: all`（`3→0`）与 `slopFlags`（`1→0`）清零，全数字启用 `tabular-nums` 与 `&nbsp;` 防折行，以非对称首屏 + 向右出血裁切工作台 + 左下角唯一深色跨边缘卫星卡彻底甩开对照组的 SaaS 卡片/对比表/FAQ 堆砌，追平视觉分类最高净提升。详见 [实测报告](../benchmarks/reports/2026-12-23-visual-stageshow-faux-ui-craft.md)。


---

## 15. 反 AI 塑料味 UI 硬基线（`ibelick/ui-skills` · `baseline-ui`：合成层动效 + 单强调色 + 原生交互）

**适用场景**：用 AI 快速搭工具面板、后台列表、交互表单与设置弹窗时，一次性堵死最高频的 UI 工程硬伤：`transition: all`、进度条动画 `width` 触发布局重排、滥用 `backdrop-filter` 与 `50px` 厚阴影、多色状态标签乱飞、空状态只有死文本、自定义 div 弹窗与缺失 `prefers-reduced-motion`。

**直接复制（中文）**

```text
实现前端界面时严格遵守以下反 AI 塑料味 UI 硬基线：
1. 视觉克制：未经明确要求严禁使用渐变、紫蓝/多色渐变或发光（glow）作为主交互提示；每个视图最多使用 1 种强调色；空状态必须给出 1 个明确下一步动作；使用固定层级 `z-index` 标尺，拒绝随意的大数字层级。
2. 排版与数据：标题使用 `text-wrap: balance`，正文段落使用 `text-wrap: pretty`；所有数字、时长、进度与文件大小强制使用 `font-variant-numeric: tabular-nums` 等宽对齐；长文本在紧凑区做好截断；未经要求不要乱改字距（letter-spacing）。
3. 动效与性能硬约束：仅允许动画合成层属性（`transform`、`opacity`），严禁动画布局属性（width/height/top/left/margin/padding）或大面积 `blur()`/`backdrop-filter`；交互反馈动效时长绝不超过 `200ms`，入场用 `ease-out` 且不编造奇怪自定义曲线；必须尊重 `prefers-reduced-motion`；禁止在非激活态常驻 `will-change`。
4. 交互与可访问性：全屏高度用 `100dvh` 不用 `100vh`；所有纯图标按钮必须带 `aria-label`；错误提示紧贴触发操作显示；禁止阻止输入框粘贴；高危/破坏性操作用明确的二次确认弹窗，不自行重写原生键盘与焦点机制。
```

- **为什么管用**：把“干净专业的前端基线”全部写成无歧义的 CSS/HTML 硬规范（仅 `transform/opacity`、`<= 200ms`、`100dvh`、固定 `z-index` 标尺、单强调色、空状态必给下一步动作、原生 `<dialog>` + 高危二次确认与内联报错），直接将裸模型常见演示页拉升至可上线工程水准。
- **出处与参考**：Julien Thibeaut（`@ibelick`，`ibelick/ui-skills` 12,639+ Star，MIT：https://github.com/ibelick/ui-skills ，规则原文 `ibelick/skills/skills/baseline-ui/SKILL.md`：https://github.com/ibelick/skills/blob/main/skills/baseline-ui/SKILL.md ），经 X 热推 `@Dionisselamii`（371 赞 / 601 收藏：https://x.com/Dionisselamii/status/2135499108081074284 ）。
- **Benchmark 实测（2026-12-24 PASS）**：盲评 `5.5 → 10.0`（**Δ = +4.5**），`transition: all`（`2→0`）与 `slopFlags`（`1→0`）清零，进度条用合成层 `transform: scaleX(...)` 取代重排 `width 0.25s`，全面补齐 `100dvh`、`prefers-reduced-motion`、`text-wrap: balance/pretty`、原生 `<dialog>` + 高危二次确认、内联 `role="alert"` 报错与空状态恢复动作，清零 `backdrop-filter` 与 `50px` 重阴影，拿下满分。详见 [实测报告](../benchmarks/reports/2026-12-24-visual-ibelick-baseline-ui.md)。


---

## 16. 业务后台与工具面板反 AI 塑料味操作契约（`LeoStehlik/no-slop-ui`：禁装饰 KPI/毛玻璃/胶囊/中点拼接）

**适用场景**：构建或重构数据看板、批处理队列、审批表、内部运营后台等高频操作界面时，专治 AI 爱堆的“装饰性 KPI 卡片墙 + 毛玻璃弹窗 + 50px 厚阴影 + 全圆角胶囊 + 中点 `·` 拼接文案 + 卡片里塞静态硬编码副标题”。

**直接复制（中文）**

```text
你正在构建一个面向真实操作者的业务工具面板。严格遵守以下反 AI 塑料味硬约束（No-Slop UI 契约）：
1. 内容与核心动作优先：禁止在内部面板顶部塞 Hero 横幅或默认堆一排装饰性 KPI 统计卡；用清晰标题直指当前任务，删除所有装饰性副标题、重复总数、小号全大写眉标（如 <small>SECTION LABEL</small>）与空洞口号；绝不把设计说明或提示词碎片泄漏进界面文案。
2. 信息排版克制：相关字段用留白、对齐或简短标签分组，数字使用等宽对齐（font-variant-numeric: tabular-nums）；新文案禁止滥用中点（·）和破折号（—）拼接，禁止用 ::before 伪元素画花哨发光状态点。
3. 表面与组件禁令：禁用毛玻璃浮层（backdrop-filter）、渐变背景/渐变按钮/渐变边框、满屏全圆角胶囊按钮、20px 以上超大圆角、彩色发光（glow）与厚重阴影；卡片/面板圆角上限 8～12px、按钮 6～10px、用细 1px 边框与表面明暗分层，阴影不超过 `0 2px 8px rgba(0,0,0,0.08)`；单套无衬线字体不混排衬线；表单标签固定在输入框上方且使用清晰 `outline` 焦点环；顶部筛选标签用下划线或边框指示，不做滑动胶囊或位移动画。
4. 动效克制与真实交互：动效仅限 100～200ms ease 的 opacity/color 过渡，严禁 `transition: all`、严禁弹跳/弹簧、严禁悬停放大卡片、严禁弹窗从 `scale(0)` 弹出或花哨滑入（居中淡入即可）；弹窗设置修改与筛选切换必须真实可操作并如实反馈状态，同时补齐筛选空态提示与移动端响应式断点。
```

- **为什么管用**：它不是泛泛聊“极简审美”，而是针对操作型业务后台列出了一份精确到像素与 CSS 属性的黑名单（圆角上限 6～12px、阴影上限 `0 2px 8px`、禁用毛玻璃/999px 胶囊/中点拼接/眉标、强制 `tabular-nums` 与下划线筛选标签、要求真实交互反馈与空态/响应式），直接把 AI 默认的深色卡片堆砌改造成高扫描效率的真实工具面板。
- **出处与参考**：Leo Stehlik（`LeoStehlik/no-slop-ui` 302+ Star，MIT，v0.8.3：https://github.com/LeoStehlik/no-slop-ui ），经 X 三条高互动帖集中推荐：`@BenjaminUIX`（2,936 赞 / 5,043 收藏：https://x.com/BenjaminUIX/status/2135653447517016221 ）、`@stopslopai`（1,100 赞 / 1,892 收藏：https://x.com/stopslopai/status/2135757251591684431 ）与 `@Dionisselamii`（565 赞 / 932 收藏：https://x.com/Dionisselamii/status/2135781933888008267 ）。
- **Benchmark 实测（2026-12-25 PASS）**：盲评 `5.5 → 9.5`（**Δ = +4.0**），`transition: all`（`1→0`）、重阴影（`2→0`）、`backdrop-filter`（有→无）、`999px` 胶囊（`3→0`）与中点 `·`（`6→0`）全面清零，升级为 6 列 CSS Grid 表格 + 全量 `tabular-nums` + 2px `:focus-visible` 焦点环 + 720px 响应式断点 + 完整队列操作与焦点还原闭环。详见 [实测报告](../benchmarks/reports/2026-12-25-visual-no-slop-ui-operational.md)。

---

## 17. 8 步 UI 塑料感深度清除审计（`@Sujay__Raj`：砍废字 + 清嵌套卡与全员徽章 + 唯一主按钮 + 5 秒自检）

**适用场景**：功能已经跑通但“一眼 AI 生成”的 Web 应用、管理面板或工具台，做从零生成约束或二次深度去塑料感返工。专治 AI 喜欢在面板里卡片套卡片、给普通默认状态套满 999px 彩色胶囊与圆点、堆副标题/装饰图标与 `transition: all` 的通病。

**直接复制（中文）**

```text
请严格按以下「UI 塑料感清除规范」设计与编写该界面（每个可见元素必须证明自己存在的必要）：
1. 砍掉多余文字：删除所有不影响完成任务的副标题、装饰性眉标（eyebrow）、解释段落、全大写装饰字、零填充编号（01/02）与“X，而非 Y”式营销文案；每项信息在页面只出现一次；按钮用具体动作词（如“应用导出设置”而非“提交”）；不用圆点/竖线拼凑无关信息，改用布局与间距表达关系。
2. 清除视觉噪音：禁止卡片套卡片与多层嵌套边框；用最少边框表达结构；绝不用彩色左边框做装饰；徽章（Badge）仅用于需要用户注意的异常/警告/待处理状态，普通默认状态或元数据不用彩色胶囊徽章；移除多余渐变、发光、厚重阴影、闪烁圆点和闪光（Sparkle）图标，图标仅在提升识别或触发动作时保留。
3. 布局与层级：每屏确立 1 个主视觉焦点，主任务在 14 寸笔记本首屏无需滚动即可见；按亲密性原则组织间距，把操作控件紧邻受影响内容；同级控件等高对齐；禁止选中态或悬停态通过改变字重导致布局抖动（Layout Shift）。
4. 排版与间距：收紧字号与字重层级，统一圆角与间距刻度；表格/列表中的数字（时长、百分比、大小）统一使用等宽数字对齐（tabular-nums）；消除人为制造的大块空白。
5. 交互克制：整屏尽量只留 1 个实心主按钮，明确区分主/次/危险操作；严禁弹窗套弹窗；移除拖慢交互的多余动画（禁 `transition: all`，仅做克制的状态反馈，时长 ≤ 200ms）；确保筛选、弹窗打开关闭、设置状态变更均可真实运行并给出清晰反馈。
6. 交付前做 5 秒自检：用户能否 5 秒看懂页面并立刻定位下一步操作？还有无任何可删减的装饰元素？如有则再次做减法。
```

- **为什么管用**：它不是泛泛喊“做得更高级”（那样 AI 只会再糊一层渐变），而是把“徽章只留给异常/待处理”“禁卡片套卡片”“禁选中改字重抖动”“每屏唯一主按钮”和“5 秒可读自检”写成逐条可判定的减法规则，逼出真实桌面向工具面板的克制质感。
- **出处与参考**：Sujay Raj（`@Sujay__Raj`，X 原帖 1,115 赞 / 3,221 收藏：https://x.com/Sujay__Raj/status/2136447337807429837 ）。
- **Benchmark 实测（2026-12-26 PASS）**：盲评 `5.5 → 9.5`（**Δ = +4.0**），`transition: all`（`1→0`）与 `slopFlags`（`1→0`）清零，彻底移除外层卡片嵌套、全员 999px 彩色胶囊与 48px 厚弹窗阴影，升级为单层固定列宽表格 + `tabular-nums` + 仅异常/等待态低饱和徽章 + 失败重试与焦点归还闭环。详见 [实测报告](../benchmarks/reports/2026-12-26-visual-sujay-ui-slop-removal.md)。

---

## 18. 6 大官方设计系统基准约束（`@RealMarvelX`：锚定 Apple HIG 主参考 + 单一空间刻度 + 系统级无障碍）

**适用场景**：从零搭建产品官网、工具首页或跨端界面规范时，用成熟工业级设计标准替代模糊形容词（“做高级点”），防止 AI 混用杂乱间距、编造静态假控件或漏掉键盘焦点与无障碍规范。

**直接复制（中文）**

```text
参考六大官方设计系统（Apple Human Interface Guidelines、Google Material Design 3、Microsoft Fluent 2、IBM Carbon Design System、Atlassian Design System、Ant Design）并提炼专业 UI 设计的最佳实践：
1. 以 Apple HIG 作为可用性与无障碍的核心主参考，对比其余系统的间距、栅格、排版与响应式布局规则；
2. 为当前项目确立一套唯一且一致的设计规范（如严格 4px/8px 空间刻度与统一圆角、排印阶梯），严禁混用互相冲突的间距刻度；
3. 将选定规则统一应用到页面的每个区块和组件中（含触控热区、键盘焦点环、色彩对比度与系统减弱动效偏好），并在完成前复查整页的视觉与布局一致性。
```

- **为什么管用**：明确指定一个主设计系统（Apple HIG）并强制「单一非冲突空间刻度 + 全页一致性复查」后，模型不再胡乱拼凑 SaaS 模板与静态假滑块，而是主动落地严格的 4px/8px Token、真实可点按的分段控制器、等宽时间码与完整无障碍交互。
- **出处与参考**：`@RealMarvelX`（X 原帖 1,503 赞 / 3,419 收藏：https://x.com/RealMarvelX/status/2135717058427900143 ）。
- **Benchmark 实测（2026-12-26 PASS）**：盲评 `6.0 → 8.5`（**Δ = +2.5**），`tabular-nums` 从无到有，重阴影 `1→0`，用真实分段切换与 3 档预设交互取代对照组无交互 `.fake-slider` 假滑块与 SaaS 跑分/FAQ 堆砌，并补齐 `:focus-visible` / `skip-link` / `prefers-reduced-motion` / 44px+ 触控热区。详见 [实测报告](../benchmarks/reports/2026-12-26-visual-realmarvelx-6-design-systems.md)。
