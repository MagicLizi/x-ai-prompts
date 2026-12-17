# Benchmark 实测报告：产品域逆向意图与反默认陷阱 UI 工艺法（`interface-design`）

- **评测日期**：`2026-12-17`
- **分类**：`visual`
- **条目 ID**：`visual-interface-design-domain-craft`
- **作者 / 来源**：`Dammyjay93/interface-design`（6,144+ Star，MIT 开源设计工程 Skill：https://github.com/Dammyjay93/interface-design ）与 `@aitoolboxnews` X 推荐（https://x.com/aitoolboxnews/status/2133259099232223491 ）
- **匹配测试题**：`visual-02-tool-panel-motion`（标准合成脱敏题）— 单文件 HTML + CSS + 原生 JS 轻量音频批处理队列面板（4 条任务状态、顶部筛选切换按钮、点击打开的“导出设置”弹窗）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`6.0 → 9.5`（净差 **Δ = +3.5**）

---

## 一、待测提示词（自然中文直用版）

```text
设计并实现工具型产品界面（仪表盘/工作台/数据面板）时，先打破 AI 默认模板再写代码：
1. 意图与领域先行（把思考内化到配色、布局与代码命名中，不要在页面或回复里写说明废话）：明确使用者此刻的真实动作与界面体感（禁止“干净现代”这类空词）；所有 CSS Token 必须用产品自身领域词汇命名（如 `--ink`、`--tape-track`、`--cue-amber`），严禁使用 `--gray-700`、`--surface-2` 这类通用模板变量名。
2. 唯一视觉焦点与三杠杆层级：每个视图只允许 1 个压倒性的视觉焦点，其余信息主动降级；用「字号比例（约 1.25 阶梯）+ 字重（600/500/400）+ 色彩透明度」三杠杆建立层级，禁止所有卡片同大小、同字重、同间距的“停车场式扁平布局”。
3. 60/30/10 克制配比与单强调色：约 60% 主中性底面、30% 次级结构层次、最多 10% 单一高意图强调色；优先用留白、字重对比和细微底色分层（Subtle Layering）构建结构，克制边框与厚阴影。
4. 非对称空间节奏与专属标志件：关联控件紧密成组、功能区之间拉开呼吸感；为该产品设计 1 个只属于该领域、换到别的产品就不成立的标志性核心组件（Signature Element），数字一律启用 `tabular-nums`，动效只做 `transform/opacity` 且拒绝 `transition: all`。
```

---

## 二、硬探针扫描对比（`audit_probes.mjs --category visual`）

- **核心变化**：双臂 JS 语法检查均通过且启用 `tabular-nums` 与响应式媒体查询；对照组命中 `transition: all`（`1` 处）与重阴影（`1` 处，外框 `0 8px 24px` + 弹窗 `0 20px 40px`），且使用全套通用模板变量（`--bg/--surface/--primary/--shadow`）并残留无效 CSS 属性 `divide-y`；实验组硬探针全绿零违规（`transitionAllCount=0`、`heavyShadowCount=0`、`slopFlagCount=0`），17 个 CSS Token 全部采用音频母带领域词汇命名（`--rack-chassis`、`--deck-bay`、`--tape-well`、`--cue-amber`、`--motion-detent`）。

```json
{
  "category": "visual",
  "baseline": {
    "htmlChars": 25299,
    "hasHtmlDoc": true,
    "jsSyntaxOk": true,
    "hasPurpleIndigoGradient": false,
    "transitionAllCount": 1,
    "scaleZeroCount": 0,
    "usesTabularNums": true,
    "hasResponsiveMedia": true,
    "heavyShadowCount": 1,
    "emojiCount": 0,
    "fakeSocialProofCount": 0,
    "slopFlagCount": 1,
    "slopFlags": ["transition-all(1)"]
  },
  "candidate": {
    "htmlChars": 38233,
    "hasHtmlDoc": true,
    "jsSyntaxOk": true,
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

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 3.0 | 2.5 | -0.5 |
| 痛点改善度（3） | 1.0 | 3.0 | +2.0 |
| 信噪比与质感（2） | 1.0 | 2.0 | +1.0 |
| 无副作用与克制度（2） | 1.0 | 2.0 | +1.0 |
| **总分（10）** | **6.0** | **9.5** | **+3.5** |

### 盲评核心差异证据
1. **打破模板与领域专属标志件拉开代差**：对照组仍是经典浅灰底白卡片 + 蓝色主按钮 + 四色状态胶囊的通用 SaaS 等权重列表；实验组构建出阳极氧化暗铝机箱 60/30/10 体系与单一琥珀强调色（`--cue-amber`），以内置 **64 柱音频波形包络 + 实时移动磁头指针** 的「母带监视总台」作为唯一视觉焦点，已完成任务行自动降透明至 `0.68` 拉开主次。
2. **硬探针与合成器动效全绿**：实验组 `transitionAllCount=0`、`heavyShadowCount=0`、`slopFlagCount=0`，所有进度条均用 GPU 合成 `transform: scaleX()` 驱动；对照组存在 `transition: all 0.15s`、重阴影、`transition: width` 回流与无效属性 `divide-y: 1px solid var(--border)`。
3. **交互细节与小瑕疵透明记录**：实验组严格落实 1.25 模数字号阶梯、键盘回车/空格切换焦点与弹窗焦点接管/还原；唯独在 740px 以下窄屏隐藏了队列行时长列（`task` 小扣 `-0.5`），但综合质感与克制度仍以 `9.5 vs 6.0`（**+3.5**）大幅胜出。
