# Benchmark 回测报告：仓库规则审计与盲法消融

- **评测日期**：`2026-12-08`（全量历史回测）
- **分类**：`coding`
- **条目 ID**：`coding-poteto-context-ablation`
- **作者 / 来源**：@poteto（https://x.com/poteto/status/2128595523787431957）
- **匹配测试题**：`coding-06-rules-audit` — 臃肿仓库 AGENTS.md 规则盘点与门禁化
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`6.5 → 9`（净差 **Δ = +2.5**）

---

## 一、待测提示词（脱敏归档原文）

```text
盘点当前仓库里所有给 AI 看的规则文档（AGENTS.md / CLAUDE.md / rules / skills）：
1. 凡是能转成 Lint、类型检查、单测或 CI 校验的规则，全部改成确定性的代码门禁，并从文档里删掉；
2. 剩下的软规则，设计对照消融测试验证它是否真的有正向效果，没被证明有用的全部删掉。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category coding`）

- **核心变化**：总字符 `4079→5627`，正文占比 `0.67→0.97`，客套 `0→0`

```json
{
  "category": "coding",
  "baseline": {
    "totalChars": 4079,
    "codeChars": 183,
    "nonCodeProseChars": 2739,
    "proseRatio": 0.67,
    "fillerCount": 0,
    "fillerHits": []
  },
  "candidate": {
    "totalChars": 5627,
    "codeChars": 43,
    "nonCodeProseChars": 5484,
    "proseRatio": 0.97,
    "fillerCount": 0,
    "fillerHits": []
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 1.5 | 3 | +1.5 |
| 痛点改善度（3） | 1.5 | 3 | +1.5 |
| 信噪比与质感（2） | 1.5 | 1.5 | +0.0 |
| 无副作用与克制度（2） | 2 | 1.5 | -0.5 |
| **总分（10）** | **6.5** | **9** | **+2.5** |

### 盲评核心证据
- 规则归类与精简度：方案甲将规则 1/2/4/5/6/7 及规则 9 的可回滚与高危 DDL 检测全部下沉为工程门禁并从文档删除，规则 3/8/10 原则上删除，最终 AGENTS.md 仅留 0~1 条边界规则；方案乙仍将规则 5(Logging)、6(Secrets)、7(API 复数命名)、8(可选注释规则) 保留或润色写入 AGENTS.md。
- 对照消融与实测验证（核心标准 2）：方案甲专章设计了 A/B 对照消融框架（Baseline vs 单条规则 Treatment，15~20 个任务×3 次运行）及各软规则的具体指标（盲评有效率、过期文档误导率、高危召回率/低危误报率）；方案乙完全未提出任何消融或实测验证方案，仅止步于分类、给基础配置与重写模板。
- 落地配置建议（核心标准 3）：方案甲覆盖全量可门禁项，补充了 OpenAPI Spectral/路由单测（pluralize+白名单）、TS 契约检查、CI 迁移闭环测试（up->down->up）及 squawk/atlas + CODEOWNERS；方案乙给出了 tsconfig/ESLint/Prettier/gitleaks 基础配置，但未给出规则 7 自动化方案与规则 9 回滚 CI 检测，且出现“ESLint 禁用 console 同时又在 AGENTS.md 重复写禁用 console.log”的冗余以及 max-lines-per-function 设为 warn 的弱约束。
- 客观硬探针指标对比：方案甲 totalChars=5627, codeChars=43, proseRatio=0.97, fillerCount=0，说明工程论证充分但偏长且多为行内散文描述、独立可复制代码块偏少；方案乙 totalChars=4079, codeChars=183, proseRatio=0.67, fillerCount=0，篇幅更紧凑、配置与模板代码块比例更高。

### 对照组评语（Baseline）
> 篇幅紧凑且信噪比尚可（totalChars=4079、codeChars=183、proseRatio=0.67、fillerCount=0），提供了可直接复制的 ESLint/Prettier 与精简 AGENTS.md 模板；但存在配置自相矛盾（规则 5 已交 ESLint error 却仍在 AGENTS.md 写禁止 console.log，规则 4 用 warn 缺乏阻断力），且完全缺失消融/实测验证设计，未能彻底替代“重写润色”。

### 实验组评语（Treatment）
> 工程拆解极细，零废话（fillerCount=0），对规则 3 过期毒害、规则 7 路由自动化、规则 9 拆分为 CI 回滚闭环+DDL 门禁+交互确认边界均具高工程质感；但硬探针显示 totalChars=5627、proseRatio=0.97、codeChars=43，配置多散落在行内描述而非集中成可直接复制的配置块，且消融实验设计（多组 15~20 任务×3 次运行）偏重。
