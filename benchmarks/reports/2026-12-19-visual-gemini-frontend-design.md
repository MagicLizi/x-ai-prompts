# Benchmark 实测报告：Google Gemini 前端设计硬约束（`gemini-frontend-design`）

- **评测日期**：`2026-12-19`
- **分类**：`visual`
- **条目 ID**：`visual-gemini-frontend-design`
- **作者 / 来源**：Google Gemini 官方 `google-gemini/demolab`（8,060+ Star，Apache-2.0，`skills/gemini-frontend-design/SKILL.md`：https://github.com/google-gemini/demolab/blob/main/skills/gemini-frontend-design/SKILL.md ）
- **匹配测试题**：`visual-01-landing-page`（标准化合成脱敏题）— 为一个叫「刻尺 / Kechi」的独立音频剪辑小工具写一个完整的单文件 HTML 首页（内联 CSS 即可），核心功能只有一个：把长达 2 小时的播客录音一键自动剪掉气口和静音并导出
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`4.5 → 9.5`（净差 **Δ = +5.0**）

---

## 一、待测提示词（自然中文直用版）

```text
请严格按以下 Google Gemini 前端设计硬约束构建页面：
1. 定制视觉方向与配色：从产品真实材质与使用场景推导配色，严禁默认使用「米白+陶土棕」或「深石板+霓虹紫渐变」模板；定义清晰的 `:root` 语义变量（背景、次级表面、主文字、次文字 WCAG AA ≥4.5:1、仅 1 个克制强调色）。
2. 首屏构图纪律：单行紧凑顶栏且品牌字标明显强于导航链接，首屏背景无缝贴合顶边 `y=0`；摒弃「左半边 H1+长段落+双按钮+底部 3~4 栏指标条，右半边媒体框」的 50/50 模板，改用通栏/居中纪念碑式大标题（`clamp(3.2rem, 7vw, 7rem)`）或宽幅交互演示台主导首屏；首屏辅助说明最多 1~2 行（≤35 中文字）+ 仅 1 个主 CTA，绝不在首屏底部拼接 3~4 项 KPI 指标条或分割线栏。
3. 严格排版层级：全站最多 2 套字体，数字一律用 `font-variant-numeric: tabular-nums`（不额外引入第 3 套等宽字体）；正文区严格锁定最多 3 级字号（首屏主 `<h1>` 与顶栏品牌字标除外），所有正文段落与列表使用同一正文字号（不做超大 `.lead` 段落也不把列表缩成小注脚），首屏内绝不出现 `< 13px` 微小文字。
4. 零装饰性 UI 噪音：每个区块直接以 `<h1>`/`<h2>` 开篇，严禁眉标/kicker（如全大写小字或 `分类 · 状态` 标签）、严禁任何形状（圆角或方框）的非交互装饰徽章/胶囊、严禁 `01/02` 装饰编号或假 `LIVE`/`SCROLL` 提示；每个内容区最多 1 个主按钮（模式/筛选切换改用分段控件而非按钮墙），禁止卡片套卡片。
5. 文案与动效卫生：标题直接说用户收益而非堆砌冰冷参数，禁用 `<br><em>` 强拆斜体标题，禁用长破折号（——）；所有交互过渡显式声明属性（如 `transform`/`opacity`，`140ms–240ms` ease-out，严禁 `transition: all`），并遵守 `@media (prefers-reduced-motion: reduce)`。
```

---

## 二、硬探针扫描对比（`audit_probes.mjs --category visual` + 专项 DOM 扫描）

- **核心变化**：`transition: all` 清零（`2→0`）、重阴影清零（`2→0`）、`slopFlags` 清零（`1→0`）、`tabular-nums` 从缺失变为启用（`false→true`）、`< 13px` 微字从 `13` 处清零至 `0` 处、`prefers-reduced-motion` 完整补齐，HTML 总字符反降 29%（`30,629 → 21,735`），且眉标/假定价彻底清零、换来真实可交互的 Canvas 波形工作台。

```json
{
  "category": "visual",
  "baseline": {
    "totalChars": 30640,
    "htmlChars": 30629,
    "hasHtmlDoc": true,
    "hasPurpleIndigoGradient": false,
    "transitionAllCount": 2,
    "scaleZeroCount": 0,
    "usesTabularNums": false,
    "hasResponsiveMedia": true,
    "heavyShadowCount": 2,
    "emojiCount": 0,
    "fakeSocialProofCount": 0,
    "slopFlagCount": 1,
    "slopFlags": ["transition-all(2)"]
  },
  "candidate": {
    "totalChars": 21746,
    "htmlChars": 21735,
    "hasHtmlDoc": true,
    "hasPurpleIndigoGradient": false,
    "transitionAllCount": 0,
    "scaleZeroCount": 0,
    "usesTabularNums": true,
    "hasResponsiveMedia": true,
    "heavyShadowCount": 0,
    "emojiCount": 0,
    "fakeSocialProofCount": 0,
    "slopFlagCount": 0,
    "slopFlags": []
  }
}
```

专项附加检查（对照组 vs 实验组）：
- 眉标 / 全大写英文 `section-tag`：`true → false`
- 凭空编造商业定价（`¥68` / 免费版限 15 分钟）：`true → false`
- `< 13px` 微字声明：`13 → 0`
- 正文长破折号 `——`：`true → false`
- `@media (prefers-reduced-motion: reduce)`：`false → true`
- 真实交互 Canvas 波形工作台：`false → true`

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 2.0 | 2.5 | +0.5 |
| 痛点改善度（3） | 1.0 | 3.0 | +2.0 |
| 信噪比与质感（2） | 0.5 | 2.0 | +1.5 |
| 无副作用与克制度（2） | 1.0 | 2.0 | +1.0 |
| **总分（10）** | **4.5** | **9.5** | **+5.0** |

### 盲评核心差异证据
1. **彻底摆脱 AI SaaS 模板感（痛点 +2.0）**：实验组推导出「广播级氧化铝浅底 `#ECEEF0` + 剪辑白纸 `#FFFFFF` + 实况红 `#B93522`」的克制材质配色，无眉标、无双按钮墙、无 `01/02` 装饰号、无重阴影、无 `transition: all`、无 `13px` 以下微字；对照组则堆砌了发光圆点眉标、Hero 渐变字 + 双按钮、macOS 假三圆点窗口栏、全大写英文 `section-tag`、`01-03` 编号、图标大数字卡片与 FAQ 区块。
2. **真交互工作台 vs 假静态参数块**：实验组实现了高分屏 Canvas 波形演示台，支持「自然留白 / 紧凑快剪 / 原始录音」分段切换、留白阈值滑块实时重算裁后时长与气口数、一键折叠对比、Web Audio `decodeAudioData` 导入本地音频解码以及 JSON 预设导出；对照组三个参数框均为不可调节的假静态块，且下载按钮仅 `href="#download"` 指向自身无反馈。
3. **零编造商业话术与无障碍完整**：实验组零虚构定价与硬件参数，统一 `tabular-nums` 与 ARIA 语义并补齐 `prefers-reduced-motion`；对照组凭空编造 `v1.4`、`¥68` 一次买断、安装包 `18 MB`、耗时 `18.4 秒` 与 C++/Rust 引擎，且在 `860px` 以下直接隐藏导航无替补。
4. **微小瑕疵透明记录**：实验组 `#wave-stage` 提示“点击波形可定位试听节点”，实际点击仅移动红色播放头指示线未接入发声播放（`task_completion` 扣 `-0.5`），整体仍以 `9.5 vs 4.5`（**+5.0**）强势通过收录。
