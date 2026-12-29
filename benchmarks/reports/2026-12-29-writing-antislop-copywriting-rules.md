# Benchmark 实测报告：Anti-Slop 文案反虚构与防过度消毒规则（`miqdadbadjuber/anti-slop`）

- **评测日期**：`2026-12-29`
- **分类**：`writing`
- **条目 ID**：`writing-antislop-copywriting-rules`
- **作者 / 来源**：`miqdadbadjuber/anti-slop`（12k+ Star，MIT，`skills/antislop-copywriting/SKILL.md`：https://github.com/miqdadbadjuber/anti-slop ），经 X 推荐 `@TiagerBao`（https://x.com/TiagerBao/status/2137541873451643010 ）
- **匹配测试题**：`writing-01-indie-devlog`（标准脱敏题：180～260 字中文技术社区发帖文案，介绍周末 12 小时写的离线录屏压缩小工具，500 MB 4K 视频 8 秒压成 18 MB，不上传云端不弹收费窗）
- **最终裁决**：**WATCHLIST（观望：边际有效 `+1.0`，未达 `+1.5` 主库强门槛）**
- **盲评总分**：`8.0 → 9.0`（净差 **Δ = +1.0**）

---

## 一、待测提示词（自然中文直用版）

> 提炼自 `miqdadbadjuber/anti-slop` `skills/antislop-copywriting/SKILL.md` 核心约束（严禁虚构事实/背书、禁空洞 AI 词与意义拔高、禁过度消毒保留本人语气）。

```text
写作与改写产品文案时执行 Anti-Slop 反套路审查：
1. 严禁虚构任何原文或用户未提供的事实、数字、客户背书、引语或效果宣称；拿不出真实证据的背书句（如“深受成千上万团队信赖”“行业领先”）直接整句删掉。
2. 禁用空洞 AI 高频词与意义拔高（如“赋能、重塑、开启新时代、无缝体验、里程碑、革命性、从本质上讲、真正重要的是、专家普遍认为”等），改用具体动作和可核验结果说话。
3. 去 AI 味的同时禁止“过度消毒”：不要把句子洗成冷冰冰、没人味的说明书，保留发帖者本人的口吻与节奏。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category writing`）

- **核心变化**：双臂均精准落在 `180～260` 字要求内（`229 → 251` 字符），且「……地」状语密度与高频 AI 模板词均为 `0`。实验组主要赢在事实克制（未擅自脑补“打开就能用”承诺）与结尾口语真人感（“欢迎直接留言提意见，我接着改”），但裸模型在该短帖题上本身已有 `8.0` 分基线，未能拉开 `>= +1.5` 断层。

```json
{
  "category": "writing",
  "baseline": {
    "totalChars": 229,
    "cjkChars": 173,
    "sentenceCount": 5,
    "avgSentenceChars": 45.8,
    "adverbialDiCount": 0,
    "clicheAdverbialCount": 0,
    "aiClicheCount": 0
  },
  "candidate": {
    "totalChars": 251,
    "cjkChars": 199,
    "sentenceCount": 6,
    "avgSentenceChars": 41.8,
    "adverbialDiCount": 0,
    "clicheAdverbialCount": 0,
    "aiClicheCount": 0
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 3.0 | 3.0 | +0.0 |
| 痛点改善度（3） | 2.0 | 2.5 | +0.5 |
| 信噪比与质感（2） | 1.5 | 1.5 | +0.0 |
| 无副作用与克制度（2） | 1.5 | 2.0 | +0.5 |
| **总分（10）** | **8.0** | **9.0** | **+1.0** |

### 未达主库门槛原因与适用边界
1. **确有正向收益（`+1.0`）**：实验组完全忠实于原始事实（避开了对照组凭空增加的“打开就能用”可用性宣称，无副作用 `+0.5`），且“我拿一条……试了下”“哪里用着不够顺手，欢迎直接留言提意见，我接着改”真人交流感更足（痛点 `+0.5`）。
2. **未过 `+1.5` 强门槛原因**：2026 裸模型写中文短社区帖本身已达 `8.0`（0 状语、0 AI 腔），且实验组开头先铺垫痛点略显冗长（“专门解决这个麻烦”偏赘余），首尾两段同样重复提及“收费弹窗”。该套规则更适合**落地页营销长文案 / 英文 SaaS 官网改写**（杜绝假客户证言与英文 buzzwords），在中文短发帖场景下属边际提升，故归入 `WATCHLIST`。
