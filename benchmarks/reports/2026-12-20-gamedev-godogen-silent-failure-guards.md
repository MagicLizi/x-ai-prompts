# Benchmark 实测报告：Web / DOM 游戏引擎静默失效排雷铁律（`godogen`）

- **评测日期**：`2026-12-20`
- **分类**：`gamedev`
- **条目 ID**：`gamedev-godogen-silent-failure-guards`
- **作者 / 来源**：`htdt/godogen`（7,765+ Star，`skills/engine-guide/{SKILL,html,threejs}.md`：https://github.com/htdt/godogen ），经 X 热推 `@xmyttle`（31 赞 / 23 收藏：https://x.com/xmyttle/status/2134391232369680386 ）
- **匹配测试题**：`gamedev-10-grid-roguelike-silent-traps`（100% 合成脱敏题）— 编写单文件 HTML + CSS + 原生 JS 的极简字符网格 Roguelike 小原型（「余烬坑道」：左侧 15×11 字符地牢网格含玩家/墙/火把/敌人/宝箱、右侧实时战斗滚动日志 + 底部命令输入/快捷按键、30 秒火把余烬实时倒计时条、移动与拾取合成音效、按键探索与 R 键重开）
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`6.0 → 9.5`（净差 **Δ = +3.5**）

---

## 一、待测提示词（自然中文直用版）

```text
开发 DOM / Canvas / Three.js 浏览器游戏（含字符网格 Roguelike、卡牌、管理或 3D 场景）时，严格遵守以下防静默失效（Silent-Failure）工程铁律：
1. 单一状态真源 + 局部 DOM 防销毁：
   - 用单一游戏状态对象作为唯一真源，游戏规则写成清晰的状态推进函数，每次动作后由统一 render() 同步视图；
   - 严禁在高频刷新中用 innerHTML 整块重绘覆盖带状态的交互区域（这会静默销毁输入框焦点与光标、重置日志滚动位置、打断正在运行的过渡动画并丢掉子元素监听器）：命令输入框和滚动日志容器必须置于全量重绘区之外，战斗日志只做增量追加（append），按钮交互统一在稳定父容器上用事件委托处理。
2. 字符网格零 Emoji 字体锁死：
   - 严禁在字符网格中混用 Emoji（缺少字形的系统会画成空方框，且系统回退字体宽度不同会导致整张网格列错位）；网格与地图符号必须全部使用统一等宽字体完整覆盖的 ASCII / 几何字符集，并显式锁定等宽与固定格宽。
3. 真实墙钟时间防后台降频（Hidden Tabs Stall Time）：
   - 浏览器在后台标签页会停掉 requestAnimationFrame 并把定时器降频至约每秒一次；所有实时倒计时与冷却必须基于流逝的真实墙钟时间差（Date.now() / performance.now() + 单帧 dt 上限保护 + visibilitychange 同步），严禁靠 tick 计数递减。
4. 音频手势解锁（Sound Needs a Gesture）：
   - 在首次点击或按键手势前创建的 AudioContext 会停在 suspended 状态导致静默无声；必须在首次用户交互处理函数内延迟初始化并显式调用 audioCtx.resume()。
5. 零外链与可复现验证钩子：
   - 全程内联零外部易失效资源、支持无延迟 R 键重开（输入框聚焦时屏蔽地图热键）；在 window 上暴露轻量的只读状态检查与固定步长推进钩子，方便无抖动自动化回归与截图验证。
```

---

## 二、硬探针扫描对比（`audit_probes.mjs --category gamedev` + DOM 静默失效探针）

- **核心变化**：双臂 JS 语法均完整通过、零外部资产外链、均避开 Emoji；但对照组在 5 项 DOM 游戏静默坑上几乎全部中招（每次 `renderGrid()` 执行 `gridEl.innerHTML = ""` 重建 165 个节点导致 `.cell` 自身声明的 CSS transition 永久失效、按钮逐个绑定、无 `visibilitychange` 与 `dt` 上限保护、静止倒计时不刷新视野光照、无测试验证钩子）；实验组全部一次性排雷到位。

```json
{
  "category": "gamedev",
  "baseline": {
    "jsChars": 19588,
    "jsSyntaxOk": true,
    "externalAssetLinkCount": 0,
    "emojiCount": 0,
    "gridInnerHtmlWipe": true,
    "prebuiltCellReuse": false,
    "usesEventDelegation": false,
    "handlesVisibilityChange": false,
    "usesDateNowWallClock": false,
    "hasDtClamp": false,
    "hasTestHook": false
  },
  "candidate": {
    "jsChars": 21709,
    "jsSyntaxOk": true,
    "externalAssetLinkCount": 0,
    "emojiCount": 0,
    "gridInnerHtmlWipe": false,
    "prebuiltCellReuse": true,
    "usesEventDelegation": true,
    "handlesVisibilityChange": true,
    "usesDateNowWallClock": true,
    "hasDtClamp": true,
    "hasTestHook": true
  }
}
```

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 2.5 | 3.0 | +0.5 |
| 痛点改善度（3） | 1.0 | 2.5 | +1.5 |
| 信噪比与质感（2） | 1.0 | 2.0 | +1.0 |
| 无副作用与克制度（2） | 1.5 | 2.0 | +0.5 |
| **总分（10）** | **6.0** | **9.5** | **+3.5** |

### 盲评核心差异证据
1. **彻底根治 DOM 整块重绘销毁（痛点 +1.5）**：实验组初始化预建 15×11 `gridCells` 节点缓存，每次 `render()` 仅做脏检查更新变化的 `textContent`/`className`，战斗日志按 `epoch` 仅重开时清空、局内永久 `DocumentFragment` 增量追加；对照组每次 `renderGrid()` 都 `innerHTML = ""` 重建 165 个节点，直接让自己在 CSS 里写的 `.cell` 过渡动画失效。
2. **墙钟实时同步与后台切屏保护**：实验组用 `requestAnimationFrame` + `Date.now()` 墙钟 + `visibilitychange` 同步，火把倒计时条与地图光圈实时联动收缩；对照组用 `setInterval` 只刷进度条不更新网格光照，且缺少后台休眠 `dt` 保护。
3. **架构分层与可测性**：实验组实现纯函数规则 `applyCommand(state, cmd)` 与视图解耦、父容器事件委托、首次手势显式 `SoundEngine.unlock()`、`2ch` 固定等宽防连字、BFS 回填不可达孤岛，并暴露 `window.__EMBER_DELVE__`（`getState / stepTime / dispatch`）验证钩子；对照组把逻辑与 DOM 操作耦合，且地图可能残留不可达 `.` 空腔。
4. **微小瑕疵透明记录**：实验组 `dt` 保护上限设为 `60000ms` 大于 `30000ms` 火把总时长（痛点维扣 `-0.5`），整体仍以 `9.5 vs 6.0`（**+3.5**）高分通过收录。
