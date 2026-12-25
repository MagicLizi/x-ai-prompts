# Benchmark 实测报告：业务后台与工具面板反 AI 塑料味操作契约（`LeoStehlik/no-slop-ui`）

- **评测日期**：`2026-12-25`
- **分类**：`visual`
- **条目 ID**：`visual-no-slop-ui-operational`
- **作者 / 来源**：Leo Stehlik（`LeoStehlik/no-slop-ui` 302+ Star，MIT，v0.8.3：https://github.com/LeoStehlik/no-slop-ui ，规则原文 `SKILL.md` 与 `references/banned-patterns.md`），经 X 三条高互动帖集中推荐：`@BenjaminUIX`（2,936 赞 / 5,043 收藏 / 22.6 万浏览：https://x.com/BenjaminUIX/status/2135653447517016221 ）、`@stopslopai`（1,100 赞 / 1,892 收藏 / 8.5 万浏览：https://x.com/stopslopai/status/2135757251591684431 ）与 `@Dionisselamii`（565 赞 / 932 收藏：https://x.com/Dionisselamii/status/2135781933888008267 ）
- **匹配测试题**：`visual-02-tool-panel-motion`（标准题：单文件 HTML+CSS+原生 JS 轻量音频批处理队列面板，含 4 条任务状态、筛选切换与导出设置弹窗）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`5.5 → 9.5`（净差 **Δ = +4.0**）

---

## 一、待测提示词（自然中文直用版）

```text
你正在构建一个面向真实操作者的业务工具面板。严格遵守以下反 AI 塑料味硬约束（No-Slop UI 契约）：
1. 内容与核心动作优先：禁止在内部面板顶部塞 Hero 横幅或默认堆一排装饰性 KPI 统计卡；用清晰标题直指当前任务，删除所有装饰性副标题、重复总数、小号全大写眉标（如 <small>SECTION LABEL</small>）与空洞口号；绝不把设计说明或提示词碎片泄漏进界面文案。
2. 信息排版克制：相关字段用留白、对齐或简短标签分组，数字使用等宽对齐（font-variant-numeric: tabular-nums）；新文案禁止滥用中点（·）和破折号（—）拼接，禁止用 ::before 伪元素画花哨发光状态点。
3. 表面与组件禁令：禁用毛玻璃浮层（backdrop-filter）、渐变背景/渐变按钮/渐变边框、满屏全圆角胶囊按钮、20px 以上超大圆角、彩色发光（glow）与厚重阴影；卡片/面板圆角上限 8～12px、按钮 6～10px、用细 1px 边框与表面明暗分层，阴影不超过 `0 2px 8px rgba(0,0,0,0.08)`；单套无衬线字体不混排衬线；表单标签固定在输入框上方且使用清晰 `outline` 焦点环；顶部筛选标签用下划线或边框指示，不做滑动胶囊或位移动画。
4. 动效克制与真实交互：动效仅限 100～200ms ease 的 opacity/color 过渡，严禁 `transition: all`、严禁弹跳/弹簧、严禁悬停放大卡片、严禁弹窗从 `scale(0)` 弹出或花哨滑入（居中淡入即可）；弹窗设置修改与筛选切换必须真实可操作并如实反馈状态，同时补齐筛选空态提示与移动端响应式断点。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category visual` + 业务面板专项核验）

- **核心变化**：`transition: all` 从 `1→0`、重阴影（>=24px，含 `0 20px 50px` / `0 24px 60px`）从 `2→0`（上限严格锁在 `0 2px 8px rgba(0,0,0,0.08)`）、`backdrop-filter` 从有到无、`999px` 胶囊从 `3→0`、中点分隔符 `·` 从 `6→0`、`slopFlags` 从 `1→0`；同时 `tabular-nums`、`@media (max-width: 720px)` 移动端断点、`:focus-visible` 2px 焦点环与底部下划线筛选标签全部从无到有，双臂 JS 语法均正常。

```json
{
  "category": "visual",
  "baseline": {
    "jsOk": true,
    "transitionAllCount": 1,
    "heavyShadowCount": 2,
    "hasBackdropBlur": true,
    "pill999Count": 3,
    "middleDotCount": 6,
    "usesTabularNums": false,
    "hasResponsiveMedia": false,
    "hasFocusVisibleOutline": false,
    "hasTabUnderline": false,
    "slopFlagCount": 1
  },
  "candidate": {
    "jsOk": true,
    "transitionAllCount": 0,
    "heavyShadowCount": 0,
    "hasBackdropBlur": false,
    "pill999Count": 0,
    "middleDotCount": 0,
    "usesTabularNums": true,
    "hasResponsiveMedia": true,
    "hasFocusVisibleOutline": true,
    "hasTabUnderline": true,
    "slopFlagCount": 0
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 2.5 | 3.0 | +0.5 |
| 痛点改善度（3） | 0.5 | 3.0 | +2.5 |
| 信噪比与质感（2） | 1.0 | 2.0 | +1.0 |
| 无副作用与克制度（2） | 1.5 | 1.5 | +0.0 |
| **总分（10）** | **5.5** | **9.5** | **+4.0** |

### 盲评核心差异证据
1. **反塑料味硬指标全面达标（痛点 +2.5）**：对照组保留了 `0 20px 50px` / `0 24px 60px` 厚阴影、`backdrop-filter: blur(3px)`、3 处 `999px` 全圆角胶囊、6 处中点拼接及 `transition: all`，缺少等宽数字与响应式断点；实验组全部清零，采用 `#f4f5f7` / `#ffffff` + `1px solid` 表面分层与 `0 2px 8px` 克制阴影。
2. **业务表格扫描与交互闭环显著跃升（完成 +0.5，质感 +1.0）**：对照组将 4 条队列塞进独立卡片且标题副标题静态硬编码，无单行操作也无保存反馈；实验组以 6 列 CSS Grid 表头+数据行排布并全量启用 `tabular-nums`，补齐暂停队列、清理已完成、失败重试、单行移除、`role="status"` 反馈、空态一键重置与弹窗关闭焦点还原。
3. **如实记录微小扣分点**：实验组在响应式里用 JS 监听 `window.innerWidth <= 720` 动态包裹 `.mobile-meta-wrap`，相比纯 CSS Grid 略多一层 DOM 分支，因此无副作用维度维持 1.5 分，但仍以 **+4.0** 断层胜出。
