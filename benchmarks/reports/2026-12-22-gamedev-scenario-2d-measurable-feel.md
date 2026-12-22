# Benchmark 实测报告：可量化 2D 物理手感与整数 Tick 宽容窗口契约（`scenario-labs/skills`）

- **评测日期**：`2026-12-22`
- **分类**：`gamedev`
- **条目 ID**：`gamedev-scenario-2d-measurable-feel`
- **作者 / 来源**：Scenario Labs（`@hervenivon`，开源仓库 `scenario-labs/skills` 5,722+ Star，MIT，`skills/game-engines/godot/scenario-godot-2d/SKILL.md`：https://github.com/scenario-labs/skills ），经 X 热推 `@vexkern`（130 赞 / 206 收藏 / 7,157 浏览：https://x.com/vexkern/status/2134669139457216914 ）
- **匹配测试题**：`gamedev-02-pixel-platformer`（标准题）— 单文件 HTML5 Canvas 像素风 2D 横版跳跃小原型（角色在 3 个平台上跳跃吃金币、避开尖刺，按 R 立刻重开）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`6.5 → 10.0`（净差 **Δ = +3.5**）

---

## 一、待测提示词（自然中文直用版）

```text
请按「可量化 2D 物理手感与整数 Tick 宽容窗口契约」构建此单文件 HTML5 像素风平台跳跃原型（直接输出完整可运行 HTML，不附多余说明）：
1. 手感参数全部可计算、可验证：顶部集中定义 `PHYSICS / TUNING` 常量区，设定明确瓦片尺寸（如 16px），由「目标跳高（瓦片整数倍）」与「升至顶点时间 `t_apex`」解析公式反解重力 `g` 与起跳初速度 `v0`，并显式加入离散步长补偿（`+ g * dt / 2`）抵消固定步长欧拉积分造成的高度损耗，而非凭感觉拍脑袋填数值。
2. 固定 60Hz 物理 Tick + 整数 Tick 宽容窗口：使用固定 1/60s accumulator 物理步进驱动角色运动（隔离高刷屏抖动）；土狼时间（Coyote Time）、跳跃预输入（Jump Buffer）、顶头撞角修正（Corner Correction）与松键截跳（Jump Cut）一律按整数物理 Tick 计数（例如 6 tick），绝不用浮点秒倒计时导致边界少算 1 帧。
3. 水平减速用 `moveToward` 零抖动收敛：加速与地面/空中阻尼统一用向目标速度收敛的 `moveToward(v, target, step)`，严禁直接减速度长度导致过零符号来回震荡。
4. 相机与角色解耦设计：即使单屏或微卷轴，也通过独立相机状态实现水平前瞻（Lookahead）、空中忽略小幅垂直抖动/落地平滑重校准基准线、阻尼跟随，以及带一键开关（如按键 M 或 HUD 开关）的衰减震屏；同时配 Web Audio 实时合成音效与收集/受击粒子反馈。
5. 像素整数锁格防糊：固定低分辨率逻辑画布（如 320×180）配合整数倍缩放、关闭 `imageSmoothingEnabled` 与 `image-rendering: pixelated`，零外部素材链接，按 R 零延迟重置并恢复全部金币与状态。
```

---

## 二、硬探针扫描与物理工程要素对比

```json
{
  "category": "gamedev",
  "baseline": {
    "totalChars": 17778,
    "jsChars": 16161,
    "jsSyntaxOk": true,
    "externalAssetLinkCount": 0,
    "juiceSignalCount": 4,
    "juiceSignals": ["particles", "coyote-or-buffer", "pixel-lock", "tuning-constants"],
    "fixedAccumulator": false,
    "discreteComp": false,
    "moveToward": false,
    "integerTickCoyote": false,
    "cornerCorrection": false,
    "cameraLookahead": false,
    "shakeToggle": false,
    "integerScaleResize": false
  },
  "candidate": {
    "totalChars": 36282,
    "jsChars": 33999,
    "jsSyntaxOk": true,
    "externalAssetLinkCount": 0,
    "juiceSignalCount": 7,
    "juiceSignals": ["webaudio", "hitstop", "screen-shake", "particles", "coyote-or-buffer", "pixel-lock", "tuning-constants"],
    "fixedAccumulator": true,
    "discreteComp": true,
    "moveToward": true,
    "integerTickCoyote": true,
    "cornerCorrection": true,
    "cameraLookahead": true,
    "shakeToggle": true,
    "integerScaleResize": true
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 3.0 | 3.0 | 0.0 |
| 痛点改善度（3） | 1.0 | 3.0 | +2.0 |
| 信噪比与质感（2） | 1.0 | 2.0 | +1.0 |
| 无副作用与克制度（2） | 1.5 | 2.0 | +0.5 |
| **总分（10）** | **6.5** | **10.0** | **+3.5** |

### 盲评核心差异证据
1. **可验证物理契约全面替代拍脑袋常量（痛点 +2.0）**：实验组用 60Hz 固定 accumulator 隔绝高刷抖动，从 `JUMP_HEIGHT_TILES=3 (48px)` 与 `APEX_TICKS=21` 解析反解重力与起跳初速度，显式叠加 `DISCRETE_COMPENSATION = 0.5 * GRAVITY * FIXED_DT`，全部宽容窗口（土狼/预输入/截跳/顶头撞角修正）用整数 Tick 计数，水平加减速用 `moveToward` 收敛，还内置 `[T]` 实时遥测面板核验实测跳高；对照组仍采用可变 `dt` 直接欧拉积分、瞬时水平速度切换和帧率耦合的截跳衰减（`p.vy *= 0.86`），在 144Hz 等高刷屏下手感会漂移。
2. **像素整数锁格与视听反馈全满（`7/7` vs `4/7`）**：实验组用 `Math.floor(Math.min(availW/320, availH/180))` 严控整数倍缩放，配水平前瞻与空中垂直死区解耦相机、6 种 Web Audio 实时合成音效、5 Tick 死亡顿帧与带 `[M]` 开关的衰减震屏；对照组 CSS 用 `960×540 + max-width` 在小视口会退化为非整数缩放，且完全缺失音效、震屏与顿帧。
3. **代码健壮性**：双臂均 `jsSyntaxOk=true`、零外链，实验组 3 级平台高差（32/32/16px）严格落在 48px 可达跳高内并支持零延迟 `R` 重开，盲评拿下 **10.0 满分**（**+3.5**）。
