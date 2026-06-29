# 别喊停 · BieHanTing

微信小游戏。基于 B站 视频《别欺负天津小学生》梗的纯无尽 Go/No-Go 反应游戏。

> 全部产品设计决策详见 [docs/adr/](docs/adr/) 共 10 个 ADR；术语见 [CONTEXT.md](CONTEXT.md)。

## 当前阶段

**Phase 1 PoC**：可在 IDE 中打开运行，看到所有 6 个角色 sprite 轮播切换，tap 屏幕切换下一个。  
（核心机制、撑分、F 轴干扰、教学/挑战帧分离 后续 phase 接入）

## Setup（一次性）

### 1. 装依赖

```bash
cd bie-han-ting
npm install
```

### 2. 装微信开发者工具

下载：https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html  
选 Stable Build，~150 MB。

### 3. 填 AppID

打开 `project.config.json`，找到 `"appid": "REPLACE_WITH_YOUR_MINIGAME_APPID"`，把它替换成你申请的小游戏 AppID（在 https://mp.weixin.qq.com/ 控制台拿到的）。

## 开发流程

### 终端 1：保持 TS 编译器运行

```bash
npm run dev
```

它会监听 `src/**/*.ts` 和 `game.ts` 的修改，自动编译成 `.js`。**这个窗口必须保持开着**。

### 终端 2 / IDE：微信开发者工具

1. 打开微信开发者工具 → 「导入项目」
2. 选择 `bie-han-ting/` 目录
3. AppID 选你填进去的那个
4. **项目类型选「小游戏」**（不是小程序！）
5. 「确定」后会看到 `game.ts` 的画面

### 改代码

改 `.ts` 文件 → 终端 1 自动重编 → 微信开发者工具自动刷新预览。

## 项目结构

```
bie-han-ting/
├── game.ts             ← 游戏入口
├── game.json           ← 小游戏配置
├── project.config.json ← IDE 配置（含 AppID）
├── tsconfig.json       ← TS 编译配置
├── package.json        ← npm 依赖
├── src/
│   ├── data.ts         ← 6 角色 + alignment + 台词
│   ├── sprites.ts      ← 精灵图加载
│   ├── renderer.ts     ← Canvas 绘制工具
│   └── input.ts        ← 触摸事件
├── assets/sprites/     ← 8 张已生成的 PNG
├── tools/              ← 美术资产生成脚本（dev 用）
├── docs/adr/           ← 10 个 ADR
└── CONTEXT.md          ← 术语表
```

## 真机调试

微信开发者工具右上角「预览」→ 扫码用你的手机微信打开。第一次需要用注册小游戏 AppID 的微信号扫。
