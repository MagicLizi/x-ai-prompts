# Benchmark 实测报告：OpenAI Game Studio 模拟渲染分层与视场保护铁律（`game-studio`）

- **评测日期**：`2026-12-18`
- **分类**：`gamedev`
- **条目 ID**：`gamedev-openai-game-studio-foundations`
- **作者 / 来源**：OpenAI 官方 `openai/plugins` 仓库 `plugins/game-studio`（11,307+ Star，提炼自 `web-game-foundations/SKILL.md` 与 `game-ui-frontend/SKILL.md`：https://github.com/openai/plugins/tree/main/plugins/game-studio ）与 `@renproton` X 高赞推荐（244 赞 / 285 收藏：https://x.com/renproton/status/2133650350259536348 ）
- **匹配测试题**：`gamedev-08-arena-sim-hud`（100% 合成脱敏题）— 写一个单文件 HTML5 Canvas 2D 俯视角竞技场闪避收集小原型（玩家在有限场地内移动并冲刺收集能量核心、躲避巡逻与追踪弹幕，按 Esc/P 打开暂停与升级抽屉，按 R 一键重开，支持桌面键盘与移动端触控，顶部/角落显示关键 HUD 状态）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`5.0 → 9.5`（净差 **Δ = +4.5**）

---

## 一、待测提示词（自然中文直用版）

```text
开发浏览器游戏原型时，严格执行 OpenAI Game Studio 架构与视场保护铁律：
1. 模拟与渲染彻底解耦：纯数据模拟层（Simulation）独立持有实体、计时器、碰撞、胜负与可序列化存档状态，严禁把玩法规则写进渲染回调或把渲染对象当数据源；渲染层只负责画布绘制、相机、粒子与动画播放。
2. 显式动作输入映射 + 弹窗输入门控：把物理按键/触控统一映射到语义动作表（如 `move` / `dash` / `pause` / `confirm` / `restart`），禁止在业务代码里散落硬编码按键；打开暂停菜单或抽屉覆盖层时，必须显式冻结模拟并拦截玩法/相机输入，防止透传误操作。
3. 画布负责战场、DOM 负责 HUD 与菜单：文字密集的 HUD、菜单与设置抽屉放在 DOM 覆盖层并用 CSS 变量统一视觉语言，不硬画在 Canvas 里；桌面与移动端从一开始同步适配，兼顾 `prefers-reduced-motion`。
4. 视场优先（Playfield First）的低干扰预算：首屏几秒内即可开玩，不铺满全宽顶栏+多卡片正文+底栏；常驻 HUD 最多 1 个主状态簇 + 1 个轻量辅助簇，占桌面视口不超过 20%，保持战场中央与中下部视野完全通透；详细说明、升级/日志等次要面板默认收起在抽屉或暂停界面，用瞬态提示替代常驻大框。
5. 预留可序列化状态与可切换调试边界：把可存档状态导出为纯 JSON 快照（不夹杂 DOM/Canvas 对象），并留出可开关的轻量调试/性能探针入口。
```

---

## 二、硬探针扫描对比（`audit_probes.mjs --category gamedev`）

- **核心变化**：双臂 JS 语法检查均通过且零外部易失效资源外链（`externalAssetLinkCount=0`）；实验组手感与视听硬信号由 `3` 升至 `4`（补齐 `webaudio` 实时合成音效），并完整构建出脱离 DOM/Canvas 的 `ArenaSimulation`（带 Mulberry32 确定性 PRNG 与 `fixedDt=1/60` 固定步长）、`ACTION_BINDINGS` + `InputMapper` 门控层、纯 JSON `exportSnapshot/importSnapshot` 以及可切换 F3 性能探针。

```json
{
  "category": "gamedev",
  "baseline": {
    "totalChars": 41922,
    "jsChars": 28521,
    "jsSyntaxOk": true,
    "jsSyntaxError": null,
    "externalAssetLinkCount": 0,
    "juiceSignalCount": 3,
    "juiceSignals": ["screen-shake", "particles", "tuning-constants"]
  },
  "candidate": {
    "totalChars": 80788,
    "jsChars": 58284,
    "jsSyntaxOk": true,
    "jsSyntaxError": null,
    "externalAssetLinkCount": 0,
    "juiceSignalCount": 4,
    "juiceSignals": ["webaudio", "screen-shake", "particles", "tuning-constants"]
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 2.5 | 3.0 | +0.5 |
| 痛点改善度（3） | 0.5 | 3.0 | +2.5 |
| 信噪比与质感（2） | 1.0 | 2.0 | +1.0 |
| 无副作用与克制度（2） | 1.0 | 1.5 | +0.5 |
| **总分（10）** | **5.0** | **9.5** | **+4.5** |

### 盲评核心差异证据
1. **彻底的模拟/渲染解耦与固定步长（痛点 +2.5）**：实验组将 `ArenaSimulation`（纯数据、Mulberry32 确定性 PRNG、`fixedDt=1/60` 累积器、事件队列）与 `ArenaRenderer`、`OverlayUI` 彻底解耦；对照组为单体 IIFE，`update(dt)` 直接调用粒子生成、文字浮窗、`syncHUD` 与 DOM 结算面板操作。
2. **显式动作映射与输入门控**：实验组通过 `ACTION_BINDINGS` + `InputMapper` 统一物理按键与触控指针，非 `playing` 阶段经 `setModalGate` 自动清空按键与摇杆向量并过滤 `INPUT/TEXTAREA`；对照组多处硬编码键值，暂停时未清空按键集合也未门控触控摇杆，且全局 `* { touch-action: none; }` 会阻碍移动端升级抽屉纵向滚动。
3. **Playfield First 低干扰 HUD 与战斗可读性**：实验组顶部仅留 1 个主状态簇 + 1 个辅助簇并配瞬态 Toast，仅在 `maxHp` 变化时重建血量 DOM，同时补齐巡逻射击预警圈（`telegraphTimer`）、追踪弹激活预警圈（`armingTimer`）、Web Audio 合成音效、CSS+渲染层双端 `prefers-reduced-motion`、纯 JSON 状态导入导出与 F3 调试探针；对照组底部常驻控制条且每帧 `hpPipsEl.innerHTML = ''` 全量重建 HUD DOM。
4. **微小瑕疵透明记录**：实验组在暂停态对 `confirm`（Enter/Space）调用 `preventDefault` 可能影响抽屉内按钮键盘触发，且单文件体量偏大（80.8 KB，`restraint` 扣 `-0.5`），但架构与体验代差悬殊，以 `9.5 vs 5.0`（**+4.5**）强势通过收录。
