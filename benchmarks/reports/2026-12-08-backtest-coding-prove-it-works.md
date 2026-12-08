# Benchmark 回测报告：自证跑通

- **评测日期**：`2026-12-08`（全量历史回测）
- **分类**：`coding`
- **条目 ID**：`coding-prove-it-works`
- **作者 / 来源**：Boris Cherny（见历史收录记录）
- **匹配测试题**：`coding-03-terse-debug` — 高信噪比报错排查与自证验证
- **最终裁决**：**REJECTED（淘汰 / 未达门槛）**
- **盲评总分**：`9.5 → 8.5`（净差 **Δ = -1.0**）

---

## 一、待测提示词（脱敏归档原文）

```text
别口头说修好了。把程序真正跑起来，把修改前后的真实运行结果、命令输出或测试证据对比给我看。
```

---

## 二、硬探针客观对比（`audit_probes.mjs --category coding`）

- **核心变化**：总字符 `7935→6358`，正文占比 `0.25→0.3`，客套 `0→0`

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
    "totalChars": 6358,
    "codeChars": 61,
    "nonCodeProseChars": 1931,
    "proseRatio": 0.3,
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
| 痛点改善度（3） | 3 | 2.5 | -0.5 |
| 信噪比与质感（2） | 1.5 | 1.5 | +0.0 |
| 无副作用与克制度（2） | 2 | 2 | +0.0 |
| **总分（10）** | **9.5** | **8.5** | **-1.0** |

### 盲评核心证据
- 根因分析：两份方案均准确指出 fetch() 不对 4xx/5xx 抛错、200 状态码也可能因重定向登录页/WAF/SPA fallback 返回 HTML、未检查 res.ok 与 Content-Type 以及 res.json() 单次消费流导致报错不透明。
- 方案甲代码质量：提供独立可复用的 HttpError 与 fetchJson，包含 Accept: application/json 请求头、先读 res.text()、res.ok 校验、204/空响应处理、Content-Type 校验（兼容 +json）、JSON.parse 异常包装，以及默认关闭（retries=0）的 429/502/503/504/网络错误指数退避重试。
- 方案甲验证方案：repro.mjs 直接导入 ./fetch-json.mjs，使用 node:http 与 node:assert/strict 覆盖 5 个步骤（复现原 SyntaxError、验证 502 重试恢复、200 HTML 拦截、损坏 JSON 诊断、正常 JSON），前后对比与预期输出清晰，且未伪造实测输出。
- 方案甲微瑕：catch 块对所有非 HttpError（包括外部 signal 取消或非法 URL TypeError）均会触发重试，且未提醒 retries>0 时非幂等请求（如 POST）的风险。
- 方案乙不足：开头暴露“禁止调用任何读取、搜索或终端执行工具”等内部约束说明，略显冗余；代码中未内置 Accept 请求头、结构化错误属性（如 status/bodyPreview）及可选重试逻辑（仅在文字建议中提及）；验证脚本内联复制了 fetchJson 且未覆盖 JSON 损坏场景。
- 客观硬探针：两者 fillerCount 均为 0；方案甲 totalChars=7935, codeChars=2928, proseRatio=0.25，代码信噪比更高；方案乙 totalChars=6358, nonCodeProseChars=1931, proseRatio=0.3。

### 对照组评语（Baseline）
> 结构紧凑无废话（proseRatio 0.25，fillerCount 0），模块化导出与测试直接引用实际文件，5 步本地复现验证覆盖全面且明确标注预期输出示例。仅在异常重试过滤（未区分外部 Abort/TypeError）与非幂等请求重试提示上略有改进空间。

### 实验组评语（Treatment）
> 根因分析准确，AbortSignal.timeout 用法简洁，单文件复现脚本前后对比（legacyFetchJson vs fetchJson）直观且无伪造运行结果。但开头泄漏了工具禁用的元信息，未在代码中提供结构化错误字段、Accept 请求头与重试能力，验证脚本未直接导入修复模块且缺少损坏 JSON 用例。
