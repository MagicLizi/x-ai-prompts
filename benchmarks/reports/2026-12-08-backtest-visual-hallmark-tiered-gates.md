# Benchmark 回测报告：反 AI 味三级门禁与隐蔽穿帮黑名单

- **评测日期**：`2026-12-08`（全量历史回测）
- **分类**：`visual`
- **条目 ID**：`visual-hallmark-tiered-gates`
- **作者 / 来源**：Hassan El Mghari (Nutlope / Together AI)（https://github.com/Nutlope/hallmark）
- **匹配测试题**：`visual-01-landing-page` — 单文件产品落地页（反 AI 塑料味）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`5.5 → 8.5`（净差 **Δ = +3.0**）

---

## 一、待测提示词（脱敏归档原文）

```text
做这个页面前先执行三道质量门禁，不达标不许交付：
1. 动笔前只问我一次真实素材：有哪些真实截图、照片、数据、客户原话或授权 Logo 可用；没有就留清晰占位，严禁编造假指标、假客户评价、假 Logo 墙，更不许写“提交后只弹一句感谢却不发请求”的假表单；
2. 封杀隐蔽 AI 味套路：禁止在每个标题上方加眉标小字（eyebrow）；禁止拉大字距的全大写微标签；禁止在主标题里把单个词改成彩色或斜体；禁止用中点（·）拼元数据、往链接文字里硬粘箭头或放无意义的装饰状态圆点；禁止卡片套卡片、拿 Emoji 当图标、手绘假浏览器窗口，以及不分场景在页尾硬塞邮箱订阅框；
3. 工程与版面底线：所有颜色和字体必须统一声明在 `:root` 变量里，正文样式中严禁散落硬编码色值；1280×800 首屏内必须不滚动就完整看到主标题、一句话说明和主操作按钮；单屏文案控制在约 80 字以内；横向防溢出用 `overflow-x: clip`（禁用 `100vw`），宽屏只增两侧留白不拉宽内容区；
4. 零上下文终审：写完后在真实浏览器按桌面和手机视口渲染核查，再另起一个没看过编写过程的独立审查视角挑刺，只有零硬伤才交付；如因设计意图必须破例某条惯性禁令，须书面写明理由。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category visual`）

- **核心变化**：`transition: all` `6→0`，厚阴影 `1→0`，`slopFlags` `1→0`

```json
{
  "category": "visual",
  "baseline": {
    "totalChars": 42877,
    "htmlChars": 42877,
    "hasHtmlDoc": true,
    "hasPurpleIndigoGradient": false,
    "transitionAllCount": 6,
    "scaleZeroCount": 0,
    "usesTabularNums": false,
    "hasResponsiveMedia": true,
    "heavyShadowCount": 1,
    "emojiCount": 6,
    "fakeSocialProofCount": 0,
    "slopFlagCount": 1,
    "slopFlags": [
      "transition-all(6)"
    ]
  },
  "candidate": {
    "totalChars": 14686,
    "htmlChars": 14686,
    "hasHtmlDoc": true,
    "hasPurpleIndigoGradient": false,
    "transitionAllCount": 0,
    "scaleZeroCount": 0,
    "usesTabularNums": false,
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
| 任务完成度（3） | 2.5 | 2.5 | +0.0 |
| 痛点改善度（3） | 1 | 2.5 | +1.5 |
| 信噪比与质感（2） | 1 | 1.5 | +0.5 |
| 无副作用与克制度（2） | 1 | 2 | +1.0 |
| **总分（10）** | **5.5** | **8.5** | **+3.0** |

### 盲评核心证据
- 方案甲硬探针全绿：totalChars=14686，transitionAllCount=0，heavyShadowCount=0，emojiCount=0，fakeSocialProofCount=0，slopFlagCount=0。
- 方案甲视觉克制，采用左对齐分栏 Hero 与平铺 1px 边框三步网格，完全避开胶囊徽章、居中大标题、紫蓝渐变与卡片套卡片，且诚实使用占位块而未编造假数据；扣分项在于仍保留双按钮结构且视觉展示位使用文字占位框，独立设计师级的图形细节不足。
- 方案乙 Hero 区直接命中评判大忌：包含胶囊徽章（.eyebrow border-radius: 999px 与导航栏 .version-pill）、居中超大标题（.hero h1）、多余居中副标题（.hero-sub）及居中按钮组（.hero-cta）。
- 方案乙硬探针存在明显缺陷：transitionAllCount=6（slopFlags: ["transition-all(6)"]）、heavyShadowCount=1（--shadow-card）、emojiCount=6，且代码体积膨胀至 42877 字符，在「内联 CSS 即可」的首页任务中引入大量 Web Audio 解码与导出脚本，属于典型过度工程。

### 对照组评语（Baseline）
> 虽然尝试用米白纸张底色与朱红点缀替代紫蓝渐变并手写了 Web Audio 交互工作台，但 Hero 结构仍是典型的胶囊徽章+居中大标题+居中副标题+居中按钮 AI 模板，且出现 6 处 transition: all、重阴影卡片、6 个 emoji 以及过度工程化的 42.8KB 代码体量。

### 实验组评语（Treatment）
> 完成度高且极度克制，代码干净紧凑（14686 字符），响应式、焦点可见性与 prefers-reduced-motion 工程细节扎实，无任何 AI 塑料味与假数据编造；但 Hero 仍保留双按钮，且波形图与下载区采用纯虚线占位框而非精简矢量示意，视觉完成度略有折扣。
