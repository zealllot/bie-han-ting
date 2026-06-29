// 纯 Canvas 几何绘制 · 替代 AI sprite
// 风格统一：大色块平面卡通 + 粗黑描边 + 高对比，灯泡街招美术语言

import { THEME } from './theme';

type Ctx = any;

// ────────────────────────────────────────
//  通用辅助
// ────────────────────────────────────────

function fillStroke(ctx: Ctx, fill: string, strokeW: number, stroke = THEME.textInk): void {
  ctx.fillStyle = fill;
  ctx.fill();
  if (strokeW > 0) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = strokeW;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();
  }
}

function strokeLine(ctx: Ctx, x1: number, y1: number, x2: number, y2: number, w: number, color = THEME.textInk): void {
  ctx.strokeStyle = color;
  ctx.lineWidth = w;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function dot(ctx: Ctx, x: number, y: number, r: number, color: string): void {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

// ────────────────────────────────────────
//  角色绘制（所有 cx,cy 为人物中心，size 为整体高度）
// ────────────────────────────────────────

// 大爷·棕雷锋帽+藏蓝棉袄+金牙
export function drawDayuye(ctx: Ctx, cx: number, cy: number, size: number): void {
  const u = size / 100;
  const lw = 2.8 * u;
  const p = (x: number, y: number): [number, number] => [cx + x * u, cy + y * u];

  // 身体 (藏蓝棉袄)
  ctx.beginPath();
  ctx.moveTo(...p(-30, 14));
  ctx.lineTo(...p(-36, 50));
  ctx.lineTo(...p(36, 50));
  ctx.lineTo(...p(30, 14));
  ctx.closePath();
  fillStroke(ctx, '#2c3e5c', lw);

  // 灰围巾
  ctx.beginPath();
  ctx.ellipse(...p(0, 16), 28 * u, 8 * u, 0, 0, Math.PI * 2);
  fillStroke(ctx, '#8a8a92', lw);
  // 围巾末梢
  ctx.beginPath();
  ctx.moveTo(...p(-2, 18));
  ctx.lineTo(...p(-8, 36));
  ctx.lineTo(...p(-15, 35));
  ctx.lineTo(...p(-10, 17));
  ctx.closePath();
  fillStroke(ctx, '#8a8a92', lw);

  // 头
  ctx.beginPath();
  ctx.ellipse(...p(0, -8), 24 * u, 23 * u, 0, 0, Math.PI * 2);
  fillStroke(ctx, '#f4d4a0', lw);

  // 雷锋帽 - 耳护（在头两侧，先画在头层上面但帽顶下面）
  ctx.beginPath();
  ctx.ellipse(...p(-25, 0), 8 * u, 13 * u, 0, 0, Math.PI * 2);
  fillStroke(ctx, '#3a2c1a', lw);
  ctx.beginPath();
  ctx.ellipse(...p(25, 0), 8 * u, 13 * u, 0, 0, Math.PI * 2);
  fillStroke(ctx, '#3a2c1a', lw);

  // 雷锋帽 - 帽顶
  ctx.beginPath();
  ctx.moveTo(...p(-26, -8));
  ctx.quadraticCurveTo(cx, cy + -55 * u, ...p(26, -8));
  ctx.lineTo(...p(26, 0));
  ctx.lineTo(...p(-26, 0));
  ctx.closePath();
  fillStroke(ctx, '#3a2c1a', lw);
  // 帽顶高光
  ctx.beginPath();
  ctx.moveTo(...p(-18, -22));
  ctx.quadraticCurveTo(cx + -8 * u, cy + -38 * u, ...p(0, -32));
  ctx.lineWidth = 2 * u;
  ctx.strokeStyle = '#5a4435';
  ctx.stroke();

  // 眯眼
  strokeLine(ctx, ...p(-14, -8), ...p(-6, -8), lw + 1.5);
  strokeLine(ctx, ...p(6, -8), ...p(14, -8), lw + 1.5);

  // 嘴
  ctx.beginPath();
  ctx.moveTo(...p(-9, 5));
  ctx.quadraticCurveTo(cx, cy + 10 * u, ...p(11, 4));
  ctx.lineWidth = lw - 0.5;
  ctx.strokeStyle = THEME.textInk;
  ctx.stroke();

  // 金牙
  ctx.fillStyle = THEME.primaryYellow;
  ctx.fillRect(cx + 2 * u, cy + 5 * u, 5 * u, 3 * u);
  ctx.lineWidth = 1.2 * u;
  ctx.strokeStyle = THEME.textInk;
  ctx.strokeRect(cx + 2 * u, cy + 5 * u, 5 * u, 3 * u);

  // 胡渣
  for (let i = 0; i < 5; i++) {
    dot(ctx, cx + (-10 + i * 5) * u, cy + 14 * u, 1.2 * u, '#5a4a3a');
  }
}

// 小学生·黄帽卫衣+委屈眉
export function drawXiaoxuesheng(ctx: Ctx, cx: number, cy: number, size: number): void {
  const u = size / 100;
  const lw = 2.8 * u;
  const p = (x: number, y: number): [number, number] => [cx + x * u, cy + y * u];

  // 身体 (黄卫衣)
  ctx.beginPath();
  ctx.moveTo(...p(-28, 12));
  ctx.lineTo(...p(-34, 50));
  ctx.lineTo(...p(34, 50));
  ctx.lineTo(...p(28, 12));
  ctx.closePath();
  fillStroke(ctx, THEME.primaryYellow, lw);

  // 卫衣帽兜（脖子后）
  ctx.beginPath();
  ctx.ellipse(...p(0, 8), 25 * u, 12 * u, 0, 0, Math.PI);
  fillStroke(ctx, '#ffaa00', lw);

  // 头
  ctx.beginPath();
  ctx.ellipse(...p(0, -6), 22 * u, 22 * u, 0, 0, Math.PI * 2);
  fillStroke(ctx, '#f4d4a0', lw);

  // 蘑菇头黑发
  ctx.beginPath();
  ctx.moveTo(...p(-22, -10));
  ctx.bezierCurveTo(cx + -22 * u, cy + -38 * u, cx + 22 * u, cy + -38 * u, ...p(22, -10));
  ctx.lineTo(...p(22, -4));
  ctx.lineTo(...p(-22, -4));
  ctx.closePath();
  fillStroke(ctx, '#1a1a1a', lw);

  // 委屈眉毛 (V 形向下)
  strokeLine(ctx, ...p(-14, -3), ...p(-8, -6), lw + 0.5);
  strokeLine(ctx, ...p(14, -3), ...p(8, -6), lw + 0.5);

  // 眼睛（小圆点 + 一丝小狡黠的反光）
  dot(ctx, ...p(-9, 1), 2.5 * u, THEME.textInk);
  dot(ctx, ...p(9, 1), 2.5 * u, THEME.textInk);
  dot(ctx, ...p(-8, 0), 1 * u, '#ffffff');
  dot(ctx, ...p(10, 0), 1 * u, '#ffffff');

  // 委屈嘴 (倒 U)
  ctx.beginPath();
  ctx.moveTo(...p(-7, 10));
  ctx.quadraticCurveTo(cx, cy + 6 * u, ...p(7, 10));
  ctx.lineWidth = lw;
  ctx.strokeStyle = THEME.textInk;
  ctx.stroke();

  // 橙色书包带
  ctx.beginPath();
  ctx.moveTo(...p(-28, 16));
  ctx.lineTo(...p(-22, 50));
  ctx.lineWidth = 5 * u;
  ctx.strokeStyle = '#ff8c42';
  ctx.stroke();
  ctx.lineWidth = lw - 0.5;
  ctx.strokeStyle = THEME.textInk;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(...p(28, 16));
  ctx.lineTo(...p(22, 50));
  ctx.lineWidth = 5 * u;
  ctx.strokeStyle = '#ff8c42';
  ctx.stroke();
  ctx.lineWidth = lw - 0.5;
  ctx.strokeStyle = THEME.textInk;
  ctx.stroke();
}

// 灰猫·黑皮夹克+牙签+怒视
export function drawHuimao(ctx: Ctx, cx: number, cy: number, size: number): void {
  const u = size / 100;
  const lw = 2.8 * u;
  const p = (x: number, y: number): [number, number] => [cx + x * u, cy + y * u];

  // 身体 (黑皮夹克)
  ctx.beginPath();
  ctx.moveTo(...p(-30, 14));
  ctx.lineTo(...p(-34, 50));
  ctx.lineTo(...p(34, 50));
  ctx.lineTo(...p(30, 14));
  ctx.closePath();
  fillStroke(ctx, '#1a1a1a', lw);

  // 皮夹克翻领
  ctx.beginPath();
  ctx.moveTo(...p(-22, 14));
  ctx.lineTo(...p(-12, 30));
  ctx.lineTo(...p(-18, 36));
  ctx.lineTo(...p(-26, 18));
  ctx.closePath();
  fillStroke(ctx, '#2a2a2a', lw - 0.5);
  ctx.beginPath();
  ctx.moveTo(...p(22, 14));
  ctx.lineTo(...p(12, 30));
  ctx.lineTo(...p(18, 36));
  ctx.lineTo(...p(26, 18));
  ctx.closePath();
  fillStroke(ctx, '#2a2a2a', lw - 0.5);

  // 铆钉 (银色小点 5 个)
  for (let i = 0; i < 4; i++) {
    dot(ctx, cx + (-24 + i * 4) * u, cy + 24 * u, 1.8 * u, '#c0c0c0');
  }

  // 头 (灰色)
  ctx.beginPath();
  ctx.ellipse(...p(0, -8), 25 * u, 22 * u, 0, 0, Math.PI * 2);
  fillStroke(ctx, '#9a9aa0', lw);

  // 灰斑纹 (头上)
  ctx.fillStyle = '#6a6a72';
  ctx.beginPath();
  ctx.moveTo(...p(-12, -22));
  ctx.lineTo(...p(-8, -10));
  ctx.lineTo(...p(-15, -8));
  ctx.lineTo(...p(-18, -20));
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(...p(12, -22));
  ctx.lineTo(...p(8, -10));
  ctx.lineTo(...p(15, -8));
  ctx.lineTo(...p(18, -20));
  ctx.closePath();
  ctx.fill();

  // 三角猫耳
  ctx.beginPath();
  ctx.moveTo(...p(-22, -22));
  ctx.lineTo(...p(-18, -38));
  ctx.lineTo(...p(-10, -25));
  ctx.closePath();
  fillStroke(ctx, '#9a9aa0', lw);
  // 耳内 pink
  ctx.beginPath();
  ctx.moveTo(...p(-18, -25));
  ctx.lineTo(...p(-17, -34));
  ctx.lineTo(...p(-13, -25));
  ctx.closePath();
  fillStroke(ctx, '#e87a7a', 0);

  ctx.beginPath();
  ctx.moveTo(...p(22, -22));
  ctx.lineTo(...p(18, -38));
  ctx.lineTo(...p(10, -25));
  ctx.closePath();
  fillStroke(ctx, '#9a9aa0', lw);
  ctx.beginPath();
  ctx.moveTo(...p(18, -25));
  ctx.lineTo(...p(17, -34));
  ctx.lineTo(...p(13, -25));
  ctx.closePath();
  fillStroke(ctx, '#e87a7a', 0);

  // 怒视眼（半月形 - 上眼睑下垂）
  ctx.fillStyle = THEME.textInk;
  ctx.beginPath();
  ctx.moveTo(...p(-14, -10));
  ctx.lineTo(...p(-4, -10));
  ctx.lineTo(...p(-9, -6));
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(...p(4, -10));
  ctx.lineTo(...p(14, -10));
  ctx.lineTo(...p(9, -6));
  ctx.closePath();
  ctx.fill();

  // 鼻子
  ctx.beginPath();
  ctx.moveTo(...p(-2, 0));
  ctx.lineTo(...p(2, 0));
  ctx.lineTo(...p(0, 3));
  ctx.closePath();
  fillStroke(ctx, '#e87a7a', lw - 1);

  // 嘴 + 牙签
  strokeLine(ctx, ...p(0, 3), ...p(0, 6), lw - 0.5);
  strokeLine(ctx, ...p(-4, 6), ...p(0, 6), lw - 0.5);
  strokeLine(ctx, ...p(0, 6), ...p(4, 7), lw - 0.5);
  // 牙签（嘴右侧斜叉）
  ctx.beginPath();
  ctx.moveTo(...p(5, 7));
  ctx.lineTo(...p(20, 12));
  ctx.lineWidth = 2 * u;
  ctx.strokeStyle = '#d4a060';
  ctx.stroke();
  ctx.lineWidth = 1 * u;
  ctx.strokeStyle = THEME.textInk;
  ctx.stroke();

  // 胡须
  strokeLine(ctx, ...p(-15, 2), ...p(-25, 0), lw - 1, '#3a3a40');
  strokeLine(ctx, ...p(-15, 4), ...p(-25, 5), lw - 1, '#3a3a40');
  strokeLine(ctx, ...p(15, 2), ...p(25, 0), lw - 1, '#3a3a40');
  strokeLine(ctx, ...p(15, 4), ...p(25, 5), lw - 1, '#3a3a40');
}

// 黄狗·墨镜+黑西装+OK
export function drawHuanggou(ctx: Ctx, cx: number, cy: number, size: number): void {
  const u = size / 100;
  const lw = 2.8 * u;
  const p = (x: number, y: number): [number, number] => [cx + x * u, cy + y * u];

  // 身体 (黑西装)
  ctx.beginPath();
  ctx.moveTo(...p(-30, 14));
  ctx.lineTo(...p(-36, 50));
  ctx.lineTo(...p(36, 50));
  ctx.lineTo(...p(30, 14));
  ctx.closePath();
  fillStroke(ctx, '#1a1a1a', lw);
  // 白衬衫领
  ctx.beginPath();
  ctx.moveTo(...p(-8, 14));
  ctx.lineTo(...p(0, 35));
  ctx.lineTo(...p(8, 14));
  ctx.closePath();
  fillStroke(ctx, '#ffffff', lw);
  // 领带（红色）
  ctx.beginPath();
  ctx.moveTo(...p(-3, 18));
  ctx.lineTo(...p(3, 18));
  ctx.lineTo(...p(5, 38));
  ctx.lineTo(...p(0, 42));
  ctx.lineTo(...p(-5, 38));
  ctx.closePath();
  fillStroke(ctx, THEME.primaryRed, lw - 0.5);

  // 头 (金色)
  ctx.beginPath();
  ctx.ellipse(...p(0, -10), 26 * u, 23 * u, 0, 0, Math.PI * 2);
  fillStroke(ctx, '#daa520', lw);
  // 脸下半 (浅色)
  ctx.beginPath();
  ctx.ellipse(...p(0, 0), 20 * u, 12 * u, 0, 0, Math.PI * 2);
  fillStroke(ctx, '#fff0cc', lw - 0.5);

  // 三角狗耳
  ctx.beginPath();
  ctx.moveTo(...p(-22, -22));
  ctx.lineTo(...p(-26, -38));
  ctx.lineTo(...p(-12, -28));
  ctx.closePath();
  fillStroke(ctx, '#b8860b', lw);
  ctx.beginPath();
  ctx.moveTo(...p(22, -22));
  ctx.lineTo(...p(26, -38));
  ctx.lineTo(...p(12, -28));
  ctx.closePath();
  fillStroke(ctx, '#b8860b', lw);

  // 黑墨镜
  ctx.beginPath();
  ctx.roundRect(cx - 18 * u, cy - 12 * u, 16 * u, 9 * u, 2 * u);
  fillStroke(ctx, '#1a1a1a', lw - 0.5);
  ctx.beginPath();
  ctx.roundRect(cx + 2 * u, cy - 12 * u, 16 * u, 9 * u, 2 * u);
  fillStroke(ctx, '#1a1a1a', lw - 0.5);
  strokeLine(ctx, ...p(-2, -8), ...p(2, -8), lw - 1);
  // 墨镜反光
  ctx.fillStyle = 'rgba(255,255,255,0.4)';
  ctx.fillRect(cx - 16 * u, cy - 11 * u, 4 * u, 2 * u);
  ctx.fillRect(cx + 4 * u, cy - 11 * u, 4 * u, 2 * u);

  // 黑鼻头
  ctx.beginPath();
  ctx.ellipse(...p(0, -2), 4 * u, 3 * u, 0, 0, Math.PI * 2);
  fillStroke(ctx, '#1a1a1a', lw - 1);

  // 咧嘴笑
  ctx.beginPath();
  ctx.moveTo(...p(-10, 6));
  ctx.quadraticCurveTo(cx, cy + 12 * u, ...p(10, 6));
  ctx.lineTo(...p(8, 8));
  ctx.lineTo(...p(-8, 8));
  ctx.closePath();
  fillStroke(ctx, '#ffffff', lw - 0.5);
  // 舌头
  ctx.beginPath();
  ctx.ellipse(...p(0, 8), 4 * u, 2 * u, 0, 0, Math.PI * 2);
  fillStroke(ctx, '#e87a7a', 0);

  // OK 拇指
  ctx.beginPath();
  ctx.ellipse(...p(-30, 25), 6 * u, 9 * u, -0.3, 0, Math.PI * 2);
  fillStroke(ctx, '#daa520', lw);
}

// 路人·灰鸭舌帽+墨绿夹克+斜笑
export function drawLuren(ctx: Ctx, cx: number, cy: number, size: number): void {
  const u = size / 100;
  const lw = 2.8 * u;
  const p = (x: number, y: number): [number, number] => [cx + x * u, cy + y * u];

  // 身体 (墨绿夹克)
  ctx.beginPath();
  ctx.moveTo(...p(-28, 12));
  ctx.lineTo(...p(-32, 50));
  ctx.lineTo(...p(32, 50));
  ctx.lineTo(...p(28, 12));
  ctx.closePath();
  fillStroke(ctx, '#3d6e4a', lw);
  // 拉链
  strokeLine(ctx, ...p(0, 14), ...p(0, 48), lw - 0.5);

  // 头（瘦长）
  ctx.beginPath();
  ctx.ellipse(...p(0, -6), 19 * u, 24 * u, 0, 0, Math.PI * 2);
  fillStroke(ctx, '#f4d4a0', lw);

  // 鸭舌帽（扁形 + 帽檐）
  ctx.beginPath();
  ctx.ellipse(...p(0, -20), 22 * u, 9 * u, 0, 0, Math.PI * 2);
  fillStroke(ctx, '#3a3a40', lw);
  // 帽檐
  ctx.beginPath();
  ctx.moveTo(...p(2, -18));
  ctx.lineTo(...p(32, -10));
  ctx.lineTo(...p(32, -7));
  ctx.lineTo(...p(2, -14));
  ctx.closePath();
  fillStroke(ctx, '#2a2a30', lw);

  // 斜笑眼 (一只眯一只睁)
  strokeLine(ctx, ...p(-12, -6), ...p(-5, -6), lw + 1);
  // 右眼半睁
  ctx.beginPath();
  ctx.arc(...p(8, -5), 2.5 * u, 0, Math.PI * 2);
  fillStroke(ctx, THEME.textInk, 0);

  // 嘴角斜咧
  ctx.beginPath();
  ctx.moveTo(...p(-8, 5));
  ctx.quadraticCurveTo(cx + 3 * u, cy + 4 * u, ...p(13, 9));
  ctx.lineWidth = lw - 0.5;
  ctx.strokeStyle = THEME.textInk;
  ctx.stroke();
}

// 伪装版大爷·大爷脸 + 黄帽卫衣
export function drawWeizhuangDayuye(ctx: Ctx, cx: number, cy: number, size: number): void {
  const u = size / 100;
  const lw = 2.8 * u;
  const p = (x: number, y: number): [number, number] => [cx + x * u, cy + y * u];

  // 身体 (黄卫衣 - 但更圆胖)
  ctx.beginPath();
  ctx.moveTo(...p(-32, 14));
  ctx.lineTo(...p(-38, 50));
  ctx.lineTo(...p(38, 50));
  ctx.lineTo(...p(32, 14));
  ctx.closePath();
  fillStroke(ctx, THEME.primaryYellow, lw);

  // 头（圆胖大爷脸）
  ctx.beginPath();
  ctx.ellipse(...p(0, -6), 26 * u, 24 * u, 0, 0, Math.PI * 2);
  fillStroke(ctx, '#f4d4a0', lw);

  // 黄连帽（在头两侧 + 顶部）
  ctx.beginPath();
  ctx.moveTo(...p(-26, -6));
  ctx.quadraticCurveTo(cx, cy + -45 * u, ...p(26, -6));
  ctx.lineTo(...p(28, 4));
  ctx.lineTo(...p(20, 8));
  ctx.lineTo(...p(20, -2));
  ctx.lineTo(...p(-20, -2));
  ctx.lineTo(...p(-20, 8));
  ctx.lineTo(...p(-28, 4));
  ctx.closePath();
  fillStroke(ctx, THEME.primaryYellow, lw);

  // 帽顶高光
  ctx.beginPath();
  ctx.moveTo(...p(-15, -20));
  ctx.quadraticCurveTo(cx + -5 * u, cy + -35 * u, ...p(5, -30));
  ctx.lineWidth = 2 * u;
  ctx.strokeStyle = '#ffe066';
  ctx.stroke();

  // 眯眼
  strokeLine(ctx, ...p(-14, -6), ...p(-6, -6), lw + 1.5);
  strokeLine(ctx, ...p(6, -6), ...p(14, -6), lw + 1.5);

  // 大爷嘴 + 金牙
  ctx.beginPath();
  ctx.moveTo(...p(-9, 6));
  ctx.quadraticCurveTo(cx, cy + 11 * u, ...p(11, 5));
  ctx.lineWidth = lw - 0.5;
  ctx.strokeStyle = THEME.textInk;
  ctx.stroke();

  ctx.fillStyle = THEME.primaryYellow;
  ctx.fillRect(cx + 2 * u, cy + 6 * u, 5 * u, 3 * u);
  ctx.lineWidth = 1.2 * u;
  ctx.strokeStyle = THEME.textInk;
  ctx.strokeRect(cx + 2 * u, cy + 6 * u, 5 * u, 3 * u);

  // 胡渣（大爷的关键识别特征 - 绝不能丢）
  for (let i = 0; i < 5; i++) {
    dot(ctx, cx + (-10 + i * 5) * u, cy + 14 * u, 1.3 * u, '#5a4a3a');
  }
  // 加额头胡渣防止被黄帽吸走识别度
  dot(ctx, cx - 3 * u, cy + 17 * u, 1.3 * u, '#5a4a3a');
  dot(ctx, cx + 3 * u, cy + 17 * u, 1.3 * u, '#5a4a3a');
}

// ────────────────────────────────────────
//  场景（街边夜景 + 转盘）
// ────────────────────────────────────────
export function drawScene(ctx: Ctx, w: number, h: number): void {
  const u = Math.min(w, h) / 100;

  // 砖墙背景
  ctx.fillStyle = '#322820';
  ctx.fillRect(0, 0, w, h * 0.65);

  // 砖块纹理（grid）
  ctx.strokeStyle = '#241c16';
  ctx.lineWidth = 1;
  const brickW = 14 * u;
  const brickH = 6 * u;
  for (let y = 0; y < h * 0.65; y += brickH) {
    const offset = (Math.floor(y / brickH) % 2) * (brickW / 2);
    for (let x = -brickW + offset; x < w; x += brickW) {
      ctx.strokeRect(x, y, brickW, brickH);
    }
  }
  // 砖墙暗角
  const wallGrad = ctx.createRadialGradient(w * 0.5, h * 0.3, w * 0.2, w * 0.5, h * 0.3, w * 0.8);
  wallGrad.addColorStop(0, 'rgba(0,0,0,0)');
  wallGrad.addColorStop(1, 'rgba(0,0,0,0.65)');
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, w, h * 0.65);

  // 地面
  ctx.fillStyle = '#1a1410';
  ctx.fillRect(0, h * 0.65, w, h * 0.35);
  // 地面砖
  ctx.strokeStyle = '#0a0806';
  ctx.lineWidth = 1;
  for (let y = h * 0.65; y < h; y += 12 * u) {
    for (let x = 0; x < w; x += 22 * u) {
      ctx.strokeRect(x, y, 22 * u, 12 * u);
    }
  }

  // 黄色路灯（右上）
  const lampX = w * 0.78;
  const lampY = h * 0.12;
  const glowGrad = ctx.createRadialGradient(lampX, lampY, 0, lampX, lampY, 40 * u);
  glowGrad.addColorStop(0, 'rgba(255,201,51,0.5)');
  glowGrad.addColorStop(0.5, 'rgba(255,140,40,0.15)');
  glowGrad.addColorStop(1, 'rgba(255,140,40,0)');
  ctx.fillStyle = glowGrad;
  ctx.beginPath();
  ctx.arc(lampX, lampY, 40 * u, 0, Math.PI * 2);
  ctx.fill();
  // 路灯灯泡
  ctx.fillStyle = THEME.primaryYellow;
  ctx.beginPath();
  ctx.arc(lampX, lampY, 5 * u, 0, Math.PI * 2);
  ctx.fill();
  // 灯杆
  ctx.fillStyle = '#1a1a1a';
  ctx.fillRect(lampX - 1.5, lampY + 4 * u, 3, 28 * u);

  // 招牌（顶部中央悬挂）
  const signX = w / 2;
  const signY = h * 0.05;
  ctx.fillStyle = '#3a2820';
  ctx.strokeStyle = THEME.textInk;
  ctx.lineWidth = 2;
  ctx.fillRect(signX - 40 * u, signY, 80 * u, 12 * u);
  ctx.strokeRect(signX - 40 * u, signY, 80 * u, 12 * u);
  ctx.fillStyle = THEME.primaryYellow;
  ctx.font = `bold ${5 * u}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('★ 幸 运 大 转 盘 ★', signX, signY + 6 * u);
  // 挂绳
  ctx.strokeStyle = '#5a4030';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(signX - 25 * u, signY);
  ctx.lineTo(signX - 25 * u, 0);
  ctx.moveTo(signX + 25 * u, signY);
  ctx.lineTo(signX + 25 * u, 0);
  ctx.stroke();

  // 转盘（中下部）
  const wheelX = w / 2;
  const wheelY = h * 0.5;
  const wheelR = Math.min(w, h) * 0.15;

  // 转盘阴影
  ctx.fillStyle = 'rgba(0,0,0,0.5)';
  ctx.beginPath();
  ctx.ellipse(wheelX, wheelY + wheelR * 0.95, wheelR * 0.9, wheelR * 0.15, 0, 0, Math.PI * 2);
  ctx.fill();

  // 木板支架
  ctx.fillStyle = '#5a3a20';
  ctx.fillRect(wheelX - wheelR * 0.6, wheelY + wheelR * 0.5, wheelR * 1.2, wheelR * 0.35);
  ctx.strokeStyle = THEME.textInk;
  ctx.lineWidth = 2;
  ctx.strokeRect(wheelX - wheelR * 0.6, wheelY + wheelR * 0.5, wheelR * 1.2, wheelR * 0.35);
  // 三条腿
  ctx.fillStyle = '#3a2410';
  ctx.fillRect(wheelX - wheelR * 0.5, wheelY + wheelR * 0.85, 4, wheelR * 0.4);
  ctx.fillRect(wheelX + wheelR * 0.46, wheelY + wheelR * 0.85, 4, wheelR * 0.4);

  // 转盘主体（白）
  ctx.beginPath();
  ctx.arc(wheelX, wheelY, wheelR, 0, Math.PI * 2);
  ctx.fillStyle = THEME.bulbCream;
  ctx.fill();
  ctx.strokeStyle = '#5a3a20';
  ctx.lineWidth = 4;
  ctx.stroke();

  // 6 等分
  ctx.strokeStyle = '#5a3a20';
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(wheelX, wheelY);
    ctx.lineTo(wheelX + Math.cos(a) * wheelR, wheelY + Math.sin(a) * wheelR);
    ctx.stroke();
  }
  // 中心
  ctx.beginPath();
  ctx.arc(wheelX, wheelY, 4, 0, Math.PI * 2);
  ctx.fillStyle = THEME.primaryRed;
  ctx.fill();
  // 指针
  ctx.beginPath();
  ctx.moveTo(wheelX, wheelY - wheelR - 8);
  ctx.lineTo(wheelX - 5, wheelY - wheelR + 2);
  ctx.lineTo(wheelX + 5, wheelY - wheelR + 2);
  ctx.closePath();
  ctx.fillStyle = THEME.primaryRed;
  ctx.fill();
  ctx.strokeStyle = THEME.textInk;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // 6 个格子的小图标（symbols）
  const symbols = ['📱', '💵', '🚘', '⭐', '?', '✗'];
  ctx.font = `bold ${wheelR * 0.18}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i < 6; i++) {
    const a = ((i + 0.5) / 6) * Math.PI * 2 - Math.PI / 2;
    const r = wheelR * 0.65;
    ctx.fillStyle = i % 2 === 0 ? '#5a3a20' : '#8b1a1a';
    ctx.fillText(symbols[i], wheelX + Math.cos(a) * r, wheelY + Math.sin(a) * r);
  }
}

// ────────────────────────────────────────
//  道具组（4 个并排）
// ────────────────────────────────────────
export function drawItems(ctx: Ctx, x: number, y: number, w: number, h: number): void {
  const u = Math.min(w, h) / 100;
  const itemW = w / 4;
  const cy = y + h / 2;

  // ── 1. 车钥匙 (银色 + 金挂坠) ──
  const c1 = x + itemW * 0.5;
  // 挂坠 (金色圆 + 三角符号)
  ctx.beginPath();
  ctx.arc(c1 - 18 * u, cy - 5 * u, 7 * u, 0, Math.PI * 2);
  fillStroke(ctx, '#ffaa00', 1.5);
  // 三角 logo
  ctx.fillStyle = THEME.textInk;
  ctx.beginPath();
  ctx.moveTo(c1 - 18 * u, cy - 9 * u);
  ctx.lineTo(c1 - 22 * u, cy - 2 * u);
  ctx.lineTo(c1 - 14 * u, cy - 2 * u);
  ctx.closePath();
  ctx.fill();
  // 钥匙环
  ctx.beginPath();
  ctx.arc(c1 - 5 * u, cy - 5 * u, 5 * u, 0, Math.PI * 2);
  ctx.strokeStyle = '#888';
  ctx.lineWidth = 2;
  ctx.stroke();
  // 钥匙柄
  ctx.beginPath();
  ctx.roundRect(c1 - 2 * u, cy - 10 * u, 10 * u, 10 * u, 3);
  fillStroke(ctx, '#c0c0c8', 1.5);
  // 钥匙杆
  ctx.fillStyle = '#c0c0c8';
  ctx.fillRect(c1 + 6 * u, cy - 4 * u, 16 * u, 4 * u);
  ctx.strokeStyle = THEME.textInk;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(c1 + 6 * u, cy - 4 * u, 16 * u, 4 * u);
  // 齿
  ctx.fillStyle = '#c0c0c8';
  ctx.fillRect(c1 + 14 * u, cy - 2 * u, 3 * u, 4 * u);
  ctx.fillRect(c1 + 19 * u, cy - 2 * u, 3 * u, 4 * u);

  // ── 2. 金条 + 巧克力 ──
  const c2 = x + itemW * 1.5;
  // 巧克力（背后）
  ctx.fillStyle = '#4a2a18';
  ctx.beginPath();
  ctx.moveTo(c2 + 6 * u, cy - 10 * u);
  ctx.lineTo(c2 + 22 * u, cy - 6 * u);
  ctx.lineTo(c2 + 22 * u, cy + 10 * u);
  ctx.lineTo(c2 + 6 * u, cy + 6 * u);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = THEME.textInk;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  // 巧克力磨砂质感
  ctx.fillStyle = 'rgba(255,255,255,0.1)';
  ctx.fillRect(c2 + 9 * u, cy - 6 * u, 10 * u, 2 * u);
  // 金条（前）
  ctx.fillStyle = '#ffd700';
  ctx.beginPath();
  ctx.moveTo(c2 - 18 * u, cy - 8 * u);
  ctx.lineTo(c2 + 10 * u, cy - 8 * u);
  ctx.lineTo(c2 + 10 * u, cy + 8 * u);
  ctx.lineTo(c2 - 18 * u, cy + 8 * u);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = THEME.textInk;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  // GOLD 999
  ctx.fillStyle = '#aa7700';
  ctx.font = `bold ${4 * u}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('GOLD', c2 - 4 * u, cy - 3 * u);
  ctx.fillText('999', c2 - 4 * u, cy + 4 * u);
  // 高光
  ctx.fillStyle = 'rgba(255,255,255,0.3)';
  ctx.fillRect(c2 - 16 * u, cy - 6 * u, 24 * u, 1.5 * u);

  // ── 3. FUN MONEY 卡通纸钞 ──
  const c3 = x + itemW * 2.5;
  // 三张叠层
  for (let i = 2; i >= 0; i--) {
    ctx.fillStyle = ['#f4c8a0', '#a0d4a0', '#f4a8c0'][i];
    ctx.beginPath();
    ctx.roundRect(c3 - 16 * u + i * 1.5 * u, cy - 10 * u + i * 1.5 * u, 28 * u, 16 * u, 2);
    fillStroke(ctx, ['#f4c8a0', '#a0d4a0', '#f4a8c0'][i], 1.2);
  }
  // 笑脸
  ctx.fillStyle = '#fff8c0';
  ctx.beginPath();
  ctx.arc(c3 - 2 * u, cy - 2 * u, 5 * u, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = THEME.textInk;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  dot(ctx, c3 - 4 * u, cy - 3 * u, 0.9 * u, THEME.textInk);
  dot(ctx, c3, cy - 3 * u, 0.9 * u, THEME.textInk);
  ctx.beginPath();
  ctx.arc(c3 - 2 * u, cy - 1 * u, 2 * u, 0, Math.PI);
  ctx.stroke();
  // FUN MONEY 文字
  ctx.fillStyle = THEME.primaryRed;
  ctx.font = `bold ${3.5 * u}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('FUN MONEY', c3, cy + 5 * u);

  // ── 4. 翻盖手机 ──
  const c4 = x + itemW * 3.5;
  // 下半部分（键盘）
  ctx.fillStyle = '#3a3a40';
  ctx.beginPath();
  ctx.roundRect(c4 - 10 * u, cy - 2 * u, 20 * u, 16 * u, 2);
  fillStroke(ctx, '#3a3a40', 1.5);
  // 键盘格
  ctx.fillStyle = '#6a6a72';
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      ctx.fillRect(c4 - 8 * u + col * 5 * u, cy + 1 * u + row * 4 * u, 4 * u, 3 * u);
    }
  }
  // 翻盖（上）
  ctx.fillStyle = '#3a3a40';
  ctx.beginPath();
  ctx.roundRect(c4 - 10 * u, cy - 18 * u, 20 * u, 18 * u, 2);
  fillStroke(ctx, '#3a3a40', 1.5);
  // 屏幕
  ctx.fillStyle = '#a0d8a0';
  ctx.fillRect(c4 - 7 * u, cy - 15 * u, 14 * u, 11 * u);
  ctx.strokeStyle = THEME.textInk;
  ctx.lineWidth = 1;
  ctx.strokeRect(c4 - 7 * u, cy - 15 * u, 14 * u, 11 * u);
  // 笑脸图标
  dot(ctx, c4 - 2 * u, cy - 11 * u, 0.9 * u, THEME.textInk);
  dot(ctx, c4 + 2 * u, cy - 11 * u, 0.9 * u, THEME.textInk);
  ctx.strokeStyle = THEME.textInk;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(c4, cy - 8 * u, 1.5 * u, 0, Math.PI);
  ctx.stroke();
}

// ────────────────────────────────────────
//  统一入口
// ────────────────────────────────────────
const CHAR_DRAWERS: Record<string, (ctx: Ctx, cx: number, cy: number, size: number) => void> = {
  dayuye: drawDayuye,
  xiaoxuesheng: drawXiaoxuesheng,
  huimao: drawHuimao,
  huanggou: drawHuanggou,
  luren: drawLuren,
  weizhuang_dayuye: drawWeizhuangDayuye,
};

export function drawCharacter(ctx: Ctx, id: string, cx: number, cy: number, size: number): void {
  const fn = CHAR_DRAWERS[id];
  if (!fn) {
    ctx.fillStyle = THEME.primaryRed;
    ctx.fillRect(cx - size / 2, cy - size / 2, size, size);
    return;
  }
  fn(ctx, cx, cy, size);
}
