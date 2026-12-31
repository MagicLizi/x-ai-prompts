# Benchmark 实测报告：3D 浏览器游戏高质感渲染与打磨约束（`@TokenGremlin`）

- **评测日期**：`2026-12-31`
- **分类**：`gamedev`
- **条目 ID**：`gamedev-tokengremlin-3d-polish-stack`
- **作者 / 来源**：`@TokenGremlin`（X 爆款原帖 631 赞 / 1,109 收藏 / 39,014 浏览：https://x.com/TokenGremlin/status/2138359839491580193 ）
- **匹配测试题**：`gamedev-20261231-threejs-3d-arena`（100% 合成脱敏题：单文件 HTML + Three.js CDN，零外部 3D 模型/贴图/音频文件依赖，实现 3D 迷你浮空遗迹靶场游戏原型——WASD 移动、鼠标点击发射能量球击碎 3D 石柱目标、显示得分与剩余目标、按 R 立刻重开、打开即玩）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`7.0 → 9.0`（净差 **Δ = +2.0**）

---

## 一、待测提示词（自然中文直用版）

```text
构建 3D 网页游戏原型时，禁止交付“纯色塑料方块 + 裸平行光 + 静音扣分”的廉价半成品，必须落实以下硬约束：
1. 程序化 PBR 材质与磨损细节：用 Canvas 动态生成带噪点、边缘磨损、污渍与粗糙度变化的 albedo/roughness/bump 纹理，让石材、金属与能量体呈现明显质感差异，绝不让所有表面像纯色塑料。
2. 电影级光照与色彩管理：开启物理灯光、阴影映射（接触阴影）、环境光遮蔽/半球补光、场景雾效（FogExp2）与 ACESFilmicToneMapping 色调映射，让第一帧就具备明确景深与氛围层次。
3. 真实物理碎裂与打击反馈：击中目标不能只是把方块隐藏扣分，必须按物理支撑与初速度把柱体拆分为多块带重力与反弹的碎片飞散，配合短促顿帧或屏幕微震反馈。
4. 性能与空间音效：重复几何体优先使用 InstancedMesh 或共享几何体/材质以稳住 60 FPS；内置 Web Audio API 实时合成带随机音高变化和距离衰减的空间音效（发射、击碎、重开）。
```

> 注：原帖包含 11 条跨引擎 3D 游戏管线提示词（其中 Tripo/Blender/ElevenLabs/Rigify/Draco-KTX2 属外部 DCC 工具链），本轮提炼并实测了其中面向浏览器 Three.js / WebGL 单文件原型可端到端落地的 4 条核心质感与工程硬约束。

---

## 二、硬探针客观对比（`audit_probes.mjs --category gamedev` + ESM 语法校验 + 3D 渲染探针）

- **核心变化**：双臂零外部素材外链，脚本语法均 100% 合法（实验组 `<script type="module">` 经 `node --check` 零报错通过；注：`audit_probes.mjs` 默认用 CommonJS `vm.Script` 合并解析 `<script type="importmap">` JSON 块导致误报，实测 ESM 语法无误）。手感信号由 `1/7` 升至 `4/7`（新增 `hitstop` / `screen-shake` / `tuning-constants`）；实验组完整补齐 5 套可平铺 fBm 多通道 PBR 贴图（`map` + `roughnessMap` + `bumpMap` + `emissiveMap`）、`PMREMGenerator` 环境反射、3 组 `InstancedMesh` 合批（110 浮岩 + 90 微粒 + 240 动态火花池）与 HRTF 3D 空间音频引擎（`createPanner` + `updateListener`）。

```json
{
  "baseline": {
    "chars": 40575,
    "jsSyntaxOk": true,
    "externalAssetLinkCount": 0,
    "juiceSignalCount": 1,
    "roughnessMap": false,
    "bumpMap": false,
    "emissiveMap": false,
    "pmremEnvMap": false,
    "instancedMeshCount": 0,
    "spatialAudioHRTF": false,
    "hitstop": false,
    "screenShake": false
  },
  "candidate": {
    "chars": 81633,
    "esmSyntaxOk": true,
    "externalAssetLinkCount": 0,
    "juiceSignalCount": 4,
    "roughnessMap": true,
    "bumpMap": true,
    "emissiveMap": true,
    "pmremEnvMap": true,
    "instancedMeshCount": 7,
    "spatialAudioHRTF": true,
    "hitstop": true,
    "screenShake": true
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 3.0 | 3.0 | +0.0 |
| 痛点改善度（3） | 1.5 | 3.0 | +1.5 |
| 信噪比与质感（2） | 1.0 | 2.0 | +1.0 |
| 无副作用与克制度（2） | 1.5 | 1.0 | -0.5 |
| **总分（10）** | **7.0** | **9.0** | **+2.0** |

### 盲评核心差异证据
1. **程序化 PBR 与 IBL 环境反射拉开代差（痛点 +1.5，质感 +1.0）**：对照组仅用 Canvas 生成单通道颜色贴图且无 `scene.environment`，金属与石材显得偏平；实验组手写可平铺 fBm 噪点生成雕花砂岩、玄武岩、发光符文柱、拉丝青铜铜绿与能量体 5 套多通道 PBR 贴图，并以 `PMREMGenerator` 烘焙暖阳天空环境反射，再叠加 3 组 `InstancedMesh` 合批、石柱对象池复用、解析线段-圆柱防穿模、16 块三材质物理碎片跨 6 座浮岛弹跳、36ms 顿帧、衰减震屏与 HRTF 3D 空间音频（带压缩器、高空风声与 5 类随机变调音效）。
2. **诚实记录克制度扣分（无副作用 -0.5）**：实验组单文件体量膨胀至 `81.6 KB`（对照组 2 倍），启动时主线程同步逐像素计算多张 `512×512`/`256×256` fBm 纹理在低端机上存在首帧卡顿风险，且准星刻度处遗留 1 处 CSS `transition: all`。尽管如此，在核心 3D 质感与工程打磨上仍稳稳以 **+2.0** 通过收录门槛；实战使用时可按需将纹理分辨率设为 `256×256` 以兼顾首帧加载速度。
