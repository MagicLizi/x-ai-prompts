# Benchmark 实测报告：玩法防退化否决门 + 四阶段核心动词反馈铁律（Game-Anything）

- **评测日期**：`2026-12-17`
- **分类**：`gamedev`
- **条目 ID**：`gamedev-game-anything-playable-feel`
- **作者 / 来源**：HKUDS（`HKUDS/Game-Anything`，8,099+ Star，核心提炼自 `modes/guided/skills/ga-game-design/SKILL.md` 与 `ga-camera-feel/SKILL.md`：https://github.com/HKUDS/Game-Anything ）经 `@ThePatientAnt` 推荐（https://x.com/ThePatientAnt/status/2132063420929155377 ）
- **匹配测试题**：`gamedev-07-crane-physics-toy`（合成脱敏题）— 单文件 HTML5 Canvas 极简物流抓钩分拣游戏原型（控制悬臂吊钩抓取传送带上轻/中/重货箱，放至左右限重货台配平得分，任一货台超载则倾斜坍塌结束，按 R 立刻重开）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`7.0 → 9.5`（净差 **Δ = +2.5**）

---

## 一、待测提示词（自然中文直用版）

```text
设计并实现浏览器可玩游戏时，必须遵守以下玩法防退化与镜感反馈硬约束：
1. 玩法防退化否决门（拒绝“菜单点点乐”与“纯数字上涨”）：
   - 玩家操作必须作用于画面中真实可见、会移动和改变状态的场景物体（禁止退化成纯文本选项面板或按钮列表）；
   - 必须有明确的风险决策与失误代价（禁止每步只有唯一明显正解、自动替玩家玩或纯靠计数器上涨充当进度）；
   - 开局 30 秒内让玩家用 ≤2 组直觉操作直接上手并见到一次有后果的反馈，不塞大段教程说明文字。
2. 画面安全框与稳态 HUD：
   - 预留 HUD 与操作区后锁定核心玩法安全框，确保「决策对象、行动路径、承接目标与后果」同屏清晰可读；
   - 镜头震动仅用于决定性事件，且 HUD 锚点全程稳固不跟着乱晃，重开/重置瞬间干净切回。
3. 核心动词四阶段可见/可听反馈（输入到首帧响应 ≤100ms）：
   - 接受输入（Accepted input）：下一帧立即可见轮廓收紧/蓄力/动作启动；
   - 常规接触（Routine contact）：局部接触印记 + 场景对象状态即时更新；
   - 决定性接触（Decisive contact）：短暂定格表现层顿帧（hitstop 仅作用于视觉表现，底层输入缓冲与状态不丢失）+ 清晰区分的 Web Audio 实时合成音效；
   - 失误/未命中（Failed contact）：留下清晰可见的落差/超载/错位提示，同时保持下一次尝试立即可用（按 R 或点击零延迟重开）。
4. 零外部失效资源 & 减弱动态降级：画面全程序化 Canvas 绘制、音效全 Web Audio 合成，并支持 `prefers-reduced-motion`（用稳态接触标记替代剧烈震屏，保留完整玩法信息）。
```

---

## 二、硬探针对比（`audit_probes.mjs --category gamedev` + 手感细项探针）

- **核心变化**：双臂 JS 语法全过且零外部素材链接；实验组手感信号从 `2` 项翻倍至 `4` 项（新增 `hitstop` 与 `particles`），并全面补齐稳态 HUD 抗震隔离、`0.2s` 输入缓冲防吞键、局部接触印记、`[M]` 静音控制与 `prefers-reduced-motion` 实时降级。

```json
{
  "category": "gamedev",
  "baseline": {
    "totalChars": 30266,
    "jsChars": 28051,
    "jsSyntaxOk": true,
    "externalAssetLinkCount": 0,
    "juiceSignalCount": 2,
    "juiceSignals": ["webaudio", "screen-shake"],
    "hasReducedMotion": false,
    "hasInputBuffer": false,
    "hasContactMarks": false,
    "hasMuteControl": false
  },
  "candidate": {
    "totalChars": 47927,
    "jsChars": 46652,
    "jsSyntaxOk": true,
    "externalAssetLinkCount": 0,
    "juiceSignalCount": 4,
    "juiceSignals": ["webaudio", "hitstop", "screen-shake", "particles"],
    "hasReducedMotion": true,
    "hasInputBuffer": true,
    "hasContactMarks": true,
    "hasMuteControl": true
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 3.0 | 3.0 | +0.0 |
| 痛点改善度（3） | 1.0 | 3.0 | +2.0 |
| 信噪比与质感（2） | 1.5 | 2.0 | +0.5 |
| 无副作用与克制度（2） | 1.5 | 1.5 | +0.0 |
| **总分（10）** | **7.0** | **9.5** | **+2.5** |

### 盲评核心差异证据
1. **稳态 HUD 与镜头震动彻底隔离（`pain 1.0 → 3.0`）**：对照组把 `drawHUD()` 放在 `state.shake` 偏移矩阵内部，导致坍塌时连顶部得分与天平一起抖动；实验组划出独立 `58px` 顶部 HUD 区域并用 `ctx.clip()` 将震屏严格限制在主场景安全框内，HUD 全程纹丝不动。
2. **四阶段核心动词反馈与不吞键顿帧**：实验组完整实现接受输入即时脉冲环与音效（`acceptFlash`）、着陆接触印记/凹痕闪光/箱体挤压与弹簧阻尼下沉、决定性事件（配平 `0.065s` / 坍塌 `0.09s`）期间表现层 `hitstop` 照常消费 `0.2s` 输入缓冲不吞键，以及抓空/漏接/落空的明确声画惩罚与近限（`>=8t`）双音告警；对照组无 `hitstop`、无输入缓冲、无接触印记且抓空完全静默。
3. **音频层次、无障碍与防裁切视口**：实验组采用振荡器 + 滤波噪声多层合成音频、支持 `[M]` 静音键与 `prefers-reduced-motion` 实时监听，就地提示 2 次操作后自动淡出，且 `#stage` 使用 `min(100vw, 100vh*1.6)` 双维防裁切；对照组在矮视口下存在纵向裁切风险且底部常驻两行规则说明。
