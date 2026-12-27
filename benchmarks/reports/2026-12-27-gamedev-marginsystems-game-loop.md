# Benchmark 实测报告：固定步长与视渲染解耦防抖动契约（`marginsystems/threejs-game-rendering` · `threejs-game-loop`）

- **评测日期**：`2026-12-27`
- **分类**：`gamedev`
- **条目 ID**：`gamedev-marginsystems-game-loop`
- **作者 / 来源**：`marginsystems/threejs-game-rendering`（MIT 开源 12 技能 Three.js 游戏渲染与循环套件 `skills/threejs-game-loop/SKILL.md`：https://github.com/marginsystems/threejs-game-rendering ），经 X 推荐 `@shmidtqq`（123 赞 / 126 收藏 / 1.9 万浏览：https://x.com/shmidtqq/status/2136879390483247346 ）
- **匹配测试题**：`gamedev-20261227-fixed-tick-interpolation`（100% 合成脱敏题：单文件零外链 HTML5 Canvas 极简俯视角漂移赛车原型，支持 WASD/手刹漂移、平滑跟随镜头、R 瞬移重开，要求稳定适配 30/60/120/144Hz、切后台不飞出赛道、跨 ±180° 不抽搐、R 重开零拖影且核心模拟清晰可读）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`7.5 → 9.5`（净差 **Δ = +2.0**）

---

## 一、待测提示词（自然中文直用版）

```text
编写浏览器实时游戏循环（无论 3D Three.js 还是 2D Canvas）时，严格遵守「固定物理步长 + 渲染插值解耦」铁律，根治不同刷新率速度飘移、切屏卡顿雪崩与跟随相机抖动：

1. 纯模拟解耦与单一时钟所有权：
   - 将游戏核心规则与物理步进封装在完全独立于渲染引擎和 DOM 的纯模拟对象/模块中；
   - 由唯一的帧回调统一掌控时钟换算、输入采样与画面呈现；帧间隔 `dt` 只在入口处转换为秒一次，窗口失焦/暂停恢复时必须重置时钟，绝不把切后台累积的数秒直接灌进物理循环。

2. 固定步长累加器与卡顿追赶封顶：
   - 使用 `accumulator += dt; while (accumulator >= FIXED_DT)` 推进物理；
   - 每次执行固定物理步进之前，必须按值深拷贝保存上一帧位姿（`previous` 标量快照，严禁只存对象引用）；
   - 实时本地游玩必须对单帧最大追赶步数封顶（如最多追 8~12 步后清零或截断累加器），防止掉帧引发死亡螺旋。

3. 渲染与相机共享同一插值目标（零步帧也渲染）：
   - 渲染阶段计算插值系数 `alpha = accumulator / FIXED_DT`，实体网格与跟随相机必须读取同一份插值结果（即便当前帧走了 0 次物理步进也要按 `alpha` 平滑渲染）；
   - 严禁将插值后的显示位姿写回物理状态；
   - 旋转角插值必须做最短路径角差包裹（`wrapAngle(curr - prev)`），防止跨越 `±π`（如 +179° 到 -179°）时反向狂转一圈；
   - 实体瞬移或重生（Respawn）时，必须同步重置 `previous` 与 `current` 两份位姿并瞬切相机，严禁跨重生点插值拉丝。

4. 内置可运行的确定性假时钟自检（Check）：
   - 提供可独立调用的纯模拟步进与采样验证函数：从空累加器推进 `2.5` 个固定步长、再推进 `0.25` 个固定步长，应精确触发 2 次物理更新并产出 `alpha = 0.5` 与 `0.75` 的插值采样；且 `+179°` 到 `-179°` 的中点插值必须指向 `180°`（`±π`）而非 `0°`。
```

---

## 二、硬探针与无头沙箱实测（`audit_probes.mjs --category gamedev` + Node VM 实跑）

- **核心变化**：双臂 JS 语法均合法且外部素材链接为 `0`，均能在无头 Node VM 沙箱正常启动主循环；但对照组未抽离无 DOM 纯模拟工厂、缺少累加器追赶步数上限、相机更新与物理状态耦合；实验组将模拟完整封装进 `createDriftSim()`，落实 `MAX_CATCHUP_STEPS = 8` 追赶截断、车身与相机共享同一只读 `samplePose(alpha)`，且内置 `window.runDeterministicSelfCheck()` 在沙箱实跑 **5/5 确定性断言全部 PASS**。

```json
{
  "category": "gamedev",
  "baseline": {
    "jsSyntaxOk": true,
    "externalAssetLinkCount": 0,
    "runtimeBootOk": true,
    "decoupledSimFactory": false,
    "hasCatchupStepCap": false,
    "camSharesInterpolatedPose": false,
    "hasSelfCheck": false
  },
  "candidate": {
    "jsSyntaxOk": true,
    "externalAssetLinkCount": 0,
    "runtimeBootOk": true,
    "decoupledSimFactory": true,
    "hasCatchupStepCap": true,
    "camSharesInterpolatedPose": true,
    "hasSelfCheck": true,
    "selfCheckRes": {
      "passed": true,
      "details": {
        "step2_5_count": 2,
        "alpha_after_2_5": 0.5,
        "step0_25_count": 0,
        "alpha_after_2_75": 0.75,
        "midpoint_179_to_neg179_deg": -180,
        "catchup_cap_ok": true,
        "respawn_snap_ok": true
      }
    }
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
1. **纯模拟彻底解耦与假时钟可测性（痛点 +1.5）**：对照组将物理、输入 `activeKeys`、相机 `cam`、圈速与粒子直接揉在全局可变对象中，`while (accumulator >= FIXED_DT)` 缺少单帧最大追赶步数封顶，且 `drawCar`/`drawTrack` 多处混读未插值状态；实验组将核心规则独立封装为零 DOM 依赖的 `createTrackGeometry` + `createDriftSim`，落实 `MAX_CATCHUP_STEPS = 8` 追赶截断、车身与相机共享唯一只读 `sim.samplePose(alpha)`，并交付可直接脱离浏览器执行的 `runDeterministicSelfCheck()`（5 项边界断言在沙箱实测全绿）。
2. **代码分层与可读性跃升（质感 +0.5）**：实验组从纯数学、几何、模拟、自检到渲染层和单一主循环边界清晰，HUD 附带实时 `steps / alpha / ang` 与确定性自检 PASS 徽章。
3. **诚实记录微小瑕疵（克制平手）**：盲法裁判指出实验组将胎痕追加与烟尘概率放在渲染帧 `updateVisualEffects` 中，导致极端高刷（144Hz）与低刷（30Hz）下胎痕视觉留存长度略有差异，若按物理步或行驶距离生成会更完美。
