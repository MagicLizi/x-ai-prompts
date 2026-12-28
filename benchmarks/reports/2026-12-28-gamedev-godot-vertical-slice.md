# Benchmark 实测报告：独立游戏「垂直切片契约 + 规则/表现硬解耦」开发约束（`ProfesseurHaipeng/godot-indie-game-skill` · `build-godot-games`）

- **评测日期**：`2026-12-28`
- **分类**：`gamedev`
- **条目 ID**：`gamedev-godot-vertical-slice`
- **作者 / 来源**：`ProfesseurHaipeng/godot-indie-game-skill`（MIT 开源 `skills/build-godot-games/SKILL.md`：https://github.com/ProfesseurHaipeng/godot-indie-game-skill ），经 X 推荐 `@cutetoxicguy`（https://x.com/cutetoxicguy/status/2136809254963331427 ）
- **匹配测试题**：`gamedev-02-pixel-platformer`（标准脱敏题：单文件 HTML5 Canvas 像素风 2D 横版跳跃小原型，3 平台吃金币、避尖刺、按 R 立刻重开）
- **最终裁决**：**PASS（通过收录 · 满分 10.0）**
- **盲评总分**：`6.0 → 10.0`（净差 **Δ = +4.0**）

---

## 一、待测提示词（自然中文直用版）

```text
开发游戏原型时严格遵循「垂直切片契约 + 规则与表现解耦」约束：
1. 先立切片契约再写代码：用极简注释在文件顶部明确写出核心循环、胜负条件、按键映射、画布视口规格与可验收检查项。
2. 规则层与表现层硬分离：把输入意图、确定性物理/碰撞/计分/状态机（含清晰常量与显式冷却/状态切换）独立封装在纯逻辑模块中，渲染与音效只消费状态快照，绝不把核心判定写死在绘制循环里。
3. 占位视觉先把碰撞盒、镜头构图、剪影辨识度与节奏跑顺：聚焦 1 个完整可玩闭环（移动/操作反馈、核心挑战、状态 HUD、零延迟重开或恢复），严禁在核心循环跑通前堆砌菜单或冗余系统。
4. 自检按根因优先级收口：先保语法/资源/输入状态零报错，再保物理碰撞与重开无残留状态，最后补齐清晰可读的画面与反馈。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category gamedev` + 无头 Node VM 沙箱实测）

- **核心变化**：双臂 JS 语法均合法且外链 `0 → 0`；实验组手感信号从 `3/7` 翻倍至 **`6/7`**（补齐 `webaudio`、`screen-shake`、`coyote-or-buffer`），并彻底抽离出零 DOM/Canvas/Audio 依赖的纯逻辑模块 `GameCore`（无头 Node `vm.runInNewContext` 实跑站立接地 `groundedAfter1: true`、起跳事件 `jumped: true`、按 `R` 零残留重置 `restartedClean: true` 全绿）。

```json
{
  "category": "gamedev",
  "baseline": {
    "jsChars": 13483,
    "jsSyntaxOk": true,
    "externalAssetLinkCount": 0,
    "juiceSignalCount": 3,
    "juiceSignals": ["particles", "pixel-lock", "tuning-constants"]
  },
  "candidate": {
    "jsChars": 24567,
    "jsSyntaxOk": true,
    "externalAssetLinkCount": 0,
    "juiceSignalCount": 6,
    "juiceSignals": ["webaudio", "screen-shake", "particles", "coyote-or-buffer", "pixel-lock", "tuning-constants"],
    "headlessGameCoreCheck": {
      "groundedAfter1": true,
      "jumped": true,
      "restartedClean": true
    }
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 2.5 | 3.0 | +0.5 |
| 痛点改善度（3） | 1.0 | 3.0 | +2.0 |
| 信噪比与质感（2） | 1.0 | 2.0 | +1.0 |
| 无副作用与克制度（2） | 1.5 | 2.0 | +0.5 |
| **总分（10）** | **6.0** | **10.0** | **+4.0** |

### 盲评核心差异证据
1. **工程架构与确定性解耦拉开代差（痛点 +2.0）**：对照组将物理、输入、渲染全揉在一个闭包里，采用可变 `dt` 更新且无失焦清键保护，按住跳跃键会无限连跳；实验组顶部先立 5 项垂直切片契约，并将 `GameCore`（冻结 `CONFIG`/关卡常量 + `step(state, intent, dt)` 事件流 + `getSnapshot` 只读快照）、`createInputController`（含 `blur` 防卡键）、`createSoundFX` 与 `createRenderer` 严格分层，配合 60Hz 固定步长累加器。
2. **平台跳跃手感与视听质感拉满（质感 +1.0、克制 +0.5）**：实验组补齐土狼时间（`0.09s`）、跳跃预输入（`0.10s`）、松键削顶可变跳高（`0.52`）、地面/空中双加速度、分轴 AABB 碰撞、公平内缩尖刺判定盒、视差背景、Web Audio 事件合成音效与受伤震屏，平台间距（28px）与高差（26px vs 最大跳高约 45.2px）经过数值校验 100% 可达，拿下 **10.0 满分**。
