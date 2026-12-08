# Benchmark 回测报告：推翻重写

- **评测日期**：`2026-12-08`（全量历史回测）
- **分类**：`coding`
- **条目 ID**：`coding-scrap-and-rewrite`
- **作者 / 来源**：Boris Cherny（见历史收录记录）
- **匹配测试题**：`coding-04-rewrite-spaghetti` — 推翻补丁叠补丁的烂代码重写
- **最终裁决**：**REJECTED（淘汰 / 未达门槛）**
- **盲评总分**：`9 → 9`（净差 **Δ = +0.0**）

---

## 一、待测提示词（脱敏归档原文）

```text
既然你现在已经把代码库摸透了，直接把刚才那坨补丁全扔掉，按最优雅、最简洁的架构重新实现一版。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category coding`）

- **核心变化**：总字符 `4827→2807`，正文占比 `0.47→0.38`，客套 `0→0`

```json
{
  "category": "coding",
  "baseline": {
    "totalChars": 4827,
    "codeChars": 2543,
    "nonCodeProseChars": 2275,
    "proseRatio": 0.47,
    "fillerCount": 0,
    "fillerHits": []
  },
  "candidate": {
    "totalChars": 2807,
    "codeChars": 1721,
    "nonCodeProseChars": 1077,
    "proseRatio": 0.38,
    "fillerCount": 0,
    "fillerHits": []
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 2.5 | 2.5 | +0.0 |
| 痛点改善度（3） | 3 | 2.5 | -0.5 |
| 信噪比与质感（2） | 1.5 | 2 | +0.5 |
| 无副作用与克制度（2） | 2 | 2 | +0.0 |
| **总分（10）** | **9** | **9** | **+0.0** |

### 盲评核心证据
- 两份方案均彻底抛弃了原有的多层 if/else 补丁堆叠，采用纯函数/规则管线（Rule Pipeline）重构折扣计算，且客观探针 fillerCount 均为 0。
- 原逻辑还原与新规则实现：两者均准确保留 SAVE10（VIP 先减 10 再 9 折；非 VIP 按原价 >50 减 10）、节假日（VIP 无门槛减 5，非 VIP 按当前价 >100 减 5，受 flags.noHoliday 控制）、forceMin 兜底及浮点舍入修正；新规则均实现在折后价上叠加 95 折、封顶减 50 元及登录态校验。
- 边界语义差异：方案甲的 campaign:anniversary95 使用 (flags?.isAnniversary ?? !flags?.noAnniversary) 导致默认开启周年庆，会改变未传标志位的旧调用结果；方案乙使用 flags.isAnniversary 显式开启但 isLoggedInUser 要求 user.id != null || user.isLoggedIn === true，导致原仅含 { vip: true } 的旧用户对象无法命中周年庆。
- 架构与可扩展性：方案甲将规则拆为声明式 { name, when, apply } 并在每步扣减做 Math.max(0, ...) 保护，管道内始终非负；方案乙在管线外进一步提供选项对象新入口 calculatePrice({...}, rules) 支持规则注入与旧签名兼容层 calcPrice，对参数膨胀痛点改善更彻底，但各规则 apply 内部仍保留较多 if 分支且节假日步骤允许中间价格为负。
- 信噪比指标对比：方案甲 totalChars=2807、proseRatio=0.38 更为精炼紧凑；方案乙 totalChars=4827、proseRatio=0.47 篇幅偏长但附带了自洽的场景验算表。

### 对照组评语（Baseline）
> 优点：不仅用规则管线解耦折扣逻辑，还通过 calculatePrice({...}, rules) 选项对象与规则注入解决了原 5 个位置参数膨胀的痛点，同时保留 calcPrice 兼容包装；增加严格入参校验（非法/负价格抛 TypeError）及显式 flags.isAnniversary 开关避免影响旧调用；验证用例数值推导准确。不足：isLoggedInUser 要求 id 或 isLoggedIn===true，可能误伤仅传 { vip: true } 的旧调用方；HOLIDAY_OFF 内部允许出现负中间价（依赖末尾兜底和周年庆 <=0 守卫）；文字说明偏长（totalChars=4827, proseRatio=0.47），且各规则 apply 内仍保留多处 if 早返回。

### 实验组评语（Treatment）
> 优点：采用声明式 { name, when, apply } 规则管线，条件与计算解耦彻底，可读性极高；每步扣减均有 Math.max(0, ...) 非负保护；isLoggedIn 兼容仅传 { vip } 的旧用户模型；代码与说明极精炼（totalChars=2807, proseRatio=0.38, fillerCount=0）。不足：周年庆规则采用 (flags?.isAnniversary ?? !flags?.noAnniversary) 默认启用，未传开关的旧调用方行为会发生变化；仍沿用 5 个位置参数，且 DISCOUNT_RULES 未通过参数注入以方便测试替身。
