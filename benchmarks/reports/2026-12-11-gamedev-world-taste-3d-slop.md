# Benchmark 实测报告：Three.js 3D 世界美术导演与反塑料清单（world-taste）

- **评测日期**：`2026-12-11`
- **分类**：`gamedev`
- **条目 ID**：`gamedev-world-taste-3d-slop`
- **作者 / 来源**：Prasenjit Nayak（`@prasenx` / `StarKnightt/world-taste`，272+ Star，https://github.com/StarKnightt/world-taste ）与 `@0xReso`（X 推文，4 个反塑料美术风格 Skill 合集：https://x.com/0xReso/status/2130344597134201086 ）
- **匹配测试题**：`gamedev-06-threejs-coastal-island`（合成脱敏题）— 单文件经典非 module `<script>` Three.js 3D 可环视黄昏海岸灯塔小岛（起伏草坡、礁石、木栈道、红白灯塔与海浪，支持鼠标拖拽环视与滚轮缩放，零外部图片/模型/音频文件，全部几何与材质程序化生成）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`7.5 → 9.5`（净差 **Δ = +2.0**）

---

## 一、待测提示词（自然中文直用版）

```text
构建 3D 浏览器场景时，按“2 秒内看起来像真实时刻的真实地点，而不是技术 Demo”的美术导演标准执行：
1. 单一美术方向与白天优先：全场景锁定唯一时间与天气方向（禁止把黄昏海岸和赛博霓虹混搭），优先明亮清晰的日照/黄昏光而非黑漆漆的夜景；代码顶部声明唯一美术方向、视角高度（贴地/人眼/低空）与真实感/密度/生命力三项定调参数。
2. 光影与空气透视（反塑料清单）：必须有明确的太阳主光方向与高反差明暗；禁止把环境光（AmbientLight）拉高来“救黑”导致画面发灰发平，改用半球光（HemisphereLight）让阴影带天空冷色调；远景必须叠加随距离衰减的空气透视雾（FogExp2），拉出近实远虚。
3. 材质、摆放与生命感：不同材质必须拉开粗糙度差距（水面低粗糙高反光与岸线深浅渐变、岩石粗糙哑光、草木分出至少 3 种明暗色阶而非整片同一种绿）；所有物体必须严格贴合地形高度，严禁悬空、穿插或呈规则网格排布；镜头前景数米内必须有遮挡物或锚点道具（禁止空前景）；风吹草木/水波/飞鸟等动态必须错开相位，严禁齐步同步摇摆。
4. 纯净首帧：首帧默认直接落到最具截图张力的 Hero Shot 视角，画面中禁止堆放调试面板、FPS 计数器、坐标轴辅助线或遮挡视野的笨重 HUD。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category gamedev` + 3D 美术专项检查）

- **核心变化**：双臂 `jsSyntaxOk: true` 且 `externalAssetLinkCount: 0`；实验组彻底清零首帧 HUD 遮挡（`true→false`）与多余方向补光（`true→false`），在片元着色器内联与 JS 同源的 `terrainHeightGLSL` 实现逐像素水深岸线渐变与拍岸白沫（`false→true`），草丛实例数提升至 `2600` 簇并精简 24% 代码体量（`64,184 → 48,452` 字符）。

```json
{
  "category": "gamedev",
  "baseline": {
    "totalChars": 64184,
    "jsChars": 60631,
    "jsSyntaxOk": true,
    "externalAssetLinkCount": 0,
    "hasHudOverlay": true,
    "hasExtraFillLight": true,
    "hasSharedGlslTerrainWater": false,
    "grassCount": 1100
  },
  "candidate": {
    "totalChars": 48452,
    "jsChars": 47708,
    "jsSyntaxOk": true,
    "externalAssetLinkCount": 0,
    "hasHudOverlay": false,
    "hasExtraFillLight": false,
    "hasSharedGlslTerrainWater": true,
    "grassCount": 2600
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
1. **彻底消除 3D 技术 Demo 塑料感**：对照组在首帧固定叠放了左上角标题 HUD 和底部磨砂按钮栏、额外加了冷色 `fillLight` 与两盏强度 `140` 的 `SpotLight` 削弱黄昏单一光向反差，且将水深与波浪法线放在约 `3.25m` 一格的顶点着色器插值导致岸线粗糙；实验组严格执行单一暖金斜阳 + 冷蓝 `HemisphereLight` + `FogExp2`，首帧全画布零 HUD 并落在贴近木栈道、系缆木桩与前景高草的 Hero Shot 构图。
2. **着色器与防穿地工程细节扎实**：实验组在片元着色器中内联与 JS 同源的 `terrainHeightGLSL` 计算逐像素水深渐变、双层噪声碎金高光与贴岸白沫，区分干/湿礁石粗糙度（`0.93` vs `0.58`），并加入 `terrainHeight + 1.25` 相机防穿地约束（唯一可补强点是未带 `THREE` 离线兜底提示与双指捏合缩放）。
