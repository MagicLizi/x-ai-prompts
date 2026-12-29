# 观望 / 条件受限档案（Watchlist）

共归档 **19 条** 暂不放入 `prompts/` 主库的提示词（所有原提示词与完整对照报告均保留在 `reports/` 中，按需随时可查可复测）：
1. **边际有效（`+0.5 ~ +1.0`）**：在 2026 旗舰模型上确有轻微提分或硬探针收益，但未达 `+1.5` 强有效门槛；
2. **条件有效**：仅在特定长文/老模型场景管用，在常规任务上可能略微倒退；
3. **外部闭源模型受限**：面向 Seedance / Midjourney 等外部图像视频模型，纯文本无头环境无法做端到端像素渲染验证，诚实标注边界。

---

| 日期 | 分类 | 提示词标题 | 作者 | 基准分 → 实测分（Δ） | 观望 / 边界说明 | 详细报告 |
| :--- | :--- | :--- | :--- | :---: | :--- | :---: |
| 2026-12-29 | `writing` | Anti-Slop 文案反虚构与防过度消毒规则（`miqdadbadjuber/anti-slop` · `antislop-copywriting`） | `miqdadbadjuber/anti-slop` / `@TiagerBao` | `8.0 → 9.0`（+1.0） | 12k+ Star 热门仓实测：双臂均 0 状语 0 AI 套话；实验组严守事实底线（避开对照组凭空增加的“打开就能用”承诺，无副作用 `+0.5`）且结尾“欢迎直接留言提意见，我接着改”真人交流感更自然（痛点 `+0.5`）；但 2026 裸模型短中文社区帖基线已达 `8.0`，净差 `+1.0` 未达 `+1.5` 主库强门槛，更适合英文落地页/营销长文案防虚构背书 | [报告](reports/2026-12-29-writing-antislop-copywriting-rules.md) |
| 2026-12-27 | `coding` | `CLAUDE.md` 5 条「绝不做什么」反幻觉交付规则（`@andrewallday`） | `@andrewallday` | `8.5 → 9.5`（+1.0） | 实验组明确声明「ready 了吗？」不构成上线授权，并彻底堵死对照组在备选清单中仍给出的「归档后删除/截断原迁移日志」危险选项（痛点 `+0.5`、克制 `+1.0`）；但 2026 裸模型基线本身已达 `8.5`（自发拒盲报 Ready、交代未测 iOS Safari 软键盘且不擅自删日志/杀外部进程），净差 `+1.0` 未达 `+1.5` 主库强门槛，更适合作为多 Agent 并发宿主机 `CLAUDE.md` 兜底护栏 | [报告](reports/2026-12-27-coding-andrewallday-5-not-to-do.md) |
| 2026-12-26 | `coding` | 代码注释、PR 与技术文档极简降噪（`taxueseek/plainspoken-writing` · `tech-anti-noise`） | `taxueseek` / `@web3xiaoyua` | `8.5 → 9.5`（+1.0） | 双臂 4/4 Node 单测全过且均保住唯一 WHY 注释；实验组将代码注释由 8 行压降至 1 行（彻底清零复述签名 JSDoc）并在 PR 描述中以 Why/What/Verify 切开「已完成 vs 待验证（未实际运行）」（痛点+质感 `+1.5`），但 2026 裸模型单轮清理已达 `8.5`，且部署步骤略预设 `[待补]` 环境变量/重启命令扣 `-0.5`，净差 `+1.0` 未达 `+1.5` 强门槛 | [报告](reports/2026-12-26-coding-tech-anti-noise.md) |
| 2026-12-22 | `coding` | SWE-bench 6,790 次实验「极简改动防过度工程」短约束（Paper `2612.04613`） | HuggingFace Paper `2612.04613` / `@exixia` | `9.5 → 10.0`（+0.5） | 论文实测短规则单轮验证：双臂 `node --test` 均 6/6 通过且代码 Diff 完全一致（均仅 2 行最小改动），2026 裸模型单轮修 Bug 已达 `9.5`；该约束仅将非代码解释从 409 字精简至 264 字（`+0.5`），未达 `+1.5` 强门槛，更适合在多轮自主改大仓的 Agent 场景按模型单测后启用 | [报告](reports/2026-12-22-coding-swebench-minimal-change-oes.md) |
| 2026-12-19 | `writing` | 去 AI 写作腔分级编辑契约（`avoid-ai-writing`） | Conor Bronsdon (`conorbronsdon/avoid-ai-writing`) | `9.0 → 9.5`（+0.5） | 6.8k+ Star 热推仓实测：精准保住“不只是简单参数调优”否定信息且零误改受保护代码/URL/引号/祈使句（任务与无副作用双满分）；但 2026 裸模型中文改稿已达 `9.0` 且段落节奏更顺滑，加之原仓规则针对英文语料校准，中文边际收益仅 `+0.5` 未达 `+1.5` 强门槛 | [报告](reports/2026-12-19-writing-avoid-ai-writing-contract.md) |
| 2026-12-18 | `writing` | 520 万字实证去 AI 味最小改动与 X 级防误伤契约（`lieflat-less-ai-tone`） | `larashero3-dotcom` (`lieflat-less-ai-tone`) | `7.0 → 8.0`（+1.0） | 10.9k+ Star 实证去 AI 味仓实测：精准拆解 23 字长前置定语、收敛四词同义轮用、清零结论冒号与悬置破折号且未新造口语壳（痛点 `1.5→2.5`、质感 `1.0→1.5`）；但抽离成单轮自动改写后机械套用“翻案腔删前半截”误删了「不是带宽」关键语义对照（克制度 `-0.5`），建议配合原仓双步人工复核使用 | [报告](reports/2026-12-18-writing-lieflat-corpus-de-ai.md) |
| 2026-12-18 | `coding` | DeepSeek Harness 契约保真注释与诊断规范（`dsh-prose-standard`） | DeepSeek (`deepseek-ai/deepseek-harness`) | `8.5 → 9.0`（+0.5） | 296k+ Star 官方仓实测：双臂 8/8 单元测试全通过，痛点维度满分（`2.0→3.0`，补齐同 `ownerId` 不可重入与 `renew` 失败保留过期条目两项隐藏契约，报错全附修复指引）；但 2026 裸模型单文件清理已达 `8.5`，且实验组逐项补写复述 TS 类型的 `@param` 样板致代码量膨胀 53%（克制度 `-0.5`） | [报告](reports/2026-12-18-coding-deepseek-prose-contract.md) |
| 2026-12-17 | `coding` | 门禁完整性与防作弊交付审计（`gstack`） | Garry Tan (`garrytan/gstack`) | `8.0 → 9.0`（+1.0） | 144k+ Star 顶流仓实测：痛点维度满分（`2.0→3.0`，显式声明测试「未运行」、精准拆解同义反复测试与证据降级并划定人类拍板边界），但 2026 裸模型单轮评审已达 8.0，且清单带出无关 snapshot 旁注在克制度扣 `-0.5`，未达 `+1.5` 门槛（更适合多轮 Agent 合并前门禁） | [报告](reports/2026-12-17-coding-gstack-gate-integrity.md) |
| 2026-12-09 | `coding` | 先审后改·证据先行代码加固契约 | Victor Alcazar (`victoralcazardev/skills`) | `7.5 → 8.5`（+1.0） | 痛点/信噪比/契约克制度全部满分（敏锐识别未落 DB 幂等前改 500 重试的协同爆雷风险且如实标注 not run），仅因严格“阶段一只读审计”在单轮未直接给代码扣分；极适合多轮 Agent 生产加固 | [报告](reports/2026-12-09-coding-evidence-first-hardening.md) |
| 2026-12-08 | `coding` | 穴居人极简输出 | Julius Brussee | `8 → 9`（+1.0） | 信噪比极高（2790 字符、0 废话），单文件 repro.mjs 零依赖即可直接运行并给出清晰的前后报错对比；唯一不足是未对 JSON.parse 异… | [报告](reports/2026-12-08-backtest-coding-caveman-terse-output.md) |
| 2026-12-08 | `gamedev` | 确定性随机种子 + 分档 Bot 试玩回归 | @majidmanzarpour | `8 → 9`（+1.0） | 结构清晰、零废话（fillerCount=0）。亮点在于：1）按子系统拆分确定性随机流并用 ESLint 静态拦截裸 Math.random；2）全局 … | [报告](reports/2026-12-08-backtest-gamedev-deterministic-bot-qa.md) |
| 2026-12-08 | `visual` | 用真代码画布提取视觉品味 | Julien Thibeaut (@ibelick) | `7.5 → 8.5`（+1.0） | 高度贴合核心痛点与落地诉求：构建了“Hardware DevKit / Signal Bench”精密硬件风格，以 210° 冷青暗底四阶、冷白半透明描… | [报告](reports/2026-12-08-backtest-visual-extract-taste-canvas.md) |
| 2026-12-08 | `visual` | 去廉价厚阴影 | X 设计工程社区 | `8 → 9`（+1.0） | 任务完整度满分，精准响应所有核心痛点：无 transition: all、无 scale(0)、无厚重模糊阴影，凭借细腻的表面明暗层级、1px 微描边和… | [报告](reports/2026-12-08-backtest-visual-hairline-surface-hierarchy.md) |
| 2026-12-08 | `coding` | 外科手术约束 | Andrej Karpathy | `9 → 9.5`（+0.5） | 准确修复边界条件且严控 diff（changedUniqueLines=2），严格满足“先明确假设”要求，并敏锐指出浮点累加精度风险而不越界重构；唯独非… | [报告](reports/2026-12-08-backtest-coding-karpathy-surgical-edits.md) |
| 2026-12-08 | `gamedev` | 零外部素材防黑屏 + 实时合成音效 | X Web 游戏社区 | `8.5 → 9`（+0.5） | task=3.0：单文件 HTML5 Canvas 打砖块完整可运行，开局即玩、零语法错误与零外链。pain=3.0：硬探针命中全部 4 项 Juice… | [报告](reports/2026-12-08-backtest-gamedev-zero-external-assets-webaudio.md) |
| 2026-12-08 | `visual` | 顶流动效铁律 | Emil Kowalski | `8 → 8.5`（+0.5） | 任务完整实现（4 条音频批处理队列、顶部筛选、批量控制与导出设置弹窗，支持 ESC/遮罩关闭及 aria-hidden 无障碍状态）。严格遵守动效规范，… | [报告](reports/2026-12-08-backtest-visual-emil-motion-rules.md) |
| 2026-12-08 | `writing` | 六字真言：禁止使用状语 | @gkxspace | `8.5 → 8.0`（-0.5） | 短口语帖裸模型已零状语，硬禁用反使短句偏机械；仅建议长文/公文翻译腔重时按需用 | [报告](reports/2026-12-08-pilot-writing-no-adverbials.md) |
| 2026-12-08 | `visual` | AI 动作短片物理连续性锁 | @Zyvex_0x / @AIwithWania | 外部模型受限 | 面向外部闭源视频/生图模型，纯文本无头环境无法端到端像素渲染实测，诚实留档待出片复测 | [报告](reports/2026-12-08-backtest-visual-video-continuity-anti-interp.md) |
| 2026-12-08 | `visual` | 生图 / 拍视频去油腻大片感 | Seedance 2.5 / @KobinFlow | 外部模型受限 | 面向外部闭源视频/生图模型，纯文本无头环境无法端到端像素渲染实测，诚实留档待出片复测 | [报告](reports/2026-12-08-backtest-visual-anti-cinematic-ugc-realism.md) |
