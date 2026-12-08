# Benchmark 回测报告：程序化实时算光像素风

- **评测日期**：`2026-12-08`（全量历史回测）
- **分类**：`gamedev`
- **条目 ID**：`gamedev-pixelcore-deferred-lighting`
- **作者 / 来源**：@xikhar（https://github.com/xikhar/pixelcore）
- **匹配测试题**：`gamedev-02-pixel-platformer` — 单文件像素风 2D 跳跃原型（像素锁格与手感）
- **最终裁决**：**REJECTED（淘汰 / 未达门槛）**
- **盲评总分**：`9 → 6.5`（净差 **Δ = -2.5**）

---

## 一、待测提示词（脱敏归档原文）

```text
不要靠静态手绘贴图或死板的精灵图来拼像素画面，也不要把光影直接画死在颜色里。把每一帧拆成独立的程序化原语组合来实时渲染：
1. 景深平面（Planes）：按远近分层，分别控制视差滚动速度、明暗范围、空气雾浓度和细节密度；
2. 表面拆三层：把每个物体拆成独立的剪影形状（Shape）、表面法线与凹凸朝向（Form）以及材质属性（哑光/反光/透光/自发光）；
3. 实时 2D 光照算子：由着色器统一计算主光、补光、点光源、投射阴影、接触阴影、反射与辉光；
4. 统一色板吸附：在所有实时光影计算完成后，把最终像素统一吸附回一套克制、统一的复古色板，并给可动部件加上独立的程序化运动算子（风摆、呼吸、水波等）。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category gamedev`）

- **核心变化**：JS 语法 `True→True`，外链 `0→0`，手感信号 `6→4`

```json
{
  "category": "gamedev",
  "baseline": {
    "totalChars": 22106,
    "jsChars": 20294,
    "jsSyntaxOk": true,
    "jsSyntaxError": null,
    "externalAssetLinkCount": 0,
    "juiceSignalCount": 6,
    "juiceSignals": [
      "webaudio",
      "screen-shake",
      "particles",
      "coyote-or-buffer",
      "pixel-lock",
      "tuning-constants"
    ]
  },
  "candidate": {
    "totalChars": 58832,
    "jsChars": 57595,
    "jsSyntaxOk": true,
    "jsSyntaxError": null,
    "externalAssetLinkCount": 0,
    "juiceSignalCount": 4,
    "juiceSignals": [
      "screen-shake",
      "particles",
      "coyote-or-buffer",
      "pixel-lock"
    ]
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 2.5 | 2.5 | +0.0 |
| 痛点改善度（3） | 2.5 | 2 | -0.5 |
| 信噪比与质感（2） | 2 | 1 | -1.0 |
| 无副作用与克制度（2） | 2 | 1 | -1.0 |
| **总分（10）** | **9** | **6.5** | **-2.5** |

### 盲评核心证据
- 硬探针对比：方案乙 juiceSignalCount=6（含 webaudio、screen-shake、particles、coyote-or-buffer、pixel-lock、tuning-constants），方案甲 juiceSignalCount=4（缺少 webaudio 与 tuning-constants）。
- 体积与工程复杂度对比：方案甲 totalChars=58832（jsChars=57595），采用多 Pass WebGL2 延迟渲染管线（Albedo/NormalDepth/Material G-Buffer）实现简单 3 平台跳跃原型，存在明显过度工程；方案乙 totalChars=22106（jsChars=20294），使用原生 2D Canvas，结构紧凑且信噪比高。
- 缩放与像素锁：两方案均采用 320x180 逻辑分辨率并设置 image-rendering: pixelated 与像素对齐；方案甲未显式设置整数倍 CSS 宽高（width: min(96vw, calc(96vh * 16 / 9))），方案乙默认宽度 960px（3 倍整数缩放）且显式设置 ctx.imageSmoothingEnabled = false（仅窄屏回退 94vw）。
- 手感与物理步进：方案乙定义了清晰的物理常量（GRAVITY/JUMP_VEL/MOVE_SPEED/ACCEL/DECEL/COYOTE_MAX=0.09/BUFFER_MAX=0.10）并采用 60Hz 固定时间步长（FIXED_DT=1/60）；方案甲采用可变 dt（Math.min(..., 0.033)）。
- 安全性与语法：两方案 jsSyntaxOk 均为 true，jsSyntaxError 均为 null，externalAssetLinkCount 均为 0。
- 输出格式：方案甲直接输出纯 HTML；方案乙外层带有 ```html 代码块包裹，略有格式瑕疵。

### 对照组评语（Baseline）
> 方案乙紧扣 HTML5 2D Canvas 像素风横版跳跃原型需求，零外链且语法无误，代码约 22KB 结构清晰。显式关闭 imageSmoothingEnabled 并以 960px（320x180 的 3 倍）及像素点阵字体保证像素锐利；具备完整调参常量（COYOTE_MAX/BUFFER_MAX/ACCEL/DECEL 等）、60Hz 固定物理步长、WebAudio 8-bit 音效、粒子与震屏等全部 6 项 juice 信号，无过度工程。仅窄屏回退 94vw 非严格整数倍缩放及输出带 markdown 代码块包裹为轻微扣分项。

### 实验组评语（Treatment）
> 方案甲以 320x180 分辨率实现单文件可玩原型，零外链且 JS 语法无误，直接输出纯 HTML，包含 18 色统一色板、像素锁、土狼/预输入、震屏与粒子反馈（4 项 juice 信号）。但为简单 3 平台跳跃原型引入近 59KB 的 WebGL2 多 Pass 延迟渲染管线属于严重过度工程；缺少清晰物理调参常量与 WebAudio 音效，采用可变 dt 物理步进，且 CSS 宽高按 96vw/96vh 连续拉伸，破坏了严格整数倍像素缩放要求。
