# 高星开源 Agent Skills 仓库精选

下面都是已核实真实存在、社区验证度极高的开源 Skill / 规则仓（最近核实日期：`2026-12-06`），可直接按需安装到 Claude Code、Codex、Cursor、Antigravity 等工具中，与本库提示词搭配使用。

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

---

## 做视觉（反 AI 味 UI、设计工程动效与代码短片）

### 4. `pbakaus/impeccable`（12.2 万+ Star）
- **仓库地址**：https://github.com/pbakaus/impeccable
- **核心价值**：专治前端 AI 塑料味的设计语言 Skill 集，内置 `polish`、`bolder`、`distill`、`critique`、`audit` 等可组合命令，交付前先做设计审查。

### 5. `Leonxlnx/taste-skill`（12.5 万+ Star）
- **仓库地址**：https://github.com/Leonxlnx/taste-skill
- **核心价值**：给编程 Agent 注入审美约束：强制先定美术方向、配合参考图与真实浏览器渲染验收，封杀千篇一律的 AI 默认落地页。

### 6. `emilkowalski/skills`（6.2 万+ Star）
- **仓库地址**：https://github.com/emilkowalski/skills
- **核心价值**：设计工程师 Emil Kowalski 开源的 UI 与动效 Skill 合集（核心包含 `emil-design-eng`、`animate`、`animation-performance`、`apple-design` 等），把 300ms 动效时长、自定义缓动曲线和硬件合成性能规则写进 Agent 肌肉记忆。

### 7. `JamesDimachkie/make-the-film`（580+ Star，持续升温）
- **仓库地址**：https://github.com/JamesDimachkie/make-the-film
- **核心价值**：仅 57 行的极简短片与动态影像制作 Skill（不依赖外部视频生成模型和模板），引导编程 Agent 写自定义渲染器与同轴合成音轨，通过「因果两句话 → 风险最小验证 → 音画粗剪 → 5 处关键帧抽查 → 成片双重验收」完整产出短片。

---

## 做游戏（多引擎游戏开发与程序化像素）

### 8. `gamedev-skills/awesome-gamedev-agent-skills`（1.3 万+ Star）
- **仓库地址**：https://github.com/gamedev-skills/awesome-gamedev-agent-skills
- **核心价值**：汇总 79 个经真实引擎验证的游戏开发 Skills 与路由器，覆盖 Godot、Unity、Unreal、Roblox、Three.js、Phaser、Bevy 等主流引擎，包含打击感（Juice）、像素规范、关卡与性能检查等实用模块。

### 9. `xikhar/pixelcore`（410+ Star，48 小时新晋爆款）
- **仓库地址**：https://github.com/xikhar/pixelcore
- **核心价值**：`@xikhar` 开源的零依赖 WebGL2 像素艺术游戏与动画 Agent Skill，内置 2D 延迟光照引擎与无头截帧检查脚本；摒弃静态精灵图，用景深平面 + 剪影/法线/材质 + 实时光照算子 + 色板吸附生成“活着”的像素游戏与无缝循环动画。
