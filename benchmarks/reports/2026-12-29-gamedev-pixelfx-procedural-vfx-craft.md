# Benchmark 实测报告：纯代码像素风 VFX 与同拍打击感工艺约束（`patch-gg/pixelfx`）

- **评测日期**：`2026-12-29`
- **分类**：`gamedev`
- **条目 ID**：`gamedev-pixelfx-procedural-vfx-craft`
- **作者 / 来源**：`patch-gg/pixelfx`（14.4k+ Star，MIT，`skills/pixelfx/SKILL.md`：https://github.com/patch-gg/pixelfx ），经 X 推荐 `@bitmeowAI`（153 赞 / 297 收藏：https://x.com/bitmeowAI/status/2136802382898217418 ）
- **匹配测试题**：`gamedev-02-pixel-platformer`（标准脱敏题：单文件 HTML5 Canvas 像素风 2D 横版跳跃小原型——角色在 3 个平台上跳跃吃金币、避开尖刺，按 R 立刻重开）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`7.0 → 9.5`（净差 **Δ = +2.5**）

---

## 一、待测提示词（自然中文直用版）

> 提炼自 `patch-gg/pixelfx` `skills/pixelfx/SKILL.md` 核心工艺规则（双缓冲硬色阶、1～2 帧纯白核心闪爆、`easeOutQuart/outExpo`、次级延迟粒子、无 `Math.random` 确定性随机、动作 `act` 前摇/顿帧/闪白/震屏/后摇同常量同步、尾段缩粒与抖动淡出）。

```text
用纯代码做像素风游戏特效与打击反馈时，严格遵守像素 VFX 工艺约束：
1. 锁死低分辨率像素缓冲与硬色阶（禁止平滑渐变或矢量模糊感），只把纯白留给最热核心 1～2 帧爆发闪白，主色用明暗分明的有限色板（高光左上、暗边右下），单次特效收尾必须自然缩小或抖动淡出，严禁硬切消失。
2. 节奏用“快进慢出（easeOutQuart/outExpo）”，叠加次级粒子（火星、烟尘、碎屑）并给每颗粒子差异化尺寸、速度与延迟；严禁裸用 Math.random()，统一走可复现的确定性随机种子。
3. 特效不能像孤立贴纸：命中动作必须配齐前摇（wind-up）、命中瞬间全员顿帧（hit-stop 冻结）、目标受击形变/闪白、衰减震屏与后摇恢复，所有命中时间点绑定同一常量，防止音画错拍。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category gamedev`）

- **核心变化**：双臂 JS 语法校验均通过且 `externalAssetLinkCount` 为 `0`；实验组手感硬探针由 `4/7` 拉满至 **`7/7` 全命中**（补齐 `webaudio`、`hitstop`、`screen-shake`），且 `Math.random()` 调用由 `4 → 0`（全面切为确定性 Mulberry32 `SeededRNG`）。

```json
{
  "category": "gamedev",
  "baseline": {
    "totalChars": 17239,
    "jsChars": 15447,
    "jsSyntaxOk": true,
    "externalAssetLinkCount": 0,
    "juiceSignalCount": 4,
    "juiceSignals": ["particles", "coyote-or-buffer", "pixel-lock", "tuning-constants"],
    "mathRandomCount": 4,
    "seededRng": false
  },
  "candidate": {
    "totalChars": 38536,
    "jsChars": 37423,
    "jsSyntaxOk": true,
    "externalAssetLinkCount": 0,
    "juiceSignalCount": 7,
    "juiceSignals": ["webaudio", "hitstop", "screen-shake", "particles", "coyote-or-buffer", "pixel-lock", "tuning-constants"],
    "mathRandomCount": 0,
    "seededRng": true
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 3.0 | 3.0 | +0.0 |
| 痛点改善度（3） | 1.0 | 3.0 | +2.0 |
| 信噪比与质感（2） | 1.0 | 2.0 | +1.0 |
| 无副作用与克制度（2） | 2.0 | 1.5 | -0.5 |
| **总分（10）** | **7.0** | **9.5** | **+2.5** |

### 盲评核心差异证据
1. **像素工艺与打击感彻底代差（痛点 +2.0，质感 +1.0）**：对照组完全静音、无顿帧/震屏/闪白/形变，粒子仅靠 `Math.random()` 撒纯色方块且寿命归零硬切消失，HUD 用浏览器 `ctx.font` 导致像素放大抗锯齿发糊；实验组用 320×180 离屏双缓冲 + 有限硬色板 + 自绘 4×5 位图字体彻底消除模糊，用统一 `TIMING` 常量表同步驱动前摇、Hit-Stop 顿帧、1-2 帧纯白爆发闪白、衰减震屏、挤压拉伸形变与 6 种 Web Audio 像素音效，粒子含延迟次级碎屑并用 2×2 Bayer 有序抖动表尾段自然消散，全程 0 次 `Math.random()` + 60Hz 固定步长。
2. **克制度微瑕诚实记录（无副作用 -0.5）**：实验组额外加了原题未要求的 `J/X` 斩击键（可选不影响纯跳跃通关）使 JS 长度偏长，故克制度扣 `0.5`；但总体净增仍达 **+2.5**，显著过线。
