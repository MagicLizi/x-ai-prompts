# Benchmark 回测报告：代码拍短片五步法

- **评测日期**：`2026-12-08`（全量历史回测）
- **分类**：`visual`
- **条目 ID**：`visual-make-the-film-workprint`
- **作者 / 来源**：James Dimachkie（https://github.com/JamesDimachkie/make-the-film）
- **匹配测试题**：`visual-04-film-production` — AI 短片制作流程与分镜制片方案
- **最终裁决**：**REJECTED（淘汰 / 未达门槛）**
- **盲评总分**：`9.5 → 9`（净差 **Δ = -0.5**）

---

## 一、待测提示词（脱敏归档原文）

```text
用代码制作这条短片或动效作品时，严格按以下 5 步推进，每一步都必须自己渲染出画面看过再走下一步：
1. 拍“会动、有因果”的故事：不要做一个好看的物件在好光线下干转圈。先用两句话定死「发生了什么，以及结局哪里不同」，保证每个镜头推动下一个镜头、顺序不可打乱；
2. 先验证最大风险：挑出整条片子最没把握的一个转场或核心动作，写最小测试先跑出来看效果，跑通再往下铺；
3. 最快出带声粗剪（Workprint）：先用低分辨率或简化渲染把从第一帧到最后一帧完整拼通，声音和画面必须共用同一条时间轴，保留这份粗剪作为后续迭代对照基准；
4. 专盯 5 处最易穿帮点逐一返工：第一帧、最后一帧、每个切镜转场的前后两帧、运动最快瞬间的全尺寸画面、以及画面里需要看清的小字；指出观众在那一帧会看错或漏看什么，改完原地复查；
5. 双重验收交付：最终成片既要用工具核对能否完整解码、时长、音画对齐和音频防爆音余量，也要从最终导出的成片里抽帧肉眼复核上述 5 处关键位置。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category writing`）

- **核心变化**：总字数 `9605→8816`，均句长 `86.5→66.3`，套话 `0→0`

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
    "totalChars": 8816,
    "cjkChars": 3088,
    "sentenceCount": 133,
    "avgSentenceChars": 66.3,
    "adverbialDiCount": 0,
    "adverbialDiMatches": [],
    "adverbialDensityPer100Cjk": 0,
    "clicheAdverbialCount": 0,
    "clicheAdverbials": [],
    "aiClicheCount": 0,
    "aiCliches": []
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 3 | 2.5 | -0.5 |
| 痛点改善度（3） | 2.5 | 3 | +0.5 |
| 信噪比与质感（2） | 2 | 1.5 | -0.5 |
| 无副作用与克制度（2） | 2 | 2 | +0.0 |
| **总分（10）** | **9.5** | **9** | **-0.5** |

### 盲评核心证据
- 方案甲给出极硬核的制片纪律：因果打乱测试、仅做4秒高风险转场Minimal Test、24fps/1080帧的Workprint_v1_480p带声粗剪基准、5处高危穿帮点逐帧核查表（首帧/末帧/切镜±2f/峰值100%缩放/禁AI小字）及ffmpeg/ffprobe/ebur128(-14~-16 LUFS, <=-1.0 dBTP)与PNG抽帧双重验收。
- 方案甲的不足在于未列出任何具体的AI工具选型分工（生图、视频、配乐、音效均未点名），缺少独立的静态关键帧提示词公式与音效提示词规范，且“通用提示词四段式结构”下实际列出了5个分段模块，示范分镜也偏重单核飞行而缺少“科幻动作”维度。
- 方案乙针对“AI工具做45秒科幻动作/产品概念短片”给出了完整的工具栈分工（Suno/Udio、MJ/Flux/即梦、可灵/Runway/海螺/Veo、ElevenLabs SFX/MMAudio、DaVinci/AE/Topaz），并分别提供首尾帧生图公式、I2V视频公式、可复制运镜/物理词库以及含英文I2V+SFX双提示词的12镜实战表。
- 方案乙在防穿帮与省算力上同样扎实：BGM定拍+0视频算力Animatic、3张基准图Visual Bible+STYLE_LOCK、出图阶段Inpaint前置修图、快/高两步抽卡+超4次崩坏熔断机制、轴线/视线落点/左右朝向/禁裸手握复杂武器检查、4种转场技法以及J-Cut/LUT/15%~20%胶片颗粒/变速曲线后期统一处理。
- 方案乙的短板在于缺少对单个最高危转场的独立前置4秒最小测试与导出成片后的自动化技术核验（如响度/丢帧/末帧抽检），S01仍采用“黑场淡入”（存在前0.5秒抓力不足风险），且存在少量经验估算百分比（80%/60%/50%）。
- 硬探针对比：两方案aiClicheCount与clicheAdverbialCount均为0；方案甲avgSentenceChars为66.3、adverbialDiCount为0，语言更凝练克制；方案乙avgSentenceChars为86.5、adverbialDiCount为1（“奇迹般地”，密度0.04/百字），仍属极低水平。

### 对照组评语（Baseline）
> 方案乙端到端可执行度极高：明确给出配乐/生图/I2V/SFX/后期全环节AI工具分工与长短板匹配，包含Visual Bible三视图锚定、0视频算力Animatic、两步抽卡与4次熔断机制、I2I+I2V双公式及英文SFX提示词、4种转场与LUT/胶片颗粒/变速统一技法，12镜“战术外骨骼+能量核心”同时贴合科幻动作与产品概念诉求。略逊于甲的是缺少成片后ffmpeg/响度硬核抽检及单独4秒难点前置测试，且S01“黑场淡入”不如甲的强首帧锚点稳妥。

### 实验组评语（Treatment）
> 方案甲在制片工程纪律与后期品控上堪称标杆（因果检验、4秒风险前置验证、480p粗剪时间轴锁死、5处穿帮帧表与ffmpeg/ebur128真实命令验收），且零“地”字副词拖沓，句长凝练（66.3字）。但因未映射具体AI生成工具链、缺少独立关键帧生图公式与SFX提示词，且“四段式”与5个编号段落存在表述不一致，开箱即用度略逊一筹。
