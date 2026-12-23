# Benchmark 实测报告：产品主图 UI 五大翻车禁区与裁切框景法则（`benjitaylor/skills` · `stageshow`）

- **评测日期**：`2026-12-23`
- **分类**：`visual`
- **条目 ID**：`visual-stageshow-faux-ui-craft`
- **作者 / 来源**：Benji Taylor（开源仓库 `benjitaylor/skills`，4,786+ Star，MIT，`stageshow/SKILL.md`：https://github.com/benjitaylor/skills ），经 X 推荐 `@Dionisselamii`（37 赞 / 44 收藏：https://x.com/Dionisselamii/status/2135286381358227582 ）
- **匹配测试题**：`visual-01-landing-page`（标准题）— 为独立音频剪辑小工具「刻尺 / Kechi」编写单文件 HTML 首页，核心功能是将 2 小时播客录音一键自动剪掉气口与静音并导出
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`5.0 → 10.0`（净差 **Δ = +5.0**）

---

## 一、待测提示词（自然中文直用版）

```text
页面中的产品界面主视觉与整页设计，严格遵守以下「真实产品主图与框景减法」规则：
1. 先定单一焦点与视觉层级：界面必须一眼像真实可用产品，把全部注意力集中在唯一核心动作上；次要区域用安静灰层级和简洁占位线条交代上下文，只对当前核心故事写真实文字，绝不把每一行都塞满假文字和假数字。
2. 彻底避开五大翻车模式：
   - 忌太满（Too much）：拒绝信息堆砌、无意义统计卡片、虚假用户背书与满屏浮动徽章；
   - 忌线框糊弄（Wireframe）：不要用粗糙灰块敷衍，保留产品可辨识的真实控件与结构；
   - 忌死板套框（Boxed）：不要把整个产品窗口四周留均等边距塞进居中卡片，用有意图的裁切与出血框景（crop & bleed）把视线直接落到核心功能区，必要时仅配 1 个跨边缘的轻量卫星细节卡；
   - 忌扁平无重心（Flat）：拒绝所有元素同权重、到处套相同边框卡片，用表面明暗、字重对比与留白拉开主次；
   - 忌平庸套壳（Bland）：禁用紫蓝渐变背景和通用 SaaS 居中双按钮模板，配色克制（安静底色 + 细腻 1px 描边 + 最多 1 个刻意强调色）。
3. 动效克制有因果：若有交互或演示动画，每个动作必须有清晰因果（仅动画 transform/opacity，拒绝 transition: all），在“更花哨的剧情”和“更稳重清晰的画面”之间永远选后者。
4. 交付前按苛刻设计师标准自查细节：检查数字 tabular-nums 对齐、无孤立换行单位、无文案贴边、桌面与移动端分别做适配重构而非硬挤缩放。
```

---

## 二、硬探针扫描与结构化客观对比

```json
{
  "category": "visual",
  "baseline": {
    "totalChars": 26506,
    "htmlChars": 26495,
    "hasHtmlDoc": true,
    "hasPurpleIndigoGradient": false,
    "transitionAllCount": 3,
    "scaleZeroCount": 0,
    "usesTabularNums": false,
    "hasResponsiveMedia": true,
    "heavyShadowCount": 1,
    "emojiCount": 0,
    "fakeSocialProofCount": 0,
    "slopFlagCount": 1,
    "slopFlags": [
      "transition-all(3)"
    ]
  },
  "candidate": {
    "totalChars": 28166,
    "htmlChars": 28155,
    "hasHtmlDoc": true,
    "hasPurpleIndigoGradient": false,
    "transitionAllCount": 0,
    "scaleZeroCount": 0,
    "usesTabularNums": true,
    "hasResponsiveMedia": true,
    "heavyShadowCount": 2,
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
| 任务完成度（3） | 3.0 | 3.0 | 0.0 |
| 痛点改善度（3） | 1.0 | 3.0 | +2.0 |
| 信噪比与质感（2） | 0.5 | 2.0 | +1.5 |
| 无副作用与克制度（2） | 0.5 | 2.0 | +1.5 |
| **总分（10）** | **5.0** | **10.0** | **+5.0** |

### 盲评核心差异证据
1. **构图与去模板化（痛点 +2.0）**：实验组以非对称两栏首屏 + 单一主 CTA + 向右出血裁切的工作台主视觉（`.workbench-crop { width: calc(100% + 14vw); }`）配合左下角唯一深色跨边缘卫星卡与安静灰阶占位线（`.wb-ghost-bars`）建立真实工具焦点；对照组仍沿用“胶囊眉标 + 双按钮 Hero + 四周均等圆角套框工作台 + 三栏特性卡 + 4×3 绿色高亮对比表 + FAQ 卡片墙”的标准 SaaS 模板堆砌。
2. **动效与排版工程细节（信噪比 +1.5）**：实验组清零全部 `transition: all`（`3→0`，仅动画 `transform/opacity`），全数字统一启用 `tabular-nums` 与 `&nbsp;` 防单位折行，并针对 `<= 960px` 移动端专门重构出血裁切与卫星卡流式布局；对照组存在 3 处 `transition: all` 且未启用 `tabular-nums`。
3. **整页克制度（无副作用 +1.5）**：实验组锁定暖纸底、炭黑与单一朱红强调色，首屏之下仅保留极简三步流程与单行页脚；对照组堆叠多层营销模块并引入额外绿色高亮，视觉负担偏重。
