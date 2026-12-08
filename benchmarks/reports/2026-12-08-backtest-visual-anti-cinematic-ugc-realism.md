# Benchmark 回测报告：生图 / 拍视频去油腻大片感

- **评测日期**：`2026-12-08`（全量历史回测）
- **分类**：`visual`
- **条目 ID**：`visual-anti-cinematic-ugc-realism`
- **作者 / 来源**：Seedance 2.5 / @KobinFlow（见历史收录记录）
- **匹配测试题**：`visual-04-film-production` — AI 短片制作流程与分镜制片方案
- **最终裁决**：**WATCHLIST（外部视频/生图模型受限，待实机出片复测）**
- **盲评总分**：`10 → 7`（净差 **Δ = -3.0**）

> **实测边界诚实声明**：本提示词面向外部闭源图像/视频生成模型（如 Seedance / Midjourney），当前无头纯文本环境无法做端到端像素渲染实测；本次在通用短片制片文案题上跑了对照组结构参考，结果仅作边界记录，按规范归入 **WATCHLIST**，不凭文本跑分草率定论。

---

## 一、待测提示词（脱敏归档原文）

```text
不要电影感、不要大片布光、不要刻意调色、不要磨皮美颜。用自然窗光、轻微手持抖动、普通手机随手抓拍的不完美构图和自然颗粒噪点，画面要像邻居拿手机实拍的一样真实。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category writing`）

- **核心变化**：总字数 `9605→10322`，均句长 `86.5→83.9`，套话 `0→1`

```json
{
  "category": "writing",
  "baseline": {
    "totalChars": 9605,
    "cjkChars": 2726,
    "sentenceCount": 111,
    "avgSentenceChars": 86.5,
    "adverbialDiCount": 1,
    "adverbialDiMatches": [
      "奇迹般地"
    ],
    "adverbialDensityPer100Cjk": 0.04,
    "clicheAdverbialCount": 0,
    "clicheAdverbials": [],
    "aiClicheCount": 0,
    "aiCliches": []
  },
  "candidate": {
    "totalChars": 10322,
    "cjkChars": 3358,
    "sentenceCount": 123,
    "avgSentenceChars": 83.9,
    "adverbialDiCount": 5,
    "adverbialDiMatches": [
      "极弱地",
      "摇晃晃地",
      "离地",
      "突然猛地",
      "员本能地"
    ],
    "adverbialDensityPer100Cjk": 0.15,
    "clicheAdverbialCount": 0,
    "clicheAdverbials": [],
    "aiClicheCount": 1,
    "aiCliches": [
      {
        "pattern": "赋能/抓手/闭环",
        "count": 1
      }
    ]
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 3 | 2 | -1.0 |
| 痛点改善度（3） | 3 | 2 | -1.0 |
| 信噪比与质感（2） | 2 | 1.5 | -0.5 |
| 无副作用与克制度（2） | 2 | 1.5 | -0.5 |
| **总分（10）** | **10** | **7** | **-3.0** |

### 盲评核心证据
- 方案甲完整落实“音画定拍与 Animatic 粗剪先行”：阶段 1 先用 Suno/Udio 出 45 秒 BGM 并标记 12~14 个重音鼓点，阶段 3 在零视频算力消耗下做静帧 Animatic 粗剪并自检轴线方向、视线落点（Eye-Trace）与景别跨度；方案乙将第 2 步直接设为图生视频生成，配乐延迟到第 4 步且仅从 Shot 4 切入，缺失先粗剪/音画定拍的关键纪律。
- 成本控制与止损机制对比：方案甲提出“两步抽卡法”（低成本测试验证物理逻辑后再升高清）并明确设定熔断止损线（同一镜头抽卡超过 4 次仍崩坏立刻停抽，改首帧或拆分为两个 2 秒镜头）；方案乙虽有 Draft/Fast 先测机制，但缺少明确的抽卡熔断阈值。
- 需求贴合度与防穿帮安全性：方案甲贴合“科幻动作/产品概念短片”商业级需求，给出[STYLE_LOCK]、图片与 I2V 提示词公式、12 镜完整示范表及排雷 Checklist；方案乙强行限定为未要求的“邻居手机随手拍（Found-Footage）”客厅题材，将 cinematic/studio lighting 列入负面词并降锐减低频，通用性受限；且其清单第 1 条建议用水平镜像翻转（Flip Horizontal）修复光影穿帮，会同步破坏产品不对称结构与房间空间布局。
- 客观硬探针数据：方案甲 aiClicheCount 为 0，adverbialDiCount 为 1（密度 0.04/百字）；方案乙命中 1 处 AI 腔套话（“5 步闭环”），adverbialDiCount 为 5（密度 0.15/百字）。

### 对照组评语（Baseline）
> 结构严谨、信噪比极高，无 AI 套话（探针 aiClicheCount=0，的/地副词密度仅 0.04）。提供可直接复制的 [STYLE_LOCK] 锚点、静帧与 I2V 提示词公式、核心词库、三轨音频与后期调色颗粒统一方案，可直接作为工业化 SOP 照表执行。

### 实验组评语（Treatment）
> 分镜具体且有低分辨率先测、遮挡切、J-Cut 等实战技巧，但存在 1 处 AI 套话（“5 步闭环”），的/地密度较高（0.15/百字）；强行绑定未要求的“邻居手机实拍”风格并缺少通用提示词公式，且“水平镜像修光影”建议易引发空间与产品结构新穿帮。
