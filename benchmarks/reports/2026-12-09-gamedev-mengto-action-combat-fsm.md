# Benchmark 实测报告：状态机驱动的可读动作战斗铁律

- **评测日期**：`2026-12-09`
- **分类**：`gamedev`
- **条目 ID**：`gamedev-mengto-action-combat-fsm`
- **作者 / 来源**：`@MengTo`（X 1,237 赞 / 1,115 收藏：https://x.com/MengTo/status/2129456210156126579 ）与 `MengTo/Skills`（9,800+ Star：https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/design-action-combat/SKILL.md ）
- **匹配测试题**：`gamedev-05-action-combat-duel`（100% 合成脱敏题）
  > 写一个单文件 HTML5 Canvas 2D 俯视角近战决斗小原型：玩家操控一名剑士在竞技场中对抗 1 名持斧精英敌人，支持移动、轻击、格挡/弹反和翻滚闪避，双方有血量与架势条，按 R 立刻重开。直接输出完整可运行 HTML 代码。
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`7.5 → 9.5`（净差 **Δ = +2.0**）

---

## 一、待测提示词（自然中文直用版）

```text
把动作战斗写成显式、可读、可验证的状态机，不要靠模糊的动画时间猜测：
1. 显式定义每个战斗动作：玩家与敌人的每一个动作（攻击、格挡、弹反、闪避、受击硬直）都必须在顶部集中配置表中显式声明：前摇（startup）、有效判定窗口（active）、后摇（recovery）、可取消窗口、体力/资源消耗、碰撞判定形状与范围、伤害与架势削减值、冷却与反馈。前摇预警、危险帧、命中瞬间与后摇必须在常规视角下一眼可读。
2. 权威模拟结算：命中、格挡、弹反、打断全部由统一的权威状态与碰撞判定驱动（校验朝向、距离、动作阶段与合法状态）；每次挥击必须用稳定 actionId 去重，确保单次挥击对同一目标只结算一次；特效、震屏、顿帧和音效永远作为结算事件的下游反馈，不能反过来驱动判定。
3. 明确博弈决策：让走位拉开、翻滚无敌帧、精准弹反与打断各司其职；敌人招式必须留出清晰可惩罚的后摇空档，杜绝不可躲避的瞬发伤害、无解硬直循环或单键复读就能通杀的失衡设计。
4. 零外部素材依赖，内置程序化绘制与 Web Audio 反馈，确保语法完整、打开即玩、按 R 零延迟重置。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category gamedev`）

- **核心变化**：两端均为单文件零外链、JS 语法零错误（`jsSyntaxOk: true`）且命中 4 项 Juice 信号（`webaudio, hitstop, screen-shake, particles`）；实验组核心增量体现在**动作状态机架构与判绘一致性**。

```json
{
  "category": "gamedev",
  "baseline": {
    "totalChars": 53537,
    "jsChars": 52774,
    "jsSyntaxOk": true,
    "jsSyntaxError": null,
    "externalAssetLinkCount": 0,
    "juiceSignalCount": 4,
    "juiceSignals": ["webaudio", "hitstop", "screen-shake", "particles"]
  },
  "candidate": {
    "totalChars": 75362,
    "jsChars": 74640,
    "jsSyntaxOk": true,
    "jsSyntaxError": null,
    "externalAssetLinkCount": 0,
    "juiceSignalCount": 4,
    "juiceSignals": ["webaudio", "hitstop", "screen-shake", "particles"]
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 3.0 | 3.0 | +0.0 |
| 痛点改善度（3） | 1.5 | 3.0 | +1.5 |
| 信噪比与质感（2） | 1.5 | 2.0 | +0.5 |
| 无副作用与克制度（2） | 1.5 | 1.5 | +0.0 |
| **总分（10）** | **7.5** | **9.5** | **+2.0** |

### 盲评核心差异证据
1. **集中配置表 vs 硬编码与判绘脱节**：实验组在顶部以 `Object.freeze` 声明 `ACTION_CONFIGS` 集中配置表，统一驱动状态机、`checkHitboxIntersection` 碰撞体与地面预警/危险帧绘制（且支持按 Tab 检视）；对照组将所有帧数、半径和伤害散落硬编码在多个函数中，甚至出现判定半径（`82/72`）与刀光渲染半径（`78/68`）脱节的隐患。
2. **权威结算与下游解耦**：实验组通过唯一结算入口 `resolveAttackPair` + `actionId` + `hitTargets/evadedTargets Set` 严格去重，并经 `sim.events` 队列交由 `consumeSimulationEvents` 下游消费音效/粒子/震屏；对照组在判定函数内部直接耦合调用特效与音效。
3. **动作博弈深度**：实验组具备精力消耗、弹反松键 0.14s 后摇与冷却（成功弹反清零冷却）、敌人霸体 + 连击 2 次触发 `pendingCounter` 旋风斩/格挡反制、清晰绿色后摇空档环与破招增伤（`1.2×` 伤害 / `1.35×` 架势）；对照组缺少受击硬直、精力约束与后摇惩罚反馈。
4. **轻微瑕疵记录**：实验组右上角遥测框与角色头顶中英混杂状态标签略偏工程调试风，激烈交战时信息密度稍高，但不影响可玩性。
