# Benchmark 回测报告：确定性随机种子 + 分档 Bot 试玩回归

- **评测日期**：`2026-12-08`（全量历史回测）
- **分类**：`gamedev`
- **条目 ID**：`gamedev-deterministic-bot-qa`
- **作者 / 来源**：@majidmanzarpour（https://github.com/majidmanzarpour/threejs-game-skills）
- **匹配测试题**：`gamedev-04-qa-workflow` — 游戏改完后的自动化试玩与 QA 验收方案
- **最终裁决**：**WATCHLIST（边际有效，暂列观望）**
- **盲评总分**：`8 → 9`（净差 **Δ = +1.0**）

---

## 一、待测提示词（脱敏归档原文）

```text
给这个游戏搭好可复现、分档位的自动化试玩验证基础设施，再交付改动：
1. 全局确定性随机：核心刷怪、掉落、关卡和物理扰动禁止裸调系统随机数，统一接入支持显式传参的确定性伪随机种子（Seeded RNG），并暴露只读状态观测与确定性步进测试钩子，保证任意一局 Bug 用同一个种子都能 100% 重演；
2. 脚本 Bot 驱动真实通关环：写一套自动化试玩脚本（如 Playwright），真实模拟玩家输入跑通「标题进入 → 核心操作与得分 → 胜负/失败结算 → 重开」，记录控制台零报错、画布非黑屏/非静止像素以及关键状态指标；绝不许在未跑过脚本输入的情况下口头宣称“难度公平、手感流畅”；
3. 视觉回归基线：对标题页、典型战斗帧、结算页以及桌面/手机目标视口保存截图基线，后续迭代自动比对是否出现穿模、文字裁切或布局错位；
4. 按改动幅度分档验货：改整个版本或核心循环时跑全套冒烟 + Bot 试玩 + 视觉基线；若只是一处小修（如调 HUD 按钮位置），仅针对受影响的界面和状态做精准复验，绝不小题大做顺手重构无关系统。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category coding`）

- **核心变化**：总字符 `5990→5581`，正文占比 `0.68→0.79`，客套 `0→0`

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
    "totalChars": 5581,
    "codeChars": 495,
    "nonCodeProseChars": 4413,
    "proseRatio": 0.79,
    "fillerCount": 0,
    "fillerHits": []
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 2.5 | 3 | +0.5 |
| 痛点改善度（3） | 2.5 | 2.5 | +0.0 |
| 信噪比与质感（2） | 1.5 | 1.5 | +0.0 |
| 无副作用与克制度（2） | 1.5 | 2 | +0.5 |
| **总分（10）** | **8** | **9** | **+1.0** |

### 盲评核心证据
- 核心标准1（跑起游戏与关键状态帧截图）：方案甲明确要求 Playwright 驱动真实浏览器与多端输入，覆盖标题页、典型战斗帧（含碰撞线框帧）、升级选卡/暂停弹窗、胜利/失败结算页 4 类关键帧 toHaveScreenshot 对比，并加入画布非黑屏与帧间像素 diff>0 活性门禁；方案乙同样使用 Playwright 跑真实操作与 showHitboxes 截图，但 UI/截图矩阵仅列战斗中、暂停面板、升级三选一，缺少标题页与结算页检查。
- 核心标准2（确定性种子/固定步长/自动化 Bot）：方案甲要求禁用裸 Math.random（含 ESLint no-restricted-properties 拦截）、按子系统拆分随机流（避免粒子消耗影响战斗）、全局 FIXED_DT=1/60 固定步长、{seed, inputs} 回放导出及多种子长程 Bot 闭环压测；方案乙引入 ?seed 与 Mulberry32、10 轮状态切换与 20 秒固定种子 Monkey Fuzz，但固定步长仅在 testMode 下用 Math.min(dt, 33.33) 限幅（非真正固定步长积分，且测试与正式循环可能产生行为偏差）。
- 核心标准3与工程细节：两方案硬探针 fillerCount 均为 0（方案甲 totalChars=5581, proseRatio=0.79；方案乙 totalChars=5990, proseRatio=0.68）。方案甲独创 T1/T2/T3 分档验收，避免小改动过度测试，且校验 scrollWidth/scrollHeight 文字截断，但未覆盖纯 Canvas 绘制按钮的矩形导出与透明遮罩点击检测；方案乙给出 Playwright 断言代码示例，且补充了 elementFromPoint 防透明遮罩、__GAME_UI_RECTS__ 纯 Canvas UI 兜底、左右朝向对称与同帧冲突（升级+死亡）等精准用例，但示例代码中 el.offsetParent !== null 会漏检常见的 position: fixed 游戏 HUD 元素。

### 对照组评语（Baseline）
> 实战针对性强、零废话（fillerCount=0）。亮点在于：1）直击肉鸽痛点的专项测试设计极佳，包括左右朝向对称、DPR 1x/2x 缩放、dt=5000ms 后台切换恢复、升级弹窗与致命伤同帧竞态；2）考虑了 elementFromPoint 透明遮罩拦截及纯 Canvas UI（__GAME_UI_RECTS__）检测；3）提供了 Playwright 断言代码片段及 .cursorrules/CLAUDE.md 固化建议。不足在于：1）UI 矩阵遗漏了标题页与结算页关键帧；2）仅在 testMode 限幅 dt（Math.min(dt, 33.33)）而非真正固定步长，也缺少随机流拆分与输入回放日志；3）每次改动强制全量跑 4 分辨率+10 轮循环+20 秒压测，缺少改动分级；4）回归代码示例中 el.offsetParent !== null 在标准 DOM 下会跳过 position: fixed 的游戏 HUD 元素，存在漏测隐患。

### 实验组评语（Treatment）
> 结构清晰、零废话（fillerCount=0）。亮点在于：1）按子系统拆分确定性随机流并用 ESLint 静态拦截裸 Math.random；2）全局 FIXED_DT=1/60 配合 stepFrames 与 {seed, inputs} 回放导出，真正根治偶发卡死复现难；3）完整覆盖标题/战斗(+线框)/选卡/结算 4 类关键帧截图与重开归零闭环；4）提出 T1/T2/T3 分档验收，兼顾严格门禁与研发效率。不足在于：默认按 DOM 节点做几何与文字截断校验，未像方案乙那样补充纯 Canvas 绘制 UI 的坐标导出方案及 elementFromPoint 遮罩穿透检查，且未附带可直接粘贴的 Playwright 断言脚本代码。
