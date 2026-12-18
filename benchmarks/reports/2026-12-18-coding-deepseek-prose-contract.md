# Benchmark 实测报告：DeepSeek Harness 契约保真注释与诊断规范（`dsh-prose-standard`）

- **评测日期**：`2026-12-18`
- **分类**：`coding`
- **条目 ID**：`coding-deepseek-prose-contract`
- **作者 / 来源**：DeepSeek 官方 `deepseek-ai/deepseek-harness` 仓库 `.agents/skills/dsh-prose-standard/SKILL.md`（296,752+ Star：https://github.com/deepseek-ai/deepseek-harness/blob/master/.agents/skills/dsh-prose-standard/SKILL.md ）与 `@Jiaqi_HXING` X 热帖（118 赞 / 65 收藏：https://x.com/Jiaqi_HXING/status/2133387615672082911 ）
- **匹配测试题**：`coding-15-contract-comments-cleanup`（100% 合成脱敏题）— 清理重构 90 行 TypeScript 本地任务租约调度器 `leaseQueue.ts` 的 JSDoc、行内注释与报错诊断（清除代码复述、思维链残留与空泛工程黑话，补齐并发/过期/所有权隐藏契约，不改运行时行为与导出签名）
- **最终裁决**：**WATCHLIST（观望：边际有效 `+0.5`，未达 `+1.5` 主库门槛）**
- **盲评总分**：`8.5 → 9.0`（净差 **Δ = +0.5**）

---

## 一、待测提示词（自然中文直用版）

```text
撰写或清理代码注释、JSDoc、技术文档与报错文案时，严格遵守 DeepSeek Harness 契约保真标准：
1. 先保契约，再砍废话：只保留调用方、实现方或维护者依赖的「契约」（前置/后置条件、不变量、所有权、副作用、失败模式、时序与并发顺序、取消与持久化语义），清除所有思维链推演痕迹（如“先检查…再…/为了确保我们…”）、重复表述和装饰性修饰；绝不为了压短字数而删掉关键事实。
2. 完整命题守恒：改写任何一句说明前，先核对其中是否包含「主体与动作、条件/时机/顺序、情态词（必须/允许/绝不）、否定保证与例外、失败后果」；只要会削弱任意一条事实，就必须保留。
3. 注释只写代码表达不了的东西：删掉复述代码字面逻辑的注释；若公共 JSDoc 漏写了返回值区分、抛错/拒绝条件、副作用、所有权或过期边界，必须主动补齐，不要只做单向删减。
4. 慎用空泛工程黑话：使用「契约 / 边界 / 形态 / 表面 / 接缝 / 门禁」等抽象词前先自检——换成具体的规则名、字段、类型、校验时机或失败原因是否更直白。
5. 报错诊断直指根因：每条错误信息必须点明出错对象/路径、违反的具体规则，以及不显而易见的修正方式；剔除内部执行过程播报。
```

---

## 二、硬探针扫描与单元测试等价性验证

- **核心变化**：双臂均 100% 通过全部 8 项 Node 原生 TypeScript 运行时等价性单元测试（`ttlMs` 边界抛错、浅拷贝隔离、同 `ownerId` 不可重入、`renew` 正常续期与 3 类异常、过期接管 `attempts` 递增、`release` 清理与 `attempts` 重置），且 `fillerCount=0`。但实验组代码字符量膨胀 `+53%`（`4171 → 6379`，变更行 `47 → 78`）。

```json
{
  "category": "coding",
  "unitTests": { "baseline": "8/8 PASS", "candidate": "8/8 PASS" },
  "baseline": {
    "totalChars": 5354,
    "codeChars": 4171,
    "nonCodeProseChars": 1174,
    "proseRatio": 0.22,
    "fillerCount": 0,
    "baseLineCount": 90,
    "candidateLineCount": 107,
    "changedUniqueLines": 47
  },
  "candidate": {
    "totalChars": 7695,
    "codeChars": 6379,
    "nonCodeProseChars": 1307,
    "proseRatio": 0.17,
    "fillerCount": 0,
    "baseLineCount": 90,
    "candidateLineCount": 151,
    "changedUniqueLines": 78
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 3.0 | 3.0 | 0.0 |
| 痛点改善度（3） | 2.0 | 3.0 | +1.0 |
| 信噪比与质感（2） | 1.5 | 1.5 | 0.0 |
| 无副作用与克制度（2） | 2.0 | 1.5 | -0.5 |
| **总分（10）** | **8.5** | **9.0** | **+0.5** |

### 盲评核心差异证据与观望原因
1. **痛点改善非常扎实（`2.0 → 3.0`）**：实验组补齐了对照组漏掉的两条关键隐藏并发契约——`acquire` 对同一 `ownerId` 同样**不可重入**（未过期仍返回 `null`，必须改用 `renew`）以及 `renew` 失败时不删除过期条目以保留 `attempts` 计数；同时每条报错均附带可执行的修正指引（如 `call acquire() first`、`stop work or call acquire() after expiry`）。
2. **未能跨越 `+1.5` 门槛的根因**：一是 2026 裸模型在单文件注释清理任务上已能给出 `8.5` 分高质量版本（已自主删清推演残留与黑话并拆分 4 条精准错误）；二是实验组为了“补齐契约”在三个方法上逐一写出复述 TS 签名的 `@param` 样板标签，并在报错中出现 `LeaseQueue.renew(${taskId}): ... for taskId "${taskId}"` 轻微重复，导致代码体积膨胀 53%，在克制度维度倒扣 `-0.5`。
3. **适用边界**：更适合大型多模块代码库批量做公共 API / 诊断文案审计，或显式补充“不要重复写 TS 签名已表达的 `@param` 样板”后再复测。
