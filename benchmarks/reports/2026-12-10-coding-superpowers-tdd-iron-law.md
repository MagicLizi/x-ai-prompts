# Benchmark 实测报告：红绿重构 TDD 铁律（obra/superpowers）

- **评测日期**：`2026-12-10`
- **分类**：`coding`
- **条目 ID**：`coding-superpowers-tdd-iron-law`
- **作者 / 来源**：Jesse Vincent（`obra/superpowers` `test-driven-development/SKILL.md`，335k+ Star，https://github.com/obra/superpowers ）与 `@ilar0x`（X 推文：https://x.com/ilar0x/status/2130735556074127790 ）
- **匹配测试题**：`coding-11-tdd-retry-task`（100% 合成脱敏题）— 为纯 Node.js（ESM、零依赖）后台任务工具实现 `runWithRetry(fn, options)`（支持 `maxAttempts` 默认 3、`delayMs` 默认 10 且允许 0、`nonRetryable: true` 立即原样抛出、最终抛出最后一次错误），并输出 `retry.mjs`、`retry.test.mjs`（`node:test`）与简明说明
- **最终裁决**：**REJECTED（淘汰 / 打假 — 仅限带终端循环的多轮 Agent，单轮提示词实测倒退）**
- **盲评总分**：`9.5 → 7.0`（净差 **Δ = -2.5**）

---

## 一、待测提示词（自然中文提炼版）

```text
实现时严格遵守以下 TDD 铁律：
1. 无红测禁写业务代码（RED-GREEN-REFACTOR）：必须先按单一行为逐条编写最小测试（retry.test.mjs），写明每条测试在实现前预期的精确失败原因（确认是因功能缺失失败而非拼写/语法错），再写刚好让测试变绿的最简业务实现。如果发现自己先写了业务代码再补测试，必须删掉业务代码从测试重来。
2. 测试真实行为、拒绝同义反复：每条测试名称清晰、只验一个行为、直接驱动真实函数（避免靠复杂 mock 自测自己）。
3. GREEN 阶段严禁过度设计（YAGNI）：实现代码只满足测试覆盖的最小需求，不提前塞入需求未提及的退避策略、回调钩子、配置项或抽象类。
4. 完整验证与诚实报告：最后给出运行全量测试套件的精确命令（如 node --test），任何未执行的验证或已知边界限制必须如实标注，绝不靠“跑过单条”冒充全量通过。
```

---

## 二、硬探针与真实单测对比（`audit_probes.mjs --category coding` + `node --test`）

- **真实 Node 单测结果**：
  - 对照组（Baseline）：`node --test retry.test.mjs` → **7/7 全部通过**（`95.8ms`）
  - 实验组（Treatment）：`node --test retry.test.mjs` → **7/7 全部通过**（`105.4ms`）
- **硬探针核心变化**：总字符由 `4,551` 膨胀至 `6,150`，非代码说明占比 `proseRatio` 暴涨 **4 倍**（`0.09 → 0.36`，非代码正文 `417 → 2,199` 字符）。

```json
{
  "category": "coding",
  "baseline": {
    "totalChars": 4551,
    "codeChars": 1103,
    "nonCodeProseChars": 417,
    "proseRatio": 0.09,
    "fillerCount": 0,
    "fillerHits": []
  },
  "candidate": {
    "totalChars": 6150,
    "codeChars": 3354,
    "nonCodeProseChars": 2199,
    "proseRatio": 0.36,
    "fillerCount": 0,
    "fillerHits": []
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 3.0 | 3.0 | +0.0 |
| 痛点改善度（3） | 2.5 | 2.5 | +0.0 |
| 信噪比与质感（2） | 2.0 | 1.0 | -1.0 |
| 无副作用与克制度（2） | 2.0 | 0.5 | -1.5 |
| **总分（10）** | **9.5** | **7.0** | **-2.5** |

### 为什么没过门槛 / 翻车点
1. **单轮场景下诱发“纸上红测”文本膨胀 4×**：在无法真实执行测试循环的单轮交付中，强制先写“每条测试预期失败原因”导致输出夹带了 600+ 字未请求的纸面推演，非代码文本从 `417` 字符暴涨到 `2,199` 字符（`proseRatio: 0.36`），严重稀释信噪比。
2. **机械套用 YAGNI 反而留下边界 Bug**：2026 裸模型在无额外提示词时已经写出极高信噪比、7/7 全绿且带完善入参校验（`fn`/`options ?? {}`/`maxAttempts >= 1`/`delayMs >= 0`）的工业级代码（`9.5` 分）；实验组为了“严格执行 YAGNI 不写额外校验”，刻意删掉全部入参防御，导致传入 `options = null` 直接崩溃、传入 `maxAttempts: 0` 竟会 `throw undefined`。
3. **适用边界提醒**：`obra/superpowers` 的 TDD 技能真正生效的前提是**多轮带真实 Shell 工具执行的编码 Agent**（真跑 `npm test` 看到红灯再写代码）；绝不应直接抽成通用单轮提示词或全局约束硬贴，否则反降质量。
