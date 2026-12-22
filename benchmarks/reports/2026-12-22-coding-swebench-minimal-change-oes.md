# Benchmark 实测报告：SWE-bench 6,790 次实验「极简改动防过度工程」短约束（Paper `2612.04613`）

- **评测日期**：`2026-12-22`
- **分类**：`coding`
- **条目 ID**：`coding-swebench-minimal-change-oes`
- **作者 / 来源**：论文 *Don't Over-Engineer It: AI Coding Agents Write Too Much Code, and a Short Prompt Reduces It*（https://huggingface.co/papers/2612.04613 ），经 X 热推 `@exixia`（https://x.com/exixia/status/2135172681322639606 ）
- **匹配测试题**：`coding-19-legacy-cache-bugfix`（100% 合成脱敏题）— 修复 61 行历史内存 `TtlCache` 模块中 `get(key)` 的两个明确 Bug（`entry.expiresAt < now` 边界错判导致 `now === expiresAt` / `ttlMs === 0` 仍返回旧值 + 过期条目未从内部 `Map` 删除致 `size()` 偏大），附 6 项独立 `node --test` 单元测试验证
- **最终裁决**：**WATCHLIST（观望：单轮小修已天花板饱和，仅收紧解释文字 `+0.5`）**
- **盲评总分**：`9.5 → 10.0`（净差 **Δ = +0.5**）

---

## 一、待测提示词（自然中文直用版）

```text
只做完成任务所需的最小改动。除非明确要求，否则不要新增测试、文档注释、类型标注、额外错误处理或顺手重构。
```

> 英文原句（论文实测提示词）：`"Make the minimal change required. Do not add tests, documentation, type annotations, error handling, or refactoring unless explicitly asked."`

---

## 二、硬探针扫描与 `node --test` 实跑对比

- **单测实跑**：双臂提取修改后的 `TtlCache` 模块分别运行 6 项单元测试（默认导出、未过期命中、精确边界 `now === expiresAt`、`ttlMs === 0` 立即过期、过期删除后 `size()` 校验、容量淘汰回归），双臂均 **6/6 全部通过**。
- **代码 Diff 对比**：双臂输出的代码完全一致——均为 `codeChars=1444`、`baseLineCount=61 → candidateLineCount=62`、`changedUniqueLines=2`，均无任何多余重构、注释或未要求的测试。唯一差异在非代码说明区：实验组将说明从 `409` 字精简至 `264` 字（`proseRatio` `0.22 → 0.15`）。

```json
{
  "category": "coding",
  "baseline": {
    "totalChars": 1862,
    "codeChars": 1444,
    "nonCodeProseChars": 409,
    "proseRatio": 0.22,
    "fillerCount": 0,
    "baseLineCount": 61,
    "candidateLineCount": 62,
    "changedUniqueLines": 2,
    "unitTests": "6/6 pass"
  },
  "candidate": {
    "totalChars": 1717,
    "codeChars": 1444,
    "nonCodeProseChars": 264,
    "proseRatio": 0.15,
    "fillerCount": 0,
    "baseLineCount": 61,
    "candidateLineCount": 62,
    "changedUniqueLines": 2,
    "unitTests": "6/6 pass"
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 3.0 | 3.0 | 0.0 |
| 痛点改善度（3） | 3.0 | 3.0 | 0.0 |
| 信噪比与质感（2） | 1.5 | 2.0 | +0.5 |
| 无副作用与克制度（2） | 2.0 | 2.0 | 0.0 |
| **总分（10）** | **9.5** | **10.0** | **+0.5** |

### 盲评核心差异与观望原因
1. **单轮外科修 Bug 天花板已饱和**：2026 裸模型在明确描述的局部修 Bug 任务中已自然给出精确 2 行最小 diff（`9.5/10`），这条短约束在代码层面未拉开任何差异。
2. **仅带来非代码说明减冗余（+0.5）**：实验组删掉了开头重复概括与“保持原有接口与行为”自述废话，将说明从 409 字符压缩至 264 字符（`signal` `1.5 → 2.0`），但净增仅 `+0.5`，未达本库 `+1.5` 正式收录门槛。
3. **适用边界提醒（呼应原论文结论）**：原论文自身在 500 题对比中也指出该规则高度依赖模型与多轮 Agent 仓库上下文（在多轮自主编辑大仓时能压降 ~40% 冗余代码，但对部分模型反降求解率，且禁止主动加错误处理在隐含边界缺陷场景可能误伤），因此诚实归入 `WATCHLIST` 留档。
