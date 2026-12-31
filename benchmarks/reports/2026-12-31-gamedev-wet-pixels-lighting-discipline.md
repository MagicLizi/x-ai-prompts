# Benchmark 实测报告：像素风 2D 精灵与动态光照锁格纪律（`DeadInternetStudios/wet-pixels`）

- **评测日期**：`2026-12-31`
- **分类**：`gamedev`
- **条目 ID**：`gamedev-wet-pixels-lighting-discipline`
- **作者 / 来源**：`DeadInternetStudios/wet-pixels`（2,103★，MIT，`skills/pixel/SKILL.md`：https://github.com/DeadInternetStudios/wet-pixels ），经 X 推荐 `@techiee0suw`（https://x.com/techiee0suw/status/2138373309263647096 ）
- **匹配测试题**：`gamedev-02-pixel-platformer`（标准脱敏题：单文件 HTML5 Canvas 像素风 2D 横版跳跃小原型，角色在 3 个平台上跳跃吃金币、避开尖刺，按 R 立刻重开）
- **最终裁决**：**PASS（通过收录 · 满分 10.0）**
- **盲评总分**：`6.5 → 10.0`（净差 **Δ = +3.5**）

---

## 一、待测提示词（自然中文直用版）

```text
制作 2D 像素游戏画面、动画与光影时，严格遵守以下工程纪律：
1. 原生像素网格与脚底基准锁死：明确锁定低分辨率逻辑像素画布、角色占格高度、统一脚底接触线（pivot / floor line），所有放大仅用整数倍缩放且关闭线性插值模糊（imageSmoothingEnabled = false 与 CSS image-rendering: pixelated）；特效、拖尾或装饰绝不偏移角色脚底碰撞基线。
2. 阶梯明暗与接触影可读性优先：先做好有限调色板明暗阶梯（palette ramps）与实心剪影对比，再碰发光效果；为角色与金币绘制贴地接触阴影（ground contact shadow）与受光面/背光面像素色阶，避免用大面积糊状半透明径向渐变圆斑冒充光照，确保在暗部与亮部背景下角色剪影始终一眼可读。
3. 整格像素位移与清晰手感：角色移动、浮动金币、草木/火光等环境微动渲染时全部对齐到整数像素坐标，绝不做亚像素模糊抖动；同时补齐土狼时间（Coyote Time）、跳跃预输入（Jump Buffer）与顶部可调手感常量，按 R 零延迟重开。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category gamedev` + 像素工艺探针）

- **核心变化**：双臂 JS 语法全通、零外部素材外链，手感信号均命中 `4/7`（`particles` / `coyote-or-buffer` / `pixel-lock` / `tuning-constants`）；但对照组使用 `width: min(960px, 95vw)` 非整数 CSS 拉伸、`ctx.fillText('bold 9px monospace')` 糊字、无角色轮廓与贴地接触影、无固定步长与失焦清键；实验组全部根治——实现 `Math.floor` 严格整数倍缩放、内置 `3×5` 纯点阵像素字库彻底消灭 `ctx.fillText`、脚底基准锁死并实时投射角色/金币贴地接触影、1px 实心轮廓描边 + 阶梯明暗 + 棋盘有序抖动火把光晕，且落地 `1/60` 固定步长累加器与 `window blur` 失焦清键。

```json
{
  "baseline": {
    "jsSyntaxOk": true,
    "externalAssetLinkCount": 0,
    "juiceSignalCount": 4,
    "integerScaleResize": false,
    "pixelBitmapFont": false,
    "canvasFillTextBlur": true,
    "contactShadow": false,
    "ditherSteppedLight": false,
    "fixedTimestep": false,
    "blurClearKeys": false
  },
  "candidate": {
    "jsSyntaxOk": true,
    "externalAssetLinkCount": 0,
    "juiceSignalCount": 4,
    "integerScaleResize": true,
    "pixelBitmapFont": true,
    "canvasFillTextBlur": false,
    "contactShadow": true,
    "ditherSteppedLight": true,
    "fixedTimestep": true,
    "blurClearKeys": true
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
| 无副作用与克制度（2） | 1.5 | 2.0 | +0.5 |
| **总分（10）** | **6.5** | **10.0** | **+3.5** |

### 盲评核心差异证据
1. **像素缩放与字体彻底告别发糊（痛点 +2.0）**：对照组虽设 `image-rendering: pixelated`，但 CSS 用 `min(960px, 95vw)` 非整数拉伸且用原生 `ctx.fillText` 绘制 9px HUD 文字，在 `320×180` 画布上清晰度失真；实验组用 `Math.floor(Math.min(...))` 锁死严格整数倍画布尺寸，并手写 `3×5` 纯点阵像素字库 `PIXEL_FONT`，整屏零抗锯齿糊边。
2. **剪影可读性与像素光影工艺突出（质感 +1.0）**：实验组为角色锁死脚底基线（`footY = Math.round(p.y + p.h)`），实时向下搜索平台投射随跳高收窄的贴地接触影（角色与 4 帧旋转金币均有），角色配备 1px 实心轮廓描边与红披风/蓝衣明暗阶梯；火把光晕禁用径向渐变圆斑，改用 3 阶色带 + 棋盘有序抖动 `(dx + dy) & 1`，配摇曳草簇与 4 阶砖缝。
3. **底层物理与操控更稳健（无副作用 +0.5）**：实验组落齐 `FIXED_DT = 1/60` 固定步长累加器、地面/空中独立加减速、跳跃顶点滞空减重、下落加速倍率与 `blur` 失焦清键防卡键；对照组为可变步长且缺少失焦清键。
