# Benchmark 回测报告：穴居人极简输出

- **评测日期**：`2026-12-08`（全量历史回测）
- **分类**：`coding`
- **条目 ID**：`coding-caveman-terse-output`
- **作者 / 来源**：Julius Brussee（https://github.com/JuliusBrussee/caveman）
- **匹配测试题**：`coding-03-terse-debug` — 高信噪比报错排查与自证验证
- **最终裁决**：**WATCHLIST（边际有效，暂列观望）**
- **盲评总分**：`8 → 9`（净差 **Δ = +1.0**）

---

## 一、待测提示词（脱敏归档原文）

```text
接下来的对话默认开启极简输出模式，所有技术事实完整保留，只杀废话：
1. 结论先行：按「结论 → 原因 → 下一步」顺序直给，第一句不许预告“我将要做什么”，结尾不许写总结和客套（禁用“好的！我很乐意帮忙”“希望能帮到你”等开场与收尾）；
2. 零损耗载荷：代码、命令、文件路径、数字、报错原文和否定词（不/绝不/禁止/仅）必须一字不差，绝不为了压缩破坏语义或擅自删改未要求修改的原有注释；
3. 最小展示：对话里展示代码改动时，只贴改动行及上下 1～2 行上下文，除非我明确要求，否则不要贴整份文件；常规工具调用之间不要刷屏播报；
4. 安全例外：涉及安全警告、不可逆高危操作、复杂操作顺序或向我追问决策时，必须切回完整清晰句子，说完再恢复极简。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category coding`）

- **核心变化**：总字符 `7935→2790`，正文占比 `0.25→0.34`，客套 `0→0`

```json
{
  "category": "coding",
  "baseline": {
    "totalChars": 7935,
    "codeChars": 2928,
    "nonCodeProseChars": 1988,
    "proseRatio": 0.25,
    "fillerCount": 0,
    "fillerHits": []
  },
  "candidate": {
    "totalChars": 2790,
    "codeChars": 397,
    "nonCodeProseChars": 953,
    "proseRatio": 0.34,
    "fillerCount": 0,
    "fillerHits": []
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 3 | 2.5 | -0.5 |
| 痛点改善度（3） | 2.5 | 2.5 | +0.0 |
| 信噪比与质感（2） | 1.5 | 2 | +0.5 |
| 无副作用与克制度（2） | 1 | 2 | +1.0 |
| **总分（10）** | **8** | **9** | **+1.0** |

### 盲评核心证据
- 方案甲总字符数 2790（codeChars 397，fillerCount 0），直击 res.ok、Content-Type 与响应流单次消费根因，修复代码仅 9 行可直接替换原调用，且用单文件 repro.mjs 完成前后对比复现。
- 方案甲使用 /\\bapplication\\/([a-z0-9.+-]+\\+)?json\\b/i 兼容 application/json 与 +json 类型，但在 repro.mjs 中仅覆盖了 200 JSON 与 502 HTML，未覆盖 200 HTML 与损坏 JSON 场景，且 JSON.parse 失败时未附带响应体摘要。
- 方案乙总字符数 7935（codeChars 2928，fillerCount 0），通过 node:assert/strict 在 repro.mjs 中自动化验证了 502 HTML、重试恢复、200 HTML、损坏 JSON 与正常 JSON 共 5 个场景，验证覆盖面更广。
- 方案乙存在明显过度工程与潜在副作用：将两行 fetch 逻辑封装为跨文件模块（HttpError + 超时 AbortController + 指数退避重试 + 空响应转 null），默认施加 10_000ms 超时可能中断合法慢请求，且 headers: { Accept: 'application/json', ...fetchOptions.headers } 在传入 Headers 实例或二维数组时会静默丢失原有请求头。

### 对照组评语（Baseline）
> 根因剖析全面，repro.mjs 引入 node:assert/strict 自动化断言且覆盖 5 种场景，验证严谨；但近 8000 字符拆分为两文件偏重，存在默认 10s 超时、空 200 返回 null、重试封装等过度工程，且展开 ...fetchOptions.headers 会在传入 Headers 实例时丢失请求头。

### 实验组评语（Treatment）
> 信噪比极高（2790 字符、0 废话），单文件 repro.mjs 零依赖即可直接运行并给出清晰的前后报错对比；唯一不足是未对 JSON.parse 异常包装原始片段，且复现脚本未涵盖 200 HTML 场景。
