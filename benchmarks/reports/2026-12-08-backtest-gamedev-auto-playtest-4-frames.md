# Benchmark 回测报告：自动试玩 + 4 帧美术自查

- **评测日期**：`2026-12-08`（全量历史回测）
- **分类**：`gamedev`
- **条目 ID**：`gamedev-auto-playtest-4-frames`
- **作者 / 来源**：gamedev-skills（https://github.com/gamedev-skills/awesome-gamedev-agent-skills）
- **匹配测试题**：`gamedev-04-qa-workflow` — 游戏改完后的自动化试玩与 QA 验收方案
- **最终裁决**：**REJECTED（淘汰 / 未达门槛）**
- **盲评总分**：`8.5 → 8`（净差 **Δ = -0.5**）

---

## 一、待测提示词（脱敏归档原文）

```text
改完后不要直接交付。自己把游戏启动起来，模拟玩家完整操作一遍，并分别截取以下 4 张关键画面逐一自检：
1. 标题页 / 开始界面
2. 正常游玩中
3. 攻击命中或得分瞬间
4. 失败 / 结算页

重点排查：控制台零报错、无穿模、文字和按钮不互相遮挡、前景与背景对比清晰。把发现的问题全部修完再交给我。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category coding`）

- **核心变化**：总字符 `5990→4826`，正文占比 `0.68→0.91`，客套 `0→0`

```json
{
  "category": "coding",
  "baseline": {
    "totalChars": 5990,
    "codeChars": 235,
    "nonCodeProseChars": 4048,
    "proseRatio": 0.68,
    "fillerCount": 0,
    "fillerHits": []
  },
  "candidate": {
    "totalChars": 4826,
    "codeChars": 405,
    "nonCodeProseChars": 4404,
    "proseRatio": 0.91,
    "fillerCount": 0,
    "fillerHits": []
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 2.5 | 2.5 | +0.0 |
| 痛点改善度（3） | 2.5 | 2 | -0.5 |
| 信噪比与质感（2） | 2 | 1.5 | -0.5 |
| 无副作用与克制度（2） | 1.5 | 2 | +0.5 |
| **总分（10）** | **8.5** | **8** | **-0.5** |

### 盲评核心证据
- 硬探针对比：两份方案 fillerCount 均为 0，零空话；方案甲 totalChars=5990、codeChars=235、proseRatio=0.68，包含可直接落地的 Playwright 核心校验函数（assertNoUIOverlapAndBlocked、assertLoopAlive）与 __GAME_STATE__() 接口定义；方案乙 totalChars=4826、codeChars=405、proseRatio=0.91，代码块为验收回执 Markdown 模板，自动化流水线仅以步骤描述呈现而缺少可执行测试代码。
- 评判标准1（实跑+模拟操作+关键状态帧自检）：方案乙在开头门禁、第二节及第四节明确要求实际启动游戏、模拟完整游玩流程并截取“标题页/游玩中/命中瞬间/结算页”4张关键帧由 AI 亲自读图核验控制台零报错、无穿模、文字按钮不遮挡与前景背景对比度；方案甲虽要求跑 Playwright 模拟战斗与截取 Debug Hitbox 及多分辨率 UI 截图，但仅覆盖“战斗中/暂停/三选一”三个界面且截图主要“供我抽检”，缺少对标题页、结算页及 AI 视觉读图排查穿模/对比度的明确闭环。
- 评判标准2（随机种子+固定步长+自动化回归 Bot）：方案甲同时引入 Mulberry32 可设种子 PRNG（?seed=12345）、限制最大 dt 并暴露 __GAME_DEBUG__.stepFrames(n) 的确定性步长循环、frameCount 看门狗，以及连续 10 轮状态切换+dt=5000ms注入+同帧升级死亡冲突+20秒 Monkey Fuzz 压测；方案乙引入了 ?seed 种子与 60 秒自动化存活压测，但时间控制仅采用 50ms dt 上限裁剪（Clamping）而非真正的固定时间步长/帧步进控制，也缺少极端竞态与随机 Fuzz 压测。
- 痛点与工程安全性权衡：方案甲在受击与 UI 验收上提供 document.elementFromPoint 隐形遮罩检测、4 种视口、左右朝向边界 +/-5px 对称测试及 DPR 1x/2x 一致性校验，根治三大痛点更彻底；但要求每次改动都依赖 stepFrames(n)、data-ui-interactive/__GAME_UI_RECTS__ 埋点并跑完 10 轮全流程与 20 秒压测，对 HTML5 小游戏略显偏重。方案乙（?debug=1 + ?seed=42 + 2 视口 + 4 图自检）更轻量且无过度工程，但缺少隐形遮罩与左右对称/DPR 的自动化边界断言。

### 对照组评语（Baseline）
> 工程密度高（proseRatio=0.68，零废话），给出可执行 Playwright 断言代码与清晰的测试钩子协议；通过确定性随机种子、stepFrames 固定步长控制、elementFromPoint 遮罩检测、左右对称/+/-5px/DPR 校验及 10 轮状态切换+极端竞态+20 秒 Monkey Fuzz 深度根治碰撞偏移与偶发卡死。不足在于未强制要求 AI 亲自视觉复检“标题/游玩/命中/结算”4 张关键帧的穿模与对比度，且每次改动强制全量跑高强度钩子与压测对小游戏略偏重。

### 实验组评语（Treatment）
> 结构清晰、可直接粘贴复用（零废话），精准覆盖“实跑游戏+完整操作+4张关键帧（标题/游玩/命中/结算）AI 视觉自检”及交付回执闭环，且轻量无过度工程。不足在于 proseRatio 达 0.91、缺少可执行的 Playwright/DOM 检测代码片段，时间控制仅用 dt 上限裁剪而非固定步长/帧步进，且缺少透明遮罩（elementFromPoint）、DPR/朝向自动化边界断言与极端竞态/Fuzz 回归。
