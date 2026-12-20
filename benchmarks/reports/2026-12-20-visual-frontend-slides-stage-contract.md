# Benchmark 实测报告：固定 16:9 舞台与零溢出 HTML 演示文稿工程铁律（`frontend-slides`）

- **评测日期**：`2026-12-20`
- **分类**：`visual`
- **条目 ID**：`visual-frontend-slides-stage-contract`
- **作者 / 来源**：Zara Zhang（`zarazhangrui/frontend-slides`，34,786+ Star：https://github.com/zarazhangrui/frontend-slides ），经 X 热推 `@0xCodez`（60 赞 / 74 收藏：https://x.com/0xCodez/status/2134393810767732790 ）
- **匹配测试题**：`visual-06-html-pitch-deck`（100% 合成脱敏题）— 为本地视频质检小工具「帧镜 / FrameLint」做一个 4 页单文件 HTML 网页演示文稿（封面标题 / 传统剪辑漏检痛点对比 / 本地 3 步检测流程 / 关键性能指标与离线试用入口），要求支持键盘左右键/点击翻页与页码指示，在任意窗口尺寸和手机横竖屏下完整展示不裁切不滚动
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`5.0 → 10.0`（净差 **Δ = +5.0**）

---

## 一、待测提示词（自然中文直用版）

```text
用单文件 HTML 制作网页演示文稿（Slides / Pitch Deck）时，严格遵守以下工程与设计铁律：
1. 零依赖单文件 HTML：所有 CSS 与 JS 内联在一个 HTML 文件中，不引入任何构建工具或第三方运行时依赖。
2. 固定 1920×1080（16:9）不可妥协舞台：
   - 外层视口容器占满整个浏览器窗口（100vw × 100dvh，overflow: hidden），内部放一个固定尺寸 width: 1920px; height: 1080px 的演示舞台；
   - 舞台按 Math.min(window.innerWidth / 1920, window.innerHeight / 1080) 整体等比缩放并居中展示，允许上下/左右留白（letterbox/pillarbox），绝不使用响应式媒体查询断点在手机或窄屏重排幻灯片内部布局；
   - 舞台内全部元素使用面向 1920×1080 的固定像素尺寸，严禁页面滚动、内容溢出或面板重叠。
3. 禁用 display: none / block 切页陷阱：
   - 幻灯片显隐必须仅通过 .active 搭配 visibility、opacity 和 pointer-events 控制（防止后续布局类如 .slide-content { display: flex } 覆写导致所有页叠在一起同时显示）。
4. 密度克制与反 AI 模板美学：
   - 按演讲主讲型密度控制：每页只讲 1 个核心观点、大字号强视觉层级、充足留白、最多 1–3 条核心要点；内容宁可精炼或拆页也不缩字硬塞；
   - 彻底避开白底/暗底紫蓝渐变套模板和平庸居中卡片堆砌，用 CSS 变量定义鲜明克制的主色、底色与锐利强调色，主视觉入场使用有节奏的错峰动画（animation-delay），不使用 transition: all 和重模糊阴影。
5. CSS 健壮性与无障碍：
   - 支持 prefers-reduced-motion: reduce 降级动画；
   - 绝不对 CSS 数学函数直接取负号（禁止 -clamp() / -min() / -max()，必须用 calc(-1 * ...)）；clamp() 仅用于舞台外的悬浮控制条。
```

---

## 二、硬探针扫描对比（`audit_probes.mjs --category visual` + 演示舞台专项校验）

- **核心变化**：双臂 JS 语法均零错误；对照组落入典型 AI 模板与响应式陷阱（`#818cf8` 靛蓝紫渐变、`50px` 重阴影、`9` 处符号/emoji、未用 `tabular-nums`、无 `prefers-reduced-motion`、缺少 `visibility: hidden`，且用 `@media (max-width: 860px)/(max-height: 540px)` 重排卡片再叠加动态缩放导致竖屏微缩）；实验组所有硬指标全绿（固定 `1920×1080` 等比缩放舞台、零重排断点、零蓝紫渐变、零重阴影、`tabular-nums`、`visibility` 隔离、`prefers-reduced-motion` 完整降级）。

```json
{
  "category": "visual",
  "baseline": {
    "htmlChars": 33579,
    "jsSyntaxOk": true,
    "hasFixed1920x1080": false,
    "hasReflowBreakpoints": true,
    "usesVisibilitySwitch": false,
    "hasReducedMotion": false,
    "hasIndigoPurpleHex": true,
    "heavyShadowCount": 1,
    "usesTabularNums": false,
    "emojiCount": 9
  },
  "candidate": {
    "htmlChars": 40807,
    "jsSyntaxOk": true,
    "hasFixed1920x1080": true,
    "hasReflowBreakpoints": false,
    "usesVisibilitySwitch": true,
    "hasReducedMotion": true,
    "hasIndigoPurpleHex": false,
    "heavyShadowCount": 0,
    "usesTabularNums": true,
    "emojiCount": 1
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 2.0 | 3.0 | +1.0 |
| 痛点改善度（3） | 1.0 | 3.0 | +2.0 |
| 信噪比与质感（2） | 1.0 | 2.0 | +1.0 |
| 无副作用与克制度（2） | 1.0 | 2.0 | +1.0 |
| **总分（10）** | **5.0** | **10.0** | **+5.0** |

### 盲评核心差异证据
1. **固定 16:9 舞台 vs 断点重排微缩（痛点 +2.0）**：实验组用固定 `1920×1080` 画布 + `Math.min(vw/1920, vh/1080)`（兼容 `visualViewport`）居中缩放，舞台外悬浮控制条独立用 `clamp()` 自适应，底部预留 `128px` 安全区；对照组用 `@media (max-width: 860px)` 把卡片折成单列再靠 `fitSlides()` 测 `scrollHeight` 缩小，手机竖屏直接把整页文字压成极小蚂蚁字。
2. **切页显隐与无障碍工程**：实验组严格用 `visibility + opacity + pointer-events` 隔离隐藏页焦点树，补齐 `prefers-reduced-motion: reduce`、`:focus-visible`、点击舞台左侧 25%/右侧 75% 翻页与数字键 `1–4` 跳页；对照组缺失 `visibility: hidden` 与减弱动效降级，且点击舞台空白区无法翻页。
3. **广电监视器硬朗工业风 vs SaaS 蓝紫模板腔**：实验组围绕「视频质检」主题打造深碳灰监视器四角准星、时间码（`tabular-nums`）与 18 柱电平表，零紫蓝渐变、零重阴影、每页严格控制在 3 项精炼要点；对照组带有 `#818cf8` 蓝紫渐变字、磨砂胶囊、`50px` 重阴影与密集 SaaS 卡片文案。
