#!/usr/bin/env node
/**
 * Data-driven Swiss Editorial Benchmark Poster generator.
 * Reads state/seen.json (single source of truth) and outputs benchmarks/.tmp/benchmark-poster.html
 * ready for Retina screenshot capture -> benchmarks/assets/benchmark-leaderboard.png.
 *
 * Zero external dependencies. Public-safe & 100% sanitized.
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const SEEN_PATH = path.join(ROOT, "state/seen.json");
const OUT_DIR = path.join(ROOT, "benchmarks/.tmp");
const OUT_HTML = path.join(OUT_DIR, "benchmark-poster.html");

const CAT_CN = {
  coding: "写代码",
  visual: "做视觉",
  gamedev: "做游戏",
  writing: "写作人设"
};

function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function fmtDelta(d) {
  const n = Number(d ?? 0);
  const sign = n > 0 ? "+" : "";
  return `${sign}${n.toFixed(1)}`;
}

function fmtScore(s) {
  const n = Number(s ?? 0);
  return Number.isInteger(n) ? `${n}.0` : String(n);
}

function shortText(s, maxLen) {
  const clean = String(s ?? "").replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  return clean.slice(0, maxLen - 1) + "…";
}

function extractFailureClause(s) {
  const clean = String(s ?? "").replace(/\s+/g, " ").trim();
  const m = clean.match(/(?:主要扣分点|主要问题|不足|扣分点|但|不过|反而)[：:，, ]*([^。；;]+)/);
  if (m && m[1].trim().length >= 6) return m[1].trim();
  return clean;
}

function getOneLineDesc(entry) {
  if (entry.shortSummary) return shortText(entry.shortSummary, 34);
  const rpt = entry.benchmark?.reportPath || entry.reportPath;
  if (rpt) {
    const full = path.join(ROOT, rpt);
    if (fs.existsSync(full)) {
      const md = fs.readFileSync(full, "utf8");
      const mCore = md.match(/- \*\*核心变化\*\*：([^\n]+)/);
      if (mCore) {
        const cleaned = mCore[1].replace(/`/g, "").trim();
        if (cleaned.length >= 6 && !cleaned.includes("无探针")) return shortText(cleaned, 36);
      }
    }
  }
  if (entry.reason) return shortText(entry.reason, 34);
  if (entry.author) return `来源：${entry.author}`;
  return "隔离 A/B 盲测验证";
}

const seen = JSON.parse(fs.readFileSync(SEEN_PATH, "utf8"));
const entries = seen.entries || [];
const rejectedExtras = (seen.rejectedEntries || []).filter(
  (r) => !entries.some((e) => e.slug === r.slug)
);

const allRecords = [];
for (const e of entries) {
  const b = e.benchmark || {};
  const verdict = b.verdict || (e.status === "accepted" ? "pass" : e.status) || "legacy-untested";
  if (verdict === "legacy-untested") continue;
  const watchMatch = (seen.watchlistEntries || []).find((w) => w.slug === e.slug);
  const rejMatch = (seen.rejectedEntries || []).find((r) => r.slug === e.slug);
  allRecords.push({
    slug: e.slug,
    category: e.category,
    title: e.title,
    author: e.author || "",
    verdict,
    mode: b.mode || watchMatch?.mode || rejMatch?.mode || "direct",
    baselineScore: b.baselineScore ?? 0,
    treatmentScore: b.treatmentScore ?? 0,
    delta: b.delta ?? 0,
    testedAt: b.testedAt || e.addedAt || "",
    reportPath: b.reportPath || watchMatch?.reportPath || rejMatch?.reportPath || null,
    reason: watchMatch?.reason || rejMatch?.reason || "",
    shortSummary: b.shortSummary || watchMatch?.shortSummary || rejMatch?.shortSummary || ""
  });
}

for (const r of rejectedExtras) {
  allRecords.push({
    slug: r.slug,
    category: r.category,
    title: r.title,
    author: r.author || "",
    verdict: "rejected",
    mode: r.mode || "calibration",
    baselineScore: r.baselineScore ?? 0,
    treatmentScore: r.treatmentScore ?? 0,
    delta: r.delta ?? 0,
    testedAt: r.testedAt || "",
    reportPath: r.reportPath || null,
    reason: r.reason || "",
    shortSummary: r.shortSummary || ""
  });
}

const passRecs = allRecords
  .filter((x) => x.verdict === "pass")
  .sort((a, b) => b.delta - a.delta || b.treatmentScore - a.treatmentScore);

const watchRecs = allRecords
  .filter((x) => x.verdict === "watchlist")
  .sort((a, b) => {
    const am = a.mode === "external-media-limited" ? 1 : 0;
    const bm = b.mode === "external-media-limited" ? 1 : 0;
    if (am !== bm) return am - bm;
    return b.delta - a.delta;
  });

const rejRecs = allRecords
  .filter((x) => x.verdict === "rejected")
  .sort((a, b) => a.delta - b.delta);

const totalRealPrompts = entries.length;
const totalBenchmarked = allRecords.length;
const passRate = totalRealPrompts ? Math.round((passRecs.length / totalRealPrompts) * 100) : 0;
const updatedDate = (seen.lastUpdatedAt || new Date().toISOString()).slice(0, 10);

const extLimitedCount = watchRecs.filter((w) => w.mode === "external-media-limited").length;
const condCount = watchRecs.filter((w) => w.mode === "conditional" || (w.mode === "direct" && w.delta < 0)).length;
const marginalCount = Math.max(0, watchRecs.length - extLimitedCount - condCount);

const maxDeltaScale = Math.max(6.0, ...passRecs.map((x) => Number(x.delta) + 0.5));
const thresholdPct = ((1.5 / maxDeltaScale) * 100).toFixed(2);

const topPassShown = passRecs.slice(0, 12);
const topRejShown = rejRecs.slice(0, 6);

const passRowsHtml = topPassShown
  .map((x, idx) => {
    const rankStr = String(idx + 1).padStart(2, "0");
    const rankCls = idx < 3 ? "rank top3" : "rank";
    const barCls = x.delta >= 3.5 ? "strong" : x.delta >= 2.5 ? "mid" : "base";
    const pct = Math.min(100, Math.max(8, (x.delta / maxDeltaScale) * 100)).toFixed(1);
    const authorShort = x.author && x.author !== "社区整理" ? x.author.split("/")[0].replace(/\([^)]*\)/g, "").trim() : "";
    const authorTag = authorShort && authorShort.length <= 14 ? `（${authorShort}）` : "";
    const titleFull = `${x.title}${authorTag}`;
    const subDesc = getOneLineDesc(x);
    return `    <div class="pass-row">
      <span class="${rankCls}">${rankStr}</span>
      <span class="cat-pill">${esc(CAT_CN[x.category] || x.category)}</span>
      <div class="p-info"><span class="p-name">${esc(shortText(titleFull, 30))}</span><span class="p-desc">${esc(subDesc)}</span></div>
      <div class="bar-track"><div class="bar-fill ${barCls}" style="width:${pct}%"></div></div>
      <div class="score-col"><span class="score-raw">${fmtScore(x.baselineScore)} → ${fmtScore(x.treatmentScore)}</span><span class="score-delta">${fmtDelta(x.delta)}</span></div>
    </div>`;
  })
  .join("\n");

const maxNegScale = Math.max(3.0, ...topRejShown.map((x) => Math.abs(Math.min(0, x.delta)) + 0.4));

const rejRowsHtml = topRejShown
  .map((x) => {
    const isSat = x.delta >= -0.5 && x.baselineScore >= 9.0;
    const isCal = x.mode === "calibration";
    const mag = isCal ? 1.0 : Math.max(0.55, Math.abs(Math.min(0, x.delta)));
    const pct = Math.min(92, Math.max(16, (mag / maxNegScale) * 100)).toFixed(0);
    const deltaLabel = isCal ? "去AI味 -0.5" : fmtDelta(x.delta);
    const whyText = shortText(x.shortSummary || extractFailureClause(x.reason) || (isSat ? "2026 裸模型单轮已高分，天花板饱和" : "未达 +1.5 门槛或存在过度工程"), 22);
    return `      <div class="rej-row">
        <div>
          <div class="rej-name">${esc(shortText(x.title, 18))}</div>
          <div class="rej-why">${esc(whyText)}</div>
        </div>
        <div class="rej-bar-track"><div class="rej-bar-fill${isSat ? " sat" : ""}" style="width:${pct}%"></div></div>
        <div class="rej-score"><span class="rej-delta${isSat ? " sat" : ""}">${esc(deltaLabel)}</span><span class="rej-raw">${fmtScore(x.baselineScore)} → ${fmtScore(x.treatmentScore)}</span></div>
      </div>`;
  })
  .join("\n");

const watchChipsHtml = [
  ...watchRecs
    .filter((w) => w.mode !== "external-media-limited" && w.delta > 0)
    .slice(0, 7)
    .map((w) => `        <span class="w-chip">${esc(shortText(w.title, 11))}<span>${fmtDelta(w.delta)}</span></span>`),
  ...watchRecs
    .filter((w) => w.mode === "conditional" || (w.mode === "direct" && w.delta <= 0))
    .slice(0, 2)
    .map((w) => `        <span class="w-chip muted">${esc(shortText(w.title, 10))}（${fmtDelta(w.delta)} · 按需）</span>`),
  ...(extLimitedCount > 0
    ? [`        <span class="w-chip muted">${extLimitedCount} 条外部视频/生图模型（待出片复测）</span>`]
    : [])
].join("\n");

const passMin = passRecs.length ? fmtDelta(passRecs[passRecs.length - 1].delta) : "+1.5";
const passMax = passRecs.length ? fmtDelta(passRecs[0].delta) : "+5.5";

const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>X AI Prompt Benchmark — ${esc(updatedDate)}</title>
<style>
  :root {
    --bg: #F5F2EA;
    --surface: #FCFBF8;
    --surface-2: #EFECE3;
    --ink: #151513;
    --ink-2: #524E47;
    --ink-3: #837D72;
    --line: #DCD5C7;
    --line-strong: #BDB4A3;
    --pass: #0D7A5F;
    --pass-bg: #E3F3ED;
    --pass-ink: #085541;
    --watch: #A8640C;
    --watch-bg: #FBF1DF;
    --rej: #C73828;
    --rej-bg: #FBEAE7;
    --rej-ink: #942216;
    --sans: "PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", -apple-system, BlinkMacSystemFont, sans-serif;
    --mono: "SF Mono", "JetBrains Mono", Menlo, ui-monospace, monospace;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  html, body {
    width: 1200px;
    background: var(--bg);
    color: var(--ink);
    font-family: var(--sans);
    font-variant-numeric: tabular-nums;
    -webkit-font-smoothing: antialiased;
  }

  .poster {
    width: 1200px;
    padding: 36px 44px 32px;
    background: var(--bg);
    border-top: 6px solid var(--ink);
  }

  .meta-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-family: var(--mono);
    font-size: 13px;
    letter-spacing: 0.06em;
    color: var(--ink-2);
    padding-bottom: 14px;
    border-bottom: 1px solid var(--line-strong);
    margin-bottom: 22px;
  }

  .meta-right {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .meta-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--pass);
    display: inline-block;
  }

  .hero-title {
    font-size: 44px;
    font-weight: 800;
    line-height: 1.16;
    letter-spacing: -0.025em;
    color: var(--ink);
    margin-bottom: 10px;
  }

  .hero-title .hl { color: var(--rej); }

  .hero-deck {
    font-size: 16.5px;
    color: var(--ink-2);
    line-height: 1.5;
    margin-bottom: 24px;
  }

  .kpi-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1px;
    background: var(--line-strong);
    border: 1px solid var(--line-strong);
    border-radius: 4px;
    overflow: hidden;
    margin-bottom: 26px;
  }

  .kpi {
    background: var(--surface);
    padding: 16px 22px;
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
  }

  .kpi-left { display: flex; flex-direction: column; gap: 3px; }
  .kpi-label { font-size: 13px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; }
  .kpi-pass .kpi-label { color: var(--pass); }
  .kpi-watch .kpi-label { color: var(--watch); }
  .kpi-rej .kpi-label { color: var(--rej); }
  .kpi-sub { font-size: 13px; color: var(--ink-2); }
  .kpi-num { font-family: var(--mono); font-size: 40px; font-weight: 800; line-height: 1; letter-spacing: -0.03em; }
  .kpi-pass .kpi-num { color: var(--pass); }
  .kpi-watch .kpi-num { color: var(--watch); }
  .kpi-rej .kpi-num { color: var(--rej); }

  .sec-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 12px;
  }

  .sec-title {
    font-size: 19px;
    font-weight: 800;
    letter-spacing: -0.01em;
    display: flex;
    align-items: center;
    gap: 9px;
  }

  .sec-tag {
    font-family: var(--mono);
    font-size: 11.5px;
    font-weight: 700;
    padding: 2px 7px;
    border-radius: 3px;
  }

  .tag-pass { background: var(--pass-bg); color: var(--pass-ink); }
  .tag-rej { background: var(--rej-bg); color: var(--rej-ink); }
  .tag-watch { background: var(--watch-bg); color: var(--watch); }
  .sec-note { font-family: var(--mono); font-size: 12px; color: var(--ink-3); }

  .pass-card {
    background: var(--surface);
    border: 1px solid var(--line-strong);
    border-radius: 4px;
    padding: 14px 22px 16px;
    margin-bottom: 24px;
  }

  .pass-row {
    display: grid;
    grid-template-columns: 32px 68px 345px 1fr 165px;
    align-items: center;
    gap: 12px;
    padding: 9px 0;
    border-bottom: 1px solid var(--line);
  }

  .pass-row:last-child { border-bottom: none; }
  .rank { font-family: var(--mono); font-size: 13px; font-weight: 700; color: var(--ink-3); }
  .rank.top3 { color: var(--pass); }
  .cat-pill {
    font-size: 12px;
    font-weight: 600;
    text-align: center;
    padding: 2px 6px;
    border-radius: 3px;
    background: var(--surface-2);
    color: var(--ink-2);
    border: 1px solid var(--line);
  }
  .p-info { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
  .p-name { font-size: 15px; font-weight: 700; color: var(--ink); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .p-desc { font-size: 12px; color: var(--ink-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

  .bar-track {
    position: relative;
    height: 22px;
    background: var(--surface-2);
    border-radius: 2px;
    overflow: hidden;
  }

  .bar-track::before {
    content: "";
    position: absolute;
    left: ${thresholdPct}%;
    top: 0;
    bottom: 0;
    width: 1px;
    border-left: 1.5px dashed rgba(252, 251, 248, 0.78);
    z-index: 3;
  }

  .bar-track::after {
    content: "";
    position: absolute;
    left: 50%;
    top: 0;
    bottom: 0;
    width: 1px;
    border-left: 1px dotted rgba(21, 21, 19, 0.14);
    z-index: 1;
  }

  .bar-fill { height: 100%; background: var(--pass); border-radius: 2px 0 0 2px; }
  .bar-fill.strong { background: #0A6650; }
  .bar-fill.mid { background: #148A6C; }
  .bar-fill.base { background: #2EA384; }

  .score-col { display: flex; justify-content: flex-end; align-items: baseline; gap: 10px; font-family: var(--mono); }
  .score-raw { font-size: 13px; color: var(--ink-2); }
  .score-delta { font-size: 16px; font-weight: 800; color: var(--pass-ink); min-width: 50px; text-align: right; }

  .bottom-grid {
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    gap: 20px;
    margin-bottom: 22px;
  }

  .panel {
    background: var(--surface);
    border: 1px solid var(--line-strong);
    border-radius: 4px;
    padding: 16px 20px 18px;
    display: flex;
    flex-direction: column;
  }

  .rej-row {
    display: grid;
    grid-template-columns: 238px 1fr 104px;
    align-items: center;
    gap: 12px;
    padding: 9px 0;
    border-bottom: 1px solid var(--line);
  }

  .rej-row:last-child { border-bottom: none; }
  .rej-name { font-size: 14px; font-weight: 700; color: var(--ink); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .rej-why { font-size: 12px; color: var(--ink-2); margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

  .rej-bar-track {
    height: 16px;
    background: var(--surface-2);
    border-radius: 2px;
    display: flex;
    justify-content: flex-end;
    overflow: hidden;
  }

  .rej-bar-fill { height: 100%; background: var(--rej); border-radius: 2px 0 0 2px; }
  .rej-bar-fill.sat { background: #A09A8E; }
  .rej-score { font-family: var(--mono); text-align: right; display: flex; flex-direction: column; align-items: flex-end; }
  .rej-delta { font-size: 14.5px; font-weight: 800; color: var(--rej-ink); }
  .rej-delta.sat { color: var(--ink-2); }
  .rej-raw { font-size: 11.5px; color: var(--ink-3); }

  .watch-list { display: flex; flex-wrap: wrap; gap: 7px; margin-bottom: 16px; }
  .w-chip {
    font-size: 12.5px;
    padding: 4px 9px;
    border-radius: 3px;
    background: var(--watch-bg);
    color: #7D4A08;
    border: 1px solid #E7D2AF;
    font-weight: 600;
  }
  .w-chip span { font-family: var(--mono); font-weight: 700; margin-left: 4px; }
  .w-chip.muted { background: var(--surface-2); color: var(--ink-2); border-color: var(--line); }

  .rules-box {
    border-top: 1px solid var(--line-strong);
    padding-top: 14px;
    display: flex;
    flex-direction: column;
    gap: 11px;
    flex: 1;
    justify-content: space-between;
  }

  .rule-item { display: grid; grid-template-columns: 30px 1fr; gap: 8px; align-items: start; }
  .rule-num { font-family: var(--mono); font-size: 13px; font-weight: 800; color: var(--ink); padding-top: 1px; }
  .rule-text { font-size: 13.5px; line-height: 1.48; color: var(--ink-2); }
  .rule-text strong { color: var(--ink); font-weight: 700; }

  .footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 14px;
    border-top: 1px solid var(--line-strong);
    font-family: var(--mono);
    font-size: 12.5px;
    color: var(--ink-2);
  }

  .footer-repo { font-weight: 700; color: var(--ink); }
</style>
</head>
<body>
<div class="poster" id="poster">
  <div class="meta-bar">
    <span>X AI PROMPT BENCHMARK · ${esc(updatedDate)} 自动盲测总榜</span>
    <div class="meta-right">
      <span class="meta-dot"></span>
      <span>隔离 A/B 对照 · 确定性硬探针 · 随机盲法裁判</span>
    </div>
  </div>

  <h1 class="hero-title">实测 X 上 ${totalRealPrompts} 条爆款 AI 提示词，通过率仅 <span class="hl">${passRate}%</span></h1>
  <p class="hero-deck">面向写代码 / 做视觉 / 做游戏 / 写作人设共实测 ${totalBenchmarked} 组（含校准反例），采用合成脱敏题 + 隔离 A/B 盲评（10 分制），净提升 ≥ +1.5 且硬探针无倒退才正式收录。</p>

  <div class="kpi-grid">
    <div class="kpi kpi-pass">
      <div class="kpi-left">
        <span class="kpi-label">PASS · 通过收录</span>
        <span class="kpi-sub">保留进主库，净提升 ${passMin} ~ ${passMax}</span>
      </div>
      <div class="kpi-num">${passRecs.length}</div>
    </div>
    <div class="kpi kpi-watch">
      <div class="kpi-left">
        <span class="kpi-label">WATCHLIST · 观望/受限</span>
        <span class="kpi-sub">${marginalCount} 边际有效 · ${condCount} 条件有效 · ${extLimitedCount} 视频受限</span>
      </div>
      <div class="kpi-num">${watchRecs.length}</div>
    </div>
    <div class="kpi kpi-rej">
      <div class="kpi-left">
        <span class="kpi-label">REJECTED · 打假淘汰</span>
        <span class="kpi-sub">天花板饱和或过度工程倒退（公开留档）</span>
      </div>
      <div class="kpi-num">${rejRecs.length}</div>
    </div>
  </div>

  <div class="sec-head">
    <div class="sec-title">
      <span>TOP ${topPassShown.length} 实测真正有效提示词</span>
      <span class="sec-tag tag-pass">PASS · Δ ≥ +1.5</span>
    </div>
    <span class="sec-note">虚线 = +1.5 准入门槛 · 满分 10 分制净差 Δ</span>
  </div>

  <div class="pass-card">
${passRowsHtml}
  </div>

  <div class="bottom-grid">
    <div class="panel">
      <div class="sec-head" style="margin-bottom:8px;">
        <div class="sec-title" style="font-size:16.5px;">
          <span>典型淘汰 / 打假代表</span>
          <span class="sec-tag tag-rej">REJECTED · ${rejRecs.length} 条</span>
        </div>
        <span class="sec-note">为什么没过？</span>
      </div>
${rejRowsHtml}
    </div>

    <div class="panel">
      <div class="sec-head" style="margin-bottom:10px;">
        <div class="sec-title" style="font-size:16.5px;">
          <span>观望 / 边界档案</span>
          <span class="sec-tag tag-watch">WATCHLIST · ${watchRecs.length} 条</span>
        </div>
      </div>

      <div class="watch-list">
${watchChipsHtml}
      </div>

      <div class="rules-box">
        <div class="rule-item">
          <span class="rule-num">01</span>
          <p class="rule-text"><strong>专治盲区才提分：</strong>模糊需求先追问、UI 封杀默认模板与假数据、敢删旧规则、游戏补顿帧与锁格，才能在 2026 模型上打出 +1.5 到 +5.5 断层。</p>
        </div>
        <div class="rule-item">
          <span class="rule-num">02</span>
          <p class="rule-text"><strong>老口号已经饱和：</strong>2026 旗舰裸模型本身就会基础重构与反驳错前提，把旧口号常驻系统提示词已无增量，仅适合多轮改烂后救火。</p>
        </div>
        <div class="rule-item">
          <span class="rule-num">03</span>
          <p class="rule-text"><strong>越重越帮倒忙：</strong>把多条技巧打包塞成一段、或硬套复杂审批流程，反而诱发篇幅膨胀、过度工程甚至拒绝直接交付。</p>
        </div>
      </div>
    </div>
  </div>

  <div class="footer">
    <span>全量 ${totalBenchmarked} 份脱敏盲测报告 &amp; 自动评测脚本开源：<span class="footer-repo">github.com/MagicLizi/x-ai-prompts</span></span>
    <span>${esc(updatedDate)} · AUTO-GENERATED</span>
  </div>
</div>
</body>
</html>
`;

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_HTML, html, "utf8");
console.log(
  JSON.stringify({
    ok: true,
    htmlPath: OUT_HTML,
    counts: {
      totalRealPrompts,
      totalBenchmarked,
      pass: passRecs.length,
      watchlist: watchRecs.length,
      rejected: rejRecs.length,
      passRate
    }
  })
);
