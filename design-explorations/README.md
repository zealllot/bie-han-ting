# 别喊停 · 设计方向探索

## 看哪个？

**先打开 `index.html`**——3 个方向并排预览 + 当前实现的问题诊断。  
然后点进感兴趣的方向，看 4 个 frame 的 hi-fi mockup。

## 文件

| 文件 | 内容 |
|---|---|
| `index.html` | 3 方向并排对比 + 诊断 + 下一步行动 |
| `A-arcade-marquee.html` | 方向 A · 灯泡街招（大红大黄 + 港台街招 + 章戳） |
| `B-tianjin-tabloid.html` | 方向 B · 天津小报（报刊版式 + 章戳 + 宋黑双体） |
| `C-neon-stall.html` | 方向 C · 雨夜烟摊（霓虹 glow + CRT + 玻璃反射） |

## 怎么挑

- 完全买一个 → 告诉我 "A" / "B" / "C"
- 想 mix → "A 的配色 + B 的章戳" / "B 的字体 + C 的霓虹光" 之类
- 都不满意 → 告诉我哪里出问题，我重新出 3 个

## 选完之后

我会把选定方向的设计语言**真的落进 Canvas 渲染代码**——`src/frames.ts` 里所有 `drawCenteredText` / `drawRoundedRect` / `drawSpriteAt` 按新方向重写，包括字体、配色、layout、动效。
不是纸上谈兵，是真的改完即玩。
