# 视觉设计方向定为「灯泡街招」(Arcade Marquee)

在 3 个候选方向（A 灯泡街招 / B 天津小报 / C 雨夜烟摊）里选 **A 灯泡街招**——80 年代街机厅大门口的灯泡边框 + 港台街招油墨海报 + 摊位手写灯牌的市井喧闹感。**理由**：和"天津街边骗局"题材最直接咬合；红黄高饱和让 sprite 跳出感最强；章戳 + 灯泡边框 = 强烈识别签名，看一眼就知道是「别喊停」。落地到代码：`src/theme.ts` 定义色板/字体常量，`src/renderer.ts` 加 8 个街招专属绘图原语（3D text / marquee dots / arcade card / stamp / red tape / receipt / dashed box / CTA button），`src/frames.ts` 全部按新语言重写 4 个 frame。

## 视觉系统规范

### 色板
| 角色 | HEX | 用途 |
|---|---|---|
| `primaryRed` | `#d62828` | 主红——胶带 / 章戳 / 反派 verdict |
| `primaryYellow` | `#ffc933` | 主黄——卡片描边 / CTA / 3D 主字色 |
| `bgDeep` | `#1a0808` | 深底——深底卡 / scene 遮罩 |
| `bgBrick` | `#2a0d0d` | 砖色 / 次级深底 |
| `bulbCream` | `#fdf6c0` | 灯泡奶白 / 票据底 / 副文字 |
| `bulbWhite` | `#fff8e1` | 灯泡纯白 / 主标题副字 |
| `accentGreen` | `#2a8c4e` | 玩家方 verdict 唯一绿 |
| `textInk` | `#1a0808` | 文字主黑 |

### 字体
- 全部 system fallback：`PingFang SC` → `Microsoft YaHei` → `sans-serif`
- 数字/英文用 monospace（Menlo）
- 视觉重量靠 **size + 3D drop shadow** 撑，不依赖 web font

### 8 个签名元素（renderer.ts 原语）

| 函数 | 视觉效果 |
|---|---|
| `draw3DText` | 主黄字 + N 层红 drop shadow → 立体招牌字 |
| `drawMarqueeDots` | 灯泡描点排列（横/纵 + 呼吸 alpha） |
| `drawMarqueeRect` | 四面环绕灯泡（包围矩形） |
| `drawArcadeCard` | 黄描边 + 红 drop shadow 卡片 |
| `drawStamp` | 旋转 -3° 的红底黄字章戳 |
| `drawRedTape` | 横贯屏幕的红胶带（旋转 -4°）|
| `drawReceiptBox` | 票据上下锯齿边 |
| `drawDashedBox` | 黄虚线边框（规则盒子 / 奖品框） |
| `drawCTAButton` | 黄底黑边红阴影按钮 |

### 4 frame 设计语言落地

| Frame | 关键签名 |
|---|---|
| **Splash** | 顶部红黄灯泡 marquee strip + 3D 立体「别/喊/停」三个 84px 大字 + dashed yellow 规则框 + 红阴影 CTA 按钮（呼吸缩放） |
| **Teaching** | 左上旋转章戳「★ 认识角色 ★」 + 米黄剧情盒子（红左边） + 黄底街招卡（顶底灯泡）裹 sprite + 3D 角色名 + 绿/红 verdict 块（黄虚线内框） |
| **Challenge** | 顶部 3D 大撑分数字 + 街招卡按钮（lifeLeft < 30% 触发橙色脉冲光晕） + 底部 ★ 已识 N 角色 ★ |
| **Death** | 顶部红胶带「✗ 没中了大哥 ✗」(-4° 旋转) + 米黄票据「★ 翻车现场笔录 ★」(上下锯齿边) + 黄虚线奖品框 |

## Considered Options

- **B 天津小报** — 拒绝。报刊版式更内敛，但和 sprite 的卡通气质有一层"老成"的距离感；天津地域属性靠"章戳印章"反而显得 forced。
- **C 雨夜烟摊** — 拒绝。霓虹电影感虽强，但与 sprite 的明亮平面像素风冲突；适合做"成人深夜骗局"题材，但本游戏定位偏轻喜剧。
- **现状（程序员审美）保留** — 拒绝。是 AI slop，没有任何识别度，等同于把 sprite 换成任何主题 UI 都不用改。
- **Mix A+B+C** — 推迟。先把 A 一套做扎实，验证手感后再考虑混合。

## Consequences

- **ADR 0006 v2 update 里 F1 jitter / F3 头像伪装 等都仍然成立**——这层视觉系统是它们的底色，不是替代。
- **`src/theme.ts` 是全局视觉常量唯一来源**——任何颜色/字号在 frames.ts 里都不能硬编码，必须 `THEME.xxx` 引用。这让方向后续微调成本极低（只改 theme.ts 一处）。
- **8 个绘图原语是 v1 设计语言的边界**——后续新功能（设置页 / 排行榜 / 解锁动效）必须用这 8 个原语，不允许临时手画新 UI 风格。
- 字体仅 system fallback——MVP 阶段不引入 web font，避免加载阻塞 + 包体增大。后续 ship 后如有必要，可单独走 wx.loadFont 加 1 个中文街招字体。
- 动效层（A 灯泡呼吸 / 红胶带翻车动画 / 章戳盖章音效）暂未实现，留 Phase 2。本 ADR 只钉静态视觉系统。
- HTML mockup 文件保留在 `design-explorations/` 作为设计参考——但**代码以 src/ 为唯一真相源**，mockup 是历史，不被同步更新。
