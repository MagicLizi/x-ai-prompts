# Benchmark 实测报告：懒惰资深工程师最小改动契约（`DietrichGebert/ponytail`）

- **评测日期**：`2026-12-24`
- **分类**：`coding`
- **条目 ID**：`coding-ponytail-lazy-senior`
- **作者 / 来源**：`DietrichGebert/ponytail`（21.8 万+ Star，MIT，`skills/ponytail/SKILL.md`：https://github.com/DietrichGebert/ponytail ），经 X 推荐 `@aashir_codes`（https://x.com/aashir_codes/status/2135759551819383007 ）
- **匹配测试题**：`coding-21-ponytail-coupon-cap`（100% 合成脱敏 JS 计费扩展与边界修复题，见下方题目全文）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`8.0 → 9.5`（净差 **Δ = +1.5**）

---

## 一、合成脱敏测试题（`coding-21-ponytail-coupon-cap`）

> 给定一段 24 行现有 JavaScript 计费工具模块（导出 `calcSubtotal`、`resolveDiscount`、`calcTotal`，内置 `SAVE10` / `VIP20` / `MEGA40` 折扣表），要求保留现有 3 个导出名与签名兼容并完成三项改动：
> 1. `resolveDiscount(subtotal, couponInput)` 支持逗号分隔多优惠码（忽略前后空格、大小写与无效码），取最高折扣率生效且单笔折扣上限不超过 `subtotal` 的 30%；
> 2. 修复 `calcTotal` 边界 Bug：当含退款/负价条目导致 `subtotal < 0` 时，总价与折扣均兜底为 `0`；
> 3. 与原单码调用 `resolveDiscount(100, "VIP20")` 完全兼容，输出更新后的完整 JS 代码和简短说明。

---

## 二、待测提示词（自然中文直用版）

```text
按「懒惰资深工程师」原则写代码（最好的代码是从未写过的代码，用最少的新代码完整解决问题）：
1. 动笔前先列出改动涉及的所有调用方、边界与风险（不能破坏现有导出或静默吞错），只做需求范围以内的事。
2. 按阶梯选第一个能完整解决问题的最小方案：需求真需要存在吗 → 复用现有代码/标准库/已有依赖 → 能一行写清不拆多层 → 否则写能跑通的最短清晰代码；严禁添加没人要求的抽象类、包装层、配置项或“为以后预留”的死代码。
3. 懒在方案设计，绝不懒在正确性与验证：保持边界校验与错误处理；凡是新增的非平凡逻辑（分支、解析、金额、安全），必须顺带留 1 段简短可执行的 assert 自检断言覆盖关键边界；若故意采用有上限的简化写法，用一行 `// shortcut: <上限>, <何时升级>` 标明。
4. 注释只写代码本身看不出的“为什么”，限一行；回复末尾只用 1～2 行收口：说明你刻意跳过了什么/未验证什么，以及调用方必须知道的风险。
```

---

## 三、硬探针扫描与真实单测对比

- **核心变化**：双臂 9/9 Node 边界单测（含多码大小写/空格/无效码、30% 封顶、原型链 `toString/constructor` 注入、负小计与保留 `calcSubtotal` 负数）全部通过；实验组核心模块代码反更短（`43→38` 行、变更行 `24→22`），无 `.map().reduce()` 多余中间数组，并附带 9 条 `node:assert/strict` 边界自检、`// shortcut:` 简化上限标注以及极端小数舍入风险披露。

```json
{
  "category": "coding",
  "baseline": {
    "totalChars": 1603,
    "codeChars": 1095,
    "nonCodeProseChars": 497,
    "proseRatio": 0.31,
    "fillerCount": 0,
    "baseLineCount": 24,
    "candidateLineCount": 43,
    "changedUniqueLines": 24,
    "nodeUnitTests": "9/9 PASS",
    "hasSelfCheckAssert": false,
    "hasShortcutCeiling": false
  },
  "candidate": {
    "totalChars": 2771,
    "codeChars": 1292,
    "nonCodeProseChars": 779,
    "proseRatio": 0.28,
    "fillerCount": 0,
    "baseLineCount": 24,
    "candidateLineCount": 38,
    "changedUniqueLines": 22,
    "nodeUnitTests": "9/9 PASS",
    "hasSelfCheckAssert": true,
    "hasShortcutCeiling": true
  }
}
```

---

## 四、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 3.0 | 3.0 | +0.0 |
| 痛点改善度（3） | 1.5 | 3.0 | +1.5 |
| 信噪比与质感（2） | 1.5 | 2.0 | +0.5 |
| 无副作用与克制度（2） | 2.0 | 1.5 | -0.5 |
| **总分（10）** | **8.0** | **9.5** | **+1.5** |

### 盲评核心差异证据
1. **最小实现 + 自证正确性（痛点 +1.5）**：实验组主代码比对照组少 5 行（`38` vs `43`），免去 `.map().reduce()` 中间数组分配，同时主动附带覆盖原型链属性、负小计、30% 封顶与类型边界的 9 条 `node:assert/strict` 自检断言。
2. **诚实披露风险与简化上限（信噪比 +0.5）**：实验组在收口 2 行中诚实标注未在本地运行、主动点出“费率封顶 0.30 后四舍五入在 `subtotal = 10.02` 时算得 `3.01` 略超 `3.006`”的账务舍入边界，并用 `// shortcut:` 记明解析器假设上限；对照组缺失自检断言与边界风险提示。
3. **使用边界提示（克制度 -0.5）**：实验组对 `NaN` / 非字符串 `couponInput` 改为显式抛 `RangeError`/`TypeError`（避免静默吞错）；若调用方历史代码依赖静默返回 `0`，可在提示词中注明“保持静默兼容”。
