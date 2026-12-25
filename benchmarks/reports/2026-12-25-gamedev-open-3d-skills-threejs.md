# Benchmark 实测报告：纯代码 Three.js 建筑级 3D 场景硬约束（`Moh4696/open-3d-skills` · `threejs-scene`）

- **评测日期**：`2026-12-25`
- **分类**：`gamedev`
- **条目 ID**：`gamedev-open-3d-skills-threejs`
- **作者 / 来源**：`Moh4696/open-3d-skills`（842+ Star，MIT，`skills/threejs-scene/SKILL.md`：https://github.com/Moh4696/open-3d-skills ），经 X 3D 游戏资产热帖 `@heynexushq` 推荐（118 赞 / 225 收藏 / 1.1 万浏览：https://x.com/heynexushq/status/2136173697773789239 ）
- **匹配测试题**：`gamedev-20261225-threejs-lighthouse`（100% 合成脱敏题：单文件 HTML5 + Three.js `three@0.169.0` ES Module `importmap` 交互式 3D 海边灯塔与石砌码头微缩场景，零外部图片/贴图/GLB/音频外链，含清晨/落日黄金时刻/夜晚 3 种光照预设、全景/低角仰视/俯瞰 3 个视角预设、轨道控制、旋转灯塔光束与海面微动）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`6.0 → 10.0`（净差 **Δ = +4.0**）

---

## 一、待测提示词（自然中文直用版）

```text
你正在用纯代码 Three.js 构建一个建筑模型级实时 3D 场景（零外部模型/贴图文件）。严守以下硬约束：
1. 先定真实米制比例常量：在脚本顶部集中声明以米为单位的尺寸常量（塔高、基座半径、码头长宽、栏杆间距、台阶高度等），绝不凭感觉猜玩具比例；重复构件（如护栏柱、石墩、窗户、礁石）按“同类型一次建模 + InstancedMesh 批量实例化”控住 Draw Call，圆形件（塔身/灯罩/灯柱）用 LatheGeometry，材质纹理用固定随机种子的 Canvas 程序化绘制（石纹、木板、海面法线/色彩、砖纹），确保零外链且每次加载一致。
2. 物理级光照与色彩管理：开启 `ACESFilmicToneMapping` 并按光照预设匹配 exposure（0.6～1.0），像素比封顶 `Math.min(window.devicePixelRatio, 2)`；单主太阳方向光在黄金时刻采用低角度（5°～10°）拉出修长阴影，阴影相机视锥紧贴主体并设合理 `normalBias` 防阴影粉刺与漂浮；夜晚将太阳强度压至 ~0.15，靠窗户/灯塔自发光 + 少量物理衰减点光源（`decay: 2`）撑起氛围，强度为 0 的灯必须设 `visible = false` 省掉无效阴影通道；细小、远处或平坦物体关闭 `castShadow`。
3. 镜头语言与克制相机：使用长焦克制视野（FOV = 38°），限制 `OrbitControls` 的 `maxPolarAngle` 略低于地平线、设好合理 min/maxDistance 并开启阻尼；3 个具名视角预设切换时采用中段微微抬升的缓动弧线飞行（而非直线穿模插值）；响应 `prefers-reduced-motion`（直接瞬切并暂停自动动态）。
4. 接地与防伪影自检：所有构件严丝合缝贴合基座或海面（零悬空、零下陷），共面贴花/标线偏移 1～2cm 杜绝 Z-fighting；统一管理时间推进并在窗口尺寸变化时正确适配窄屏垂直 FOV。
```

---

## 二、硬探针客观对比（ESM `node --check` 语法校验 + Three.js 架构专项探针）

- **核心变化**：双臂 ES Module `<script type="module">` 语法 `node --check` 全部通过且外部资源外链均为 `0`；实验组一次性落齐 **11 组 `InstancedMesh`**（对比 `0`）、**5 处 `LatheGeometry`**（对比 `0`）、**`PMREMGenerator` 天空环境反射贴图**、`shadow.normalBias`、长焦 `FOV = 38°` + 窄屏垂直 FOV 自适应、物理衰减 `decay: 2` + 零强度光源自动 `visible = false`、`prefers-reduced-motion` 降级与 `0.016m` 防 Z-fighting 共面抬升，同时消除对照组每帧重算 96×96 海面全量顶点法线的 CPU 浪费。

```json
{
  "category": "gamedev",
  "baseline": {
    "esmSyntaxOk": true,
    "externalAssetLinks": 0,
    "usesMetricConstants": false,
    "instancedMeshCount": 0,
    "usesLatheGeometry": false,
    "usesPMREM": false,
    "usesNormalBias": false,
    "fov": "46",
    "usesAdaptiveNarrowFov": false,
    "usesDecay2": false,
    "hidesZeroLight": false,
    "usesReducedMotion": false
  },
  "candidate": {
    "esmSyntaxOk": true,
    "externalAssetLinks": 0,
    "usesMetricConstants": true,
    "instancedMeshCount": 11,
    "usesLatheGeometry": true,
    "usesPMREM": true,
    "usesNormalBias": true,
    "fov": "38 (METRIC.BASE_FOV)",
    "usesAdaptiveNarrowFov": true,
    "usesDecay2": true,
    "hidesZeroLight": true,
    "usesReducedMotion": true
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
| 无副作用与克制度（2） | 1.0 | 2.0 | +1.0 |
| **总分（10）** | **6.0** | **10.0** | **+4.0** |

### 盲评核心差异证据
1. **比例、接地与防穿模（痛点 +2.0）**：实验组顶部集中声明 1:1 `METRIC` 常量（码头 28m/入水深 1.8m 防悬空、9 级 `0.172m × 0.34m` 人体台阶、共面标线抬高 `0.016m` 防 Z-fighting、防落水动态 `maxPolarAngle` 与中段抬升弧线飞行）；对照组尺度经验化且视角切换为直线插值。
2. **合批渲染与车削精度（质感 +1.0）**：实验组用 11 组 `InstancedMesh` 合批台阶、窗棂、压顶石、栏杆柱、系船柱、木桩与 44 块玄武岩礁石，并用 5 处 `LatheGeometry` 车削基座、收分塔身、铜穹顶、菲涅耳透镜与系船柱；对照组为 0 实例化与 0 车削几何。
3. **物理光照与运行性能（克制 +1.0）**：实验组通过 `PMREMGenerator` 从程序化天空生成实时环境反射，落日 7.2° 仰角 + `normalBias = 0.038` + 夜晚主光 0.15 + 物理 `decay: 2`，零强度灯自动 `visible = false`、小物体关闭 `castShadow` 且水面通过无缝周期正弦法线贴图偏移驱动，完整支持 `prefers-reduced-motion`；对照组缺少 PMREM、`normalBias` 与减弱动态降级，且每帧对 96×96 海面重算全量顶点法线增加 CPU 负载。
