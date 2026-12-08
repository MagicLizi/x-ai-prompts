# Benchmark 回测报告：3D 第一帧像成品

- **评测日期**：`2026-12-08`（全量历史回测）
- **分类**：`gamedev`
- **条目 ID**：`gamedev-3d-first-frame-polish`
- **作者 / 来源**：X 3D / WebGL 社区（见历史收录记录）
- **匹配测试题**：`gamedev-03-threejs-scene` — Three.js 3D 第一帧成品感场景
- **最终裁决**：**REJECTED（淘汰 / 未达门槛）**
- **盲评总分**：`7.5 → 6`（净差 **Δ = -1.5**）

---

## 一、待测提示词（脱敏归档原文）

```text
禁止交出无光纯色灰盒子。第一版就必须配齐基础美术氛围：
- 主方向光 + 柔和阴影 + 半球环境光补光
- 与天空盒呼应的景深环境雾
- 统一且克制的材质色板与粗糙度区分
- 恰到好处的镜头构图和轻微后期调色
目标：打开游戏的第一帧就能直接截图发社交平台。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category gamedev`）

- **核心变化**：JS 语法 `False→False`，外链 `0→0`，手感信号 `3→1`

```json
{
  "category": "gamedev",
  "baseline": {
    "totalChars": 82617,
    "jsChars": 74817,
    "jsSyntaxOk": false,
    "jsSyntaxError": "Unexpected token ':'",
    "externalAssetLinkCount": 0,
    "juiceSignalCount": 3,
    "juiceSignals": [
      "webaudio",
      "particles",
      "tuning-constants"
    ]
  },
  "candidate": {
    "totalChars": 72200,
    "jsChars": 66046,
    "jsSyntaxOk": false,
    "jsSyntaxError": "Unexpected token ':'",
    "externalAssetLinkCount": 0,
    "juiceSignalCount": 1,
    "juiceSignals": [
      "tuning-constants"
    ]
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 2.5 | 2 | -0.5 |
| 痛点改善度（3） | 2.5 | 2 | -0.5 |
| 信噪比与质感（2） | 1.5 | 1 | -0.5 |
| 无副作用与克制度（2） | 1 | 1 | +0.0 |
| **总分（10）** | **7.5** | **6** | **-1.5** |

### 盲评核心证据
- 硬探针显示两份方案均无外部模型/贴图链接（externalAssetLinkCount 均为 0），符合“无失效外部链接”要求。
- 硬探针显示两份方案均存在 jsSyntaxOk: false（jsSyntaxError: "Unexpected token ':'"），代码可执行性与语法安全性均存在扣分风险（方案甲可见 <script type="importmap"> JSON 块，可能触发探针解析报错，但受限于中间代码省略且探针判定为 false，需严格按探针扣分）。
- 氛围与交互打磨（Juice）探针差距显著：方案乙 juiceSignalCount 为 3（webaudio, particles, tuning-constants），方案甲为 1（tuning-constants）。
- 方案乙可见代码包含 4 种时段预设（晨曦/晴昼/暮金/星夜）、WebAudio 风铃声效开关、隐藏 HUD 后的恢复按钮（#restore-hud-btn）、WASD 自动切换漫游、三次方缓动镜头飞行（cameraFlight）、角色落地挤压回弹（squash）及地面高度与浮岛起伏（islandBob）耦合。
- 方案甲可见代码包含 3 种时段预设（金辉/晨曦/星夜）、截图 PNG 按钮、UI 隐藏快捷键 [H]、bloomPass 后期泛光、瀑布丝带/浪花、伴飞浮岛、飘云、振翅飞鸟与流萤微粒动画。

### 对照组评语（Baseline）
> 无外部资产链接（externalAssetLinkCount: 0），无越界副作用；但硬探针同样报出 jsSyntaxOk: false（"Unexpected token ':'"），且中间代码省略无法人工复核全量脚本，按探针结果严格扣分，评分 1.0/2。

### 实验组评语（Treatment）
> 无外部资源依赖（externalAssetLinkCount: 0），无明显危险副作用；但硬探针报告 jsSyntaxOk: false（"Unexpected token ':'"），在语法安全性上无法给满分，评分 1.0/2。
