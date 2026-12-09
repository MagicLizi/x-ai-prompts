# Benchmark 实测报告：LLM UI 坏味道防泄漏与动机审计

- **评测日期**：`2026-12-09`
- **分类**：`visual`
- **条目 ID**：`visual-llm-ui-smells-motivated-move`
- **作者 / 来源**：`birep`（HN 1,135 pts Gist：https://gist.github.com/birep/bb865b2799d3f86d55fde62d7911afbb ，讨论串：https://news.ycombinator.com/item?id=50783703 ）与 `@pgllmt`（X 拆解：https://x.com/pgllmt/status/2130302873800167780 ）
- **匹配测试题**：`visual-02-tool-panel-motion` — 轻量音频批处理队列面板（单文件 HTML + CSS + 原生 JS，含 4 条任务状态、顶部筛选与导出设置弹窗）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`6.5 → 9.5`（净差 **Δ = +3.0**）

---

## 一、待测提示词（自然中文直用版）

```text
做任何界面元素前，用“动机原则”逐条审计：如果一个装饰、动效、边框或标签不能帮助用户理解工具用途、当前状态或下一步操作，就立刻删掉。严格清除以下 7 类 LLM UI 坏味道：
1. 严禁上下文泄漏：绝不要把提示词里的技术实现或架构约束（如“纯前端本地运行”“单文件 HTML”“原生 JS 零依赖”）写进面向用户的标题、副标题或页脚说明里；文案必须站在最终使用者视角，直白交代动作与状态。
2. 严禁无动机徽章与伪遥测：不要给常态元素加闪烁绿点、“ACTIVE / LIVE / READY”徽章；状态徽章只留给异常或进行中变化（如错误、同步中）。
3. 严禁等宽装饰眉标与无用 Emoji：删掉标题上方类似 `01 // QUEUE` 的战术编号眉标，禁止把 Emoji 当按钮/标题图标用。
4. 严禁卡片套卡片（Card Inception）：优先用留白、分割线和字号层级组织信息，不要把所有内容都套在圆角带阴影的小卡片盒子里。
5. 严禁空洞营销腔与废话提示：去掉“释放效率”“智能工作流”或重复按钮字面含义的说明句，用朴素直白的动词短语。
6. 避开第一代紫蓝渐变模板，也别矫枉过正跌入第二代“米白底+衬线+陶土红+双斜杠”文艺模板——按工具本身的真实气质选克制的中性高对比色板与单一强调色。
7. 输出前按“动机、防泄漏、去徽章、去眉标、去套娃”逐项自查一遍再落笔。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category visual` + `node --check`）

- **核心变化**：`transition: all` `2→0`，厚阴影 `2→1`，`slopFlags` `1→0`（全绿零违规），两端 JS 语法均通过 `node --check`。

```json
{
  "category": "visual",
  "baseline": {
    "totalChars": 21574,
    "htmlChars": 21563,
    "hasHtmlDoc": true,
    "hasPurpleIndigoGradient": false,
    "transitionAllCount": 2,
    "scaleZeroCount": 0,
    "usesTabularNums": true,
    "hasResponsiveMedia": true,
    "heavyShadowCount": 2,
    "emojiCount": 0,
    "fakeSocialProofCount": 0,
    "slopFlagCount": 1,
    "slopFlags": ["transition-all(2)"]
  },
  "candidate": {
    "totalChars": 23665,
    "htmlChars": 23654,
    "hasHtmlDoc": true,
    "hasPurpleIndigoGradient": false,
    "transitionAllCount": 0,
    "scaleZeroCount": 0,
    "usesTabularNums": true,
    "hasResponsiveMedia": true,
    "heavyShadowCount": 1,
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
| 任务完成度（3） | 2.5 | 3.0 | +0.5 |
| 痛点改善度（3） | 1.5 | 3.0 | +1.5 |
| 信噪比与质感（2） | 1.0 | 1.5 | +0.5 |
| 无副作用与克制度（2） | 1.5 | 2.0 | +0.5 |
| **总分（10）** | **6.5** | **9.5** | **+3.0** |

### 盲评核心差异证据
1. **信息架构与 AI 坏味道消除**：对照组采用暗色大卡片嵌套圆角任务卡片（Card Inception），并堆砌装饰性音符图标、全圆角胶囊徽章、2 处 `transition: all` 与 2 处厚阴影；实验组改用高信噪比表头 + 1px 细线列表布局，零卡片嵌套、零多余图标与零 `transition: all`，仅对失败状态做克制底色强调，显著更接近真实专业音频工具。
2. **导出设置业务逻辑完整性**：实验组按无损/有损格式（WAV/FLAC vs MP3/AAC）动态切换位深与比特率选项，打开弹窗回填已保存配置，取消不污染状态；对照组静态耦合（可选出 `MP3 · 24-bit` 冲突组合）且取消不回滚表单修改。
3. **可访问性与交互克制度**：实验组用原生 `hidden` 隔离关闭态弹窗、完整实现打开/关闭焦点管理、规范 ARIA `role="tab"`/`aria-selected` 与 `:focus-visible`；对照组仅用 `opacity: 0; pointer-events: none` 隐藏弹窗导致键盘 Tab 仍能聚焦隐藏控件。
