# 仓库维护规范（AGENTS.md）

本仓库为**公开 GitHub 仓库**，用于持续沉淀 X (Twitter) 上高信号、可直接复制使用的 AI 实战提示词与开源 Skill。自动更新任务必须严格遵守以下规则。

## 1. 隐私与公开仓安全底线（最高优先级）

- 严禁向本仓库写入任何个人隐私、微信号/聊天 ID、本机绝对路径、API Key、Cookie、账号密码或内部项目信息。
- 提交前必须检查 `git diff`，确认所有新增内容均适合完全公开。

## 2. 收录质量门槛（宁缺毋滥）

**优先收录**（聚焦三大主方向：`coding` 写代码、`visual` 做视觉含 UI/图像/视频、`gamedev` 做游戏；遇到极高传播度的去 AI 味写作约束可收进 `writing`）：
- 短、狠、反常识的硬约束提示词，直接解决 AI 常见通病；
- 有明确作者、真实互动热度或实测前后对比的新写法 / 新开源 Skill 仓；
- 对用户实际开发、设计、生图、拍视频、做游戏能立刻上手提效。

**坚决拒收**：
- 泛泛而谈的「你是一个拥有 20 年经验的资深专家……」角色扮演套话；
- 卖课引流、营销号标题党、凑数的“100 个必看神级提示词”合集；
- 无法核实来源、内容空洞、或与本库已有条目本质重复的旧梗翻炒。

## 3. 来源核实与去重

- 发现候选 X 推文链接（`https://x.com/<user>/status/<id>`）时，优先用公开接口 `https://api.fxtwitter.com/<user>/status/<id>` 拉取原文、作者与互动数据核实内容，严禁编造推文内容、点赞数或链接。
- 发现候选 GitHub 开源 Skill 仓库时，核实仓库真实存在且活跃后再收录。
- 必须先核对 `state/seen.json`（`seenTweetIds`、`seenUrls`、`seenSlugs`）及对应分类 Markdown 文件，语义重复的一律不收。

## 4. 格式规范（中文优先）

- 每条新提示词必须先给**自然流畅、可直接复制使用的中文版**（放在 ` ```text ` 代码块里），再附 1～2 句「为什么管用」和已核实的「出处与参考」（英文原推可在出处里简附核心原句，不喧宾夺主）。
- 新增条目后同步更新：
  1. 对应分类文件：`prompts/coding.md`、`prompts/visual.md`、`prompts/gamedev.md`、`prompts/writing.md` 或 `skills-and-repos.md`；
  2. 当日日志：`daily-log/YYYY-MM-DD.md`；
  3. `README.md` 的「最近更新」列表（保留最近 10 条即可）；
  4. `state/seen.json`（追加 `seenTweetIds` / `seenUrls` / `seenSlugs` / `entries`，更新 `lastCheckedAt` 与 `lastUpdatedAt`）。

## 5. Git 纪律

- 每次巡检前先 `git status` 检查工作区干净，再 `git pull --ff-only origin main`；若工作区脏或拉取冲突则立即停止，不强推、不覆写。
- 若本轮没有发现值得收录的新内容：**不产生空提交，不修改仓库文件，也不推送消息**。
- 有新增内容时使用规范提交信息：`chore(daily): YYYY-MM-DD 新增 X 提示词 (N条)` 并推送到 `origin main`。
