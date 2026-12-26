# Benchmark 实测报告：8 步 UI 塑料感深度清除审计（`@Sujay__Raj` UI Slop Removal）

- **评测日期**：`2026-12-26`
- **分类**：`visual`
- **条目 ID**：`visual-sujay-ui-slop-removal`
- **作者 / 来源**：Sujay Raj（`@Sujay__Raj`，X 原帖 1,115 赞 / 81 转发 / 3,221 收藏 / 17.1 万浏览：https://x.com/Sujay__Raj/status/2136447337807429837 ）
- **匹配测试题**：`visual-02-tool-panel-motion`（标准题：单文件 HTML+CSS+原生 JS 轻量音频批处理队列面板，含 4 条任务状态、顶部筛选切换与导出设置弹窗）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`5.5 → 9.5`（净差 **Δ = +4.0**）

---

## 一、待测提示词（自然中文直用版）

```text
请严格按以下「UI 塑料感清除规范」设计与编写该界面（每个可见元素必须证明自己存在的必要）：
1. 砍掉多余文字：删除所有不影响完成任务的副标题、装饰性眉标（eyebrow）、解释段落、全大写装饰字、零填充编号（01/02）与“X，而非 Y”式营销文案；每项信息在页面只出现一次；按钮用具体动作词（如“应用导出设置”而非“提交”）；不用圆点/竖线拼凑无关信息，改用布局与间距表达关系。
2. 清除视觉噪音：禁止卡片套卡片与多层嵌套边框；用最少边框表达结构；绝不用彩色左边框做装饰；徽章（Badge）仅用于需要用户注意的异常/警告/待处理状态，普通默认状态或元数据不用彩色胶囊徽章；移除多余渐变、发光、厚重阴影、闪烁圆点和闪光（Sparkle）图标，图标仅在提升识别或触发动作时保留。
3. 布局与层级：每屏确立 1 个主视觉焦点，主任务在 14 寸笔记本首屏无需滚动即可见；按亲密性原则组织间距，把操作控件紧邻受影响内容；同级控件等高对齐；禁止选中态或悬停态通过改变字重导致布局抖动（Layout Shift）。
4. 排版与间距：收紧字号与字重层级，统一圆角与间距刻度；表格/列表中的数字（时长、百分比、大小）统一使用等宽数字对齐（tabular-nums）；消除人为制造的大块空白。
5. 交互克制：整屏尽量只留 1 个实心主按钮，明确区分主/次/危险操作；严禁弹窗套弹窗；移除拖慢交互的多余动画（禁 `transition: all`，仅做克制的状态反馈，时长 ≤ 200ms）；确保筛选、弹窗打开关闭、导出设置状态变更均可真实运行并给出清晰反馈。
6. 交付前做 5 秒自检：用户能否 5 秒看懂页面并立刻定位下一步操作？还有无任何可删减的装饰元素？如有则再次做减法，直接输出最终完整可运行 HTML。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category visual`）

- **核心变化**：`transition: all` 从 `1 → 0`，`slopFlagCount` 从 `1 → 0`，`@media` 响应式规则从无到有；同时由“外层大卡片嵌套 4 张子卡片 + 全员 999px 彩色胶囊徽章 + 圆点拼接 + 48px 厚弹窗阴影”彻底升级为单层固定列宽表格 + 仅异常/等待态低饱和徽章 + 焦点管理闭环。

```json
{
  "category": "visual",
  "baseline": {
    "htmlChars": 20727,
    "hasHtmlDoc": true,
    "hasPurpleIndigoGradient": false,
    "transitionAllCount": 1,
    "scaleZeroCount": 0,
    "usesTabularNums": true,
    "hasResponsiveMedia": false,
    "heavyShadowCount": 1,
    "slopFlagCount": 1,
    "slopFlags": ["transition-all(1)"]
  },
  "candidate": {
    "htmlChars": 20921,
    "hasHtmlDoc": true,
    "hasPurpleIndigoGradient": false,
    "transitionAllCount": 0,
    "scaleZeroCount": 0,
    "usesTabularNums": true,
    "hasResponsiveMedia": true,
    "heavyShadowCount": 1,
    "slopFlagCount": 0,
    "slopFlags": []
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 2.5 | 3.0 | +0.5 |
| 痛点改善度（3） | 1.0 | 3.0 | +2.0 |
| 信噪比与质感（2） | 1.0 | 2.0 | +1.0 |
| 无副作用与克制度（2） | 1.0 | 1.5 | +0.5 |
| **总分（10）** | **5.5** | **9.5** | **+4.0** |

### 盲评核心差异证据
1. **彻底清零卡片套卡片与全员彩色胶囊（痛点 +2.0）**：对照组在 `.panel` 内嵌套 `.task-card` 双层边框，给全部 4 种状态都套上 `999px` 彩色胶囊和状态圆点，并在标题与按钮塞入装饰 SVG 与副标题；实验组收敛为单层 `.queue-panel` 固定列宽表格，仅对需要人工关注的 `failed` 与 `queued` 使用低饱和小圆角徽章，`done`/`processing` 直接纯文本呈现。
2. **硬探针与动效克制全面胜出（克制 +0.5）**：对照组含 `transition: all 0.15s`、`0 20px 48px` 厚重弹窗阴影与缺失 `@media` 断点；实验组清零 `transition: all`，仅对具体属性做 `140ms/180ms` 过渡，弹窗阴影收敛为 `0 8px 24px` 并补齐 `720px` 响应式适配。
3. **工具信息密度与焦点闭环跃升（完成 +0.5，质感 +1.0）**：实验组以 `table-layout: fixed` 配合 `tabular-nums` 实现时长/大小/进度纵向齐整扫视，确立唯一实心主按钮，补齐失败任务一键重试、防抖动状态反馈条（`min-height` 占位）及弹窗打开自动聚焦/关闭归还焦点无障碍闭环。
