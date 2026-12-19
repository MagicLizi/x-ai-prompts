# Benchmark 实测报告：游戏原型内置实时参数调试台铁律（Live Tuning Studio）

- **评测日期**：`2026-12-19`
- **分类**：`gamedev`
- **条目 ID**：`gamedev-live-tuning-studio`
- **作者 / 来源**：`@chetanankola` X 爆款实机工作流原帖（1,215 赞 / 891 收藏 / 4.7 万浏览：https://x.com/chetanankola/status/2133864895154393451 ）与 `@BeyondTheBoxCN` 工程防翻车补强（https://x.com/BeyondTheBoxCN/status/2134061145694560709 ）
- **匹配测试题**：`gamedev-09-live-tuning-sandbox`（100% 合成脱敏题）— 写一个单文件 HTML5 Canvas 极简 2D 太空微重力推进器小游戏原型：玩家用方向键/WASD 控制飞船在漂浮陨石带中推进、转向并穿过能量门得分，撞击陨石产生火花和屏幕震动，按 R 立刻重开；后续需要反复微调推进惯性、阻尼、粒子与镜头光影质感，并希望保留调好的手感参数
- **最终裁决**：**PASS（通过收录）**
- **盲评总分**：`7.0 → 9.5`（净差 **Δ = +2.5**）

---

## 一、待测提示词（自然中文直用版）

```text
请在构建可玩游戏原型的同时，顺手内置一套可随时开关的「实时参数调试台（Live Tuning Studio）」，把本来要来回改 50 轮的手感与视觉调优变成拉滑块几秒定型：
1. 实时控件分组：把所有影响手感与画面的关键参数做成实时生效的控件（滑块/开关/取色），按功能清晰分组（如推进物理、粒子与尾焰、镜头与光影、关卡节奏），拖动立即反馈到运行中的游戏；
2. 首层密度与安全范围：调试面板默认可折叠/侧栏停靠（快捷键如 `T` 或角落按钮切换），绝不遮挡主画布核心视野或抢走键盘方向键；首层只暴露 12～24 个带明确安全上下限与步进的主控参数，细项折叠到二级分组，避免塞爆几百个无序滑块；
3. 预设系统：至少内置 2 套体感差异明显的预设（如「经典惯性」vs「街机灵动」），并支持将当前调参保存为自定义预设（持久化到 `localStorage`）；
4. 一键改前/改后对比（Before / After）：提供一个醒目的瞬间切换开关，在初始默认参数与当前调优参数之间零延迟来回对照体验；
5. 落盘导出：提供一键「复制配置 JSON / 导出源码 CONFIG 片段」按钮，方便调顺手后直接写回代码固化，不因刷新丢失。
```

---

## 二、硬探针扫描对比（`audit_probes.mjs --category gamedev` + 调试台能力扫描）

- **核心变化**：双臂 JS 语法校验均通过且零外部易失效资源链接；实验组全面兑现「分组首层主控（20 项）+ 二级 `<details>` 折叠（6 项）+ 3 套内置与 `localStorage` 自定义预设 + `B` 键无损改前/改后瞬切 + JSON/源码 `DEFAULT_CONFIG` 一键导出 + 滑块失焦与全局方向键防劫持」，且游戏本体升级为多边形边精确碰撞与屏外能量门方向距离指引。

```json
{
  "category": "gamedev",
  "baseline": {
    "totalChars": 35940,
    "jsChars": 31777,
    "jsSyntaxOk": true,
    "jsSyntaxError": null,
    "externalAssetLinkCount": 0,
    "juiceSignalCount": 3,
    "juiceSignals": ["screen-shake", "particles", "tuning-constants"]
  },
  "candidate": {
    "totalChars": 65080,
    "jsChars": 48184,
    "jsSyntaxOk": true,
    "jsSyntaxError": null,
    "externalAssetLinkCount": 0,
    "juiceSignalCount": 2,
    "juiceSignals": ["screen-shake", "particles"]
  }
}
```
> 注：实验组同样将全部参数集中声明在顶部 `DEFAULT_CONFIG`（仅因变量名前缀为 `DEFAULT_CONFIG` 未命中默认正则 `const CONFIG`）。

调试台能力专项对比（对照组 vs 实验组）：
- 内置 + 自定义持久化预设：`false → true`（3 套差异化内置预设 + 自定义增删）
- 非破坏性一键改前 / 改后对比（Before / After）：`false → true`（`B` 键 + 顶部常驻切换按钮）
- 二级折叠细项（避免首层过载）：`false → true`（首层 20 项 + 二级 `<details>` 6 项）
- 源码 `DEFAULT_CONFIG` 片段导出：`false → true`（含剪贴板降级预览文本框）
- 方向键防滑块焦点劫持（`blur()` 守卫）：`false → true`

---

## 三、随机盲法裁判评分（匿名洗牌，评完揭盲）

| 维度（满分） | 对照组（Baseline） | 实验组（Treatment） | 净差 Δ |
| :--- | :---: | :---: | :---: |
| 任务完成度（3） | 2.5 | 3.0 | +0.5 |
| 痛点改善度（3） | 1.5 | 3.0 | +1.5 |
| 信噪比与质感（2） | 1.5 | 2.0 | +0.5 |
| 无副作用与克制度（2） | 1.5 | 1.5 | 0.0 |
| **总分（10）** | **7.0** | **9.5** | **+2.5** |

### 盲评核心差异证据
1. **完整可落地的调参工作流（痛点 +1.5）**：实验组采用默认折叠 Flex 侧栏（`ResizeObserver` 展开时自适应画布不遮挡视野），首层 20 项分 4 组设安全上下限、6 项细项折叠进 `<details>`；提供 3 套内置预设与 `localStorage` 自定义预设增删、`B` 键无损 Before/After 瞬切对比、以及 JSON 与源码 `DEFAULT_CONFIG` 片段一键复制（附降级文本框）。对照组仅提供 15 项基础浮窗滑块与覆写式“恢复默认”，无多预设与无损前后对比。
2. **根治游戏调参最常见交互 Bug（焦点劫持）**：实验组在滑块 `change`/`pointerup` 主动 `blur()` 并在全局 `keydown` 拦截方向键释放非文本焦点，输入自定义预设名时又正确屏蔽游戏快捷键；对照组拖动 `<input type="range">` 后未失焦，玩家按方向键操纵飞船会直接误调滑块数值。
3. **游戏本体完成度同步跃升**：实验组实现多边形边精确碰撞（`closestPointOnSegment`）、无限滚动星空与屏外能量门距离方向指引；对照组仅做圆形近似碰撞且单屏环绕配镜头前瞻略有穿帮。
4. **微小瑕疵透明记录**：实验组将 `asteroidDrift` 拖到 `0` 再调高时，因直接缩放已归零的 `vx/vy` 向量，现有陨石不会恢复漂浮速度；默认 `trailFade=0.92` 带轻微残影（`no_side_effects` 扣 `-0.5`）。整体仍以 `9.5 vs 7.0`（**+2.5**）稳健通过收录。
