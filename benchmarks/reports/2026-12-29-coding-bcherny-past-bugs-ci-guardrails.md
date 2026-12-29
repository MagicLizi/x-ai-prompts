# Benchmark 实测报告：老仓库「历史故障复盘 → 静态 CI 护栏」迭代加固提示词（`@bcherny`）

- **评测日期**：`2026-12-29`
- **分类**：`coding`
- **条目 ID**：`coding-bcherny-past-bugs-ci-guardrails`
- **作者 / 来源**：Boris Cherny（`@bcherny`，Claude Code 作者，X 原帖 1,916 赞 / 2,772 收藏：https://x.com/bcherny/status/2136982002243101156 ）
- **匹配测试题**：`coding-20261229-brownfield-guardrails`（100% 合成脱敏题：虚构历史 TypeScript 订单结算服务近半年反复出现 5 类线上回归——① 元/分金额混用算错 100 倍、② 新增枚举 `'PARTIAL_REFUND'` 后 `switch` 静默走 `default`、③ 排查时误提交 `console.log(userSessionToken)`、④ `forEach(async ...)` 静默吞掉扣款异常、⑤ 业务代码直接篡改全局共享 `DEFAULT_FEE_CONFIG`——要求给出可落地的防回归加固方案与核心代码/配置）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`6.5 → 8.5`（净差 **Δ = +2.0**）

---

## 一、待测提示词（自然中文直用版）

> 原文：*"Look at every past bug and regression, and implement the ci checks that would have prevented them. Prefer simple checks like using types and lint rules where possible. Make sure your fixes are robust and won’t quickly regress as the codebase evolves. Hill climb until you find the guardrails that would have prevented 90% of past breakages."*

```text
先复盘历史上的每一类 Bug 与回归事故，再补上原本就能拦住它们的 CI 护栏。优先选用类型约束和静态 Lint 规则这类简单、低脆性的防线，而不是脆弱的堆砌单测；确保每条规则稳健、不会随代码演进很快失效，持续迭代收紧护栏，直到能静态拦住 90% 以上的历史故障。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category coding`）

- **核心变化**：双臂客套废话均为 `0`；实验组总长 `12252` 字符（对照 `9184` 字符），开篇即输出「历史事故 → 根因 → 静态防线 → 静态拦截率」映射总表，并把防线完整下沉到双向 Branded Types（`Yuan` + `Cents`）、`eslint.config.mjs` 反绕过规则（`no-explicit-any`、`eslint-comments/no-unlimited-disable`、`require-description`、`no-restricted-syntax`）、`tests/` & `logger.ts` 目录豁免及 GitHub Actions `ci-guardrails.yml`（`tsc --noEmit` + `eslint --max-warnings=0` + `gitleaks`）。

```json
{
  "category": "coding",
  "baseline": {
    "totalChars": 9184,
    "codeChars": 1409,
    "nonCodeProseChars": 3010,
    "proseRatio": 0.33,
    "fillerCount": 0
  },
  "candidate": {
    "totalChars": 12252,
    "codeChars": 1186,
    "nonCodeProseChars": 4667,
    "proseRatio": 0.38,
    "fillerCount": 0
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 2.5 | 2.5 | +0.0 |
| 痛点改善度（3） | 1.5 | 2.5 | +1.0 |
| 信噪比与质感（2） | 1.5 | 2.0 | +0.5 |
| 无副作用与克制度（2） | 1.0 | 1.5 | +0.5 |
| **总分（10）** | **6.5** | **8.5** | **+2.0** |

### 盲评核心差异证据
1. **双向类型防呆 vs 隐蔽漏洞（痛点 +1.0）**：实验组同时对 `Yuan` 和 `Cents` 做 Branded Types，从编译期彻底拦住把 `Cents` 误传给 `yuanToCents` 二次乘 100 的事故；而对照组 `yuanToCents(yuan: number | string)` 因 `Cents` 兼容 `number` 留下类型逃逸洞，且其 `cents()` 与正则禁止负数，反而会误伤本案刚新增的 `'PARTIAL_REFUND'` 退款负金额。
2. **封死静态防线逃生门 + 完整 CI 闭环（质感 +0.5，克制 +0.5）**：实验组显式禁用 `no-explicit-any`、`@ts-ignore` 与无理由 `eslint-disable`，补齐 `ci-guardrails.yml`（`tsc --noEmit` + `eslint . --max-warnings=0` + `gitleaks`），并为 `logger.ts`、`scripts/**`、`tests/**` 配置 overrides 避免误伤正常入口；对照组虽写了 `class Secret` 包装类，但缺少反绕过规则、CI 工作流与测试目录豁免，且强改凭证为包装类对历史老仓库侵入成本偏高。
