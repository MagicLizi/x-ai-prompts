# Benchmark 实测报告：禁 Emoji 剪影矩阵 + 元信息调参表 + 定步长游戏原型铁律（`Claude-Code-Game-Studios`）

- **评测日期**：`2026-12-17`
- **分类**：`gamedev`
- **条目 ID**：`gamedev-game-studios-silhouette-config`
- **作者 / 来源**：`Donchitos/Claude-Code-Game-Studios`（43,463+ Star，提炼自 `.claude/skills/prototype/references/one-shot-2-build.md`：https://github.com/Donchitos/Claude-Code-Game-Studios ）与 `@0xAlhimik` X 高赞推荐（81 赞 / 117 收藏 / 4,821 浏览：https://x.com/0xAlhimik/status/2133209520747024399 ）
- **匹配测试题**：`gamedev-02-pixel-platformer`（标准合成脱敏题）— 单文件 HTML5 Canvas 像素风 2D 横版跳跃小原型（角色在 3 个平台上跳跃吃金币、避开尖刺，按 R 立刻重开）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`5.5 → 9.0`（净差 **Δ = +3.5**）

---

## 一、待测提示词（自然中文直用版）

```text
编写单文件浏览器可玩游戏原型时，严格执行以下四条工业级原型硬约束：
1. 严禁 Emoji 与几何色块充数：所有角色、敌人、道具、地块和 HUD 图标必须全部用代码绘制出独特剪影（Silhouette），严禁使用任何 Emoji 或字体符号代替美术，严禁用同一种矩形/圆形仅靠换色或缩放区分不同实体，确保闭眼看黑白剪影也能一眼认出种类。
2. 全量调参集中进 `CONFIG` 表：从第一行代码起，把移动速度、重力、跳跃初速、土狼时间、判定半径等所有数值集中放进顶部 `CONFIG` 对象，每项标明 `{ value, min, max, step }` 元信息，游戏逻辑全部通过配置读取，严禁在逻辑里散落魔法数字。
3. 固定步长仿真循环（Fixed Timestep）：核心物理、移动与判定必须跑在固定逻辑步长（如 `FIXED_DT = 1/60`）累积器上，绝不依赖可变帧率 `setTimeout` 或裸真实时钟驱动玩法逻辑，避免切屏或高刷屏物理失常。
4. 开箱即玩且具备真实挑战：必须完整跑通「开局 → 核心操作与风险博弈 → 明确胜/负结算 → 一键零延迟重开」，严禁做成无输赢或站着不动就能赢的空壳演示，且零外部资源外链。
```

---

## 二、硬探针扫描对比（`audit_probes.mjs --category gamedev`）

- **核心变化**：双臂 JS 语法均零错误且零外部资源外链；实验组手感信号由 `5` 升至 `6`（新增 `screen-shake`），且三项工业级原型硬探针全部从 `false` 跃升至 `true`（`hasFixedDt` 固定步长累积器、`hasMetaConfig` 38 项 `{value,min,max,step}` 集中调参表、`hasSpriteMatrix` 完整纯代码像素剪影矩阵）。

```json
{
  "category": "gamedev",
  "baseline": {
    "jsChars": 16503,
    "jsSyntaxOk": true,
    "jsSyntaxError": null,
    "externalAssetLinkCount": 0,
    "juiceSignalCount": 5,
    "juiceSignals": ["webaudio", "particles", "coyote-or-buffer", "pixel-lock", "tuning-constants"],
    "hasFixedDt": false,
    "hasMetaConfig": false,
    "hasSpriteMatrix": false
  },
  "candidate": {
    "jsChars": 35567,
    "jsSyntaxOk": true,
    "jsSyntaxError": null,
    "externalAssetLinkCount": 0,
    "juiceSignalCount": 6,
    "juiceSignals": ["webaudio", "screen-shake", "particles", "coyote-or-buffer", "pixel-lock", "tuning-constants"],
    "hasFixedDt": true,
    "hasMetaConfig": true,
    "hasSpriteMatrix": true
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 2.5 | 3.0 | +0.5 |
| 痛点改善度（3） | 1.0 | 3.0 | +2.0 |
| 信噪比与质感（2） | 1.0 | 1.5 | +0.5 |
| 无副作用与克制度（2） | 1.0 | 1.5 | +0.5 |
| **总分（10）** | **5.5** | **9.0** | **+3.5** |

### 盲评核心差异证据
1. **剪影辨识度代差**：对照组仍用 `fillRect` 简单色块拼接角色、矩形条当金币、阶梯矩形当尖刺；实验组通过 `PALETTE + SPRITES` 像素矩阵完整绘制出 5 态兜帽红围巾角色、4 帧八角内方孔旋转铸币、三叉铆钉铁刺、带悬崖树根与垂坠草叶的平台以及全像素心形/金币/皇冠/骷髅 HUD 图标。
2. **物理稳定性根治高刷漂移**：对照组采用可变 `dt` 主循环，且松键小跳逐帧执行 `player.vy *= 0.65` 累乘，在 60Hz/120Hz/144Hz 屏幕下跳高完全不一致，同时散落多处魔法数字；实验组落地 38 项 `{value, min, max, step}` 集中 `CONFIG` 表与 `FIXED_DT = 1/60` 固定步长累积器，物理行为跨刷新率完全确定。
3. **手感与反馈更完整**：实验组补齐地面/空中独立加减速与摩擦、3 HP 受击无敌帧与击退、受击/重落地双震屏、4 种 Web Audio 音效与 `[M]` 静音键；对照组仅多出 512px 横版滚屏摄像机，综合仍被实验组以 `9.0 vs 5.5`（**+3.5**）拉开显著差距。
