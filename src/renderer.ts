// Canvas 绘制工具 · 方向 A 灯泡街招

import { loadSprite } from './sprites';
import { THEME, FF } from './theme';

export interface Renderer {
  ctx: any;
  width: number;
  height: number;
  canvas: any;
}

export function createRenderer(): Renderer {
  const canvas: any = wx.createCanvas();
  const ctx: any = canvas.getContext('2d');

  let w = 0, h = 0;
  try {
    const info: any = (wx as any).getWindowInfo();
    w = info.windowWidth;
    h = info.windowHeight;
  } catch (_) {
    const info: any = wx.getSystemInfoSync();
    w = info.screenWidth || 375;
    h = info.screenHeight || 667;
  }
  canvas.width = w;
  canvas.height = h;

  console.log('[renderer] canvas', w, 'x', h);
  return { ctx, width: w, height: h, canvas };
}

// ── 字体辅助 ──

function setFont(ctx: any, size: number, weight: 'normal' | 'bold' | 'black' = 'bold', family: string = FF.zh): void {
  // Canvas font 顺序: [weight] [size]px [family]
  ctx.font = `${weight === 'black' ? '900' : weight} ${size}px ${family}`;
}

// ── 基础 ──

export function clear(r: Renderer, color = THEME.bgDeep): void {
  r.ctx.fillStyle = color;
  r.ctx.fillRect(0, 0, r.width, r.height);
}

export function drawCenteredText(
  r: Renderer,
  text: string,
  cy: number,
  fontSize: number,
  color = '#ffffff',
  weight: 'normal' | 'bold' | 'black' = 'bold',
  family: string = FF.zh,
): void {
  r.ctx.fillStyle = color;
  setFont(r.ctx, fontSize, weight, family);
  r.ctx.textAlign = 'center';
  r.ctx.textBaseline = 'middle';
  r.ctx.fillText(text, r.width / 2, cy);
}

export function drawText(
  r: Renderer,
  text: string,
  x: number,
  y: number,
  fontSize: number,
  color: string,
  weight: 'normal' | 'bold' | 'black' = 'bold',
  family: string = FF.zh,
  align: 'left' | 'center' | 'right' = 'left',
): void {
  r.ctx.fillStyle = color;
  setFont(r.ctx, fontSize, weight, family);
  r.ctx.textAlign = align;
  r.ctx.textBaseline = 'middle';
  r.ctx.fillText(text, x, y);
}

// ── 街招专属原语 ──

// 3D 立体文字（黄字 + 黑描边 + 红落差阴影）—— 街招招牌的灵魂
// v2: 加黑描边让字"挑出"背景；多层红色阴影更厚实
export function draw3DText(
  r: Renderer,
  text: string,
  cx: number,
  cy: number,
  fontSize: number,
  mainColor: string = THEME.primaryYellow,
  shadowColor: string = THEME.primaryRed,
  depth = 6,
  outlineColor: string | null = THEME.textInk,
  outlineWidth = 4,
): void {
  setFont(r.ctx, fontSize, 'black');
  r.ctx.textAlign = 'center';
  r.ctx.textBaseline = 'middle';

  // 红色多层 drop shadow
  r.ctx.fillStyle = shadowColor;
  for (let i = depth; i >= 1; i--) {
    r.ctx.fillText(text, cx, cy + i);
  }
  // 黑色描边（让黄字脱离背景）
  if (outlineColor) {
    r.ctx.strokeStyle = outlineColor;
    r.ctx.lineWidth = outlineWidth;
    r.ctx.lineJoin = 'round';
    r.ctx.strokeText(text, cx, cy);
  }
  // 主黄色
  r.ctx.fillStyle = mainColor;
  r.ctx.fillText(text, cx, cy);
}

// 描边文字
export function drawOutlineText(
  r: Renderer,
  text: string,
  cx: number,
  cy: number,
  fontSize: number,
  fill: string,
  outline: string,
  outlineWidth = 4,
): void {
  setFont(r.ctx, fontSize, 'bold');
  r.ctx.textAlign = 'center';
  r.ctx.textBaseline = 'middle';
  r.ctx.strokeStyle = outline;
  r.ctx.lineWidth = outlineWidth;
  r.ctx.lineJoin = 'round';
  r.ctx.strokeText(text, cx, cy);
  r.ctx.fillStyle = fill;
  r.ctx.fillText(text, cx, cy);
}

// 灯泡描点边框（街招签名元素）—— v2: 加 halo glow
export function drawMarqueeDots(
  r: Renderer,
  x: number, y: number,
  len: number,
  axis: 'h' | 'v',
  color: string = THEME.bulbCream,
  dotR = 3,
  spacing = 14,
  pulse = 0,
): void {
  const n = Math.floor(len / spacing);
  for (let i = 0; i <= n; i++) {
    const phase = pulse + i * 0.7;
    const alpha = 0.75 + 0.25 * Math.sin(phase);
    const cx = axis === 'h' ? x + i * spacing : x;
    const cy = axis === 'h' ? y : y + i * spacing;

    // halo
    const haloGrad = r.ctx.createRadialGradient(cx, cy, 0, cx, cy, dotR * 2.5);
    haloGrad.addColorStop(0, applyAlpha(color, 0.4 * alpha));
    haloGrad.addColorStop(1, applyAlpha(color, 0));
    r.ctx.fillStyle = haloGrad;
    r.ctx.beginPath();
    r.ctx.arc(cx, cy, dotR * 2.5, 0, Math.PI * 2);
    r.ctx.fill();

    // 实心灯泡
    r.ctx.fillStyle = applyAlpha(color, alpha);
    r.ctx.beginPath();
    r.ctx.arc(cx, cy, dotR, 0, Math.PI * 2);
    r.ctx.fill();
  }
}

export function drawMarqueeRect(
  r: Renderer,
  x: number, y: number, w: number, h: number,
  color: string = THEME.bulbCream,
  dotR = 3,
  spacing = 14,
  pulse = 0,
): void {
  drawMarqueeDots(r, x, y, w, 'h', color, dotR, spacing, pulse);
  drawMarqueeDots(r, x, y + h, w, 'h', color, dotR, spacing, pulse + Math.PI);
  drawMarqueeDots(r, x, y, h, 'v', color, dotR, spacing, pulse + Math.PI / 2);
  drawMarqueeDots(r, x + w, y, h, 'v', color, dotR, spacing, pulse + Math.PI * 1.5);
}

// 街招卡片：黄边 + 红 drop shadow
export function drawArcadeCard(
  r: Renderer,
  x: number, y: number, w: number, h: number,
  bgColor: string = THEME.bgDeep,
  borderColor: string = THEME.primaryYellow,
  shadowColor: string = THEME.primaryRed,
  borderWidth = 3,
  shadowDepth = 5,
): void {
  r.ctx.fillStyle = shadowColor;
  r.ctx.fillRect(x + shadowDepth, y + shadowDepth, w, h);
  r.ctx.fillStyle = borderColor;
  r.ctx.fillRect(x, y, w, h);
  r.ctx.fillStyle = bgColor;
  r.ctx.fillRect(x + borderWidth, y + borderWidth, w - borderWidth * 2, h - borderWidth * 2);
}

// 章戳：旋转矩形 + 字
export function drawStamp(
  r: Renderer,
  text: string,
  cx: number, cy: number,
  fontSize: number,
  bgColor: string = THEME.primaryRed,
  textColor: string = THEME.primaryYellow,
  rotation = -3,
): void {
  r.ctx.save();
  r.ctx.translate(cx, cy);
  r.ctx.rotate(rotation * Math.PI / 180);

  setFont(r.ctx, fontSize, 'black');
  const w = r.ctx.measureText(text).width + 30;
  const h = fontSize + 16;

  r.ctx.fillStyle = 'rgba(0,0,0,0.55)';
  r.ctx.fillRect(-w / 2 + 3, -h / 2 + 3, w, h);
  r.ctx.fillStyle = bgColor;
  r.ctx.fillRect(-w / 2, -h / 2, w, h);
  // 黄色细边
  r.ctx.strokeStyle = textColor;
  r.ctx.lineWidth = 1.5;
  r.ctx.strokeRect(-w / 2 + 3, -h / 2 + 3, w - 6, h - 6);

  r.ctx.fillStyle = textColor;
  r.ctx.textAlign = 'center';
  r.ctx.textBaseline = 'middle';
  r.ctx.fillText(text, 0, 0);

  r.ctx.restore();
}

// 红色横贯胶带
export function drawRedTape(
  r: Renderer,
  text: string, cy: number,
  fontSize: number,
  bgColor: string = THEME.primaryRed,
  borderColor: string = THEME.primaryYellow,
  textColor: string = THEME.primaryYellow,
  rotation = -4,
): void {
  r.ctx.save();
  r.ctx.translate(r.width / 2, cy);
  r.ctx.rotate(rotation * Math.PI / 180);

  const w = r.width * 1.5;
  const h = fontSize + 30;

  // 阴影
  r.ctx.fillStyle = 'rgba(0,0,0,0.55)';
  r.ctx.fillRect(-w / 2, -h / 2 + 7, w, h);
  // 红底
  r.ctx.fillStyle = bgColor;
  r.ctx.fillRect(-w / 2, -h / 2, w, h);
  // 黄边
  r.ctx.fillStyle = borderColor;
  r.ctx.fillRect(-w / 2, -h / 2, w, 3);
  r.ctx.fillRect(-w / 2, h / 2 - 3, w, 3);

  // 字（黑描边 + 黄填充）
  setFont(r.ctx, fontSize, 'black');
  r.ctx.textAlign = 'center';
  r.ctx.textBaseline = 'middle';
  r.ctx.strokeStyle = THEME.textInk;
  r.ctx.lineWidth = 3;
  r.ctx.lineJoin = 'round';
  r.ctx.strokeText(text, 0, 0);
  r.ctx.fillStyle = textColor;
  r.ctx.fillText(text, 0, 0);

  r.ctx.restore();
}

// 虚线框
export function drawDashedBox(
  r: Renderer,
  x: number, y: number, w: number, h: number,
  color: string = THEME.primaryYellow,
  lineW = 2,
  dash = 8,
  gap = 6,
): void {
  r.ctx.strokeStyle = color;
  r.ctx.lineWidth = lineW;
  r.ctx.setLineDash([dash, gap]);
  r.ctx.strokeRect(x, y, w, h);
  r.ctx.setLineDash([]);
}

// 票据（上下锯齿）
export function drawReceiptBox(
  r: Renderer,
  x: number, y: number, w: number, h: number,
  bgColor: string = THEME.bulbCream,
): void {
  r.ctx.fillStyle = 'rgba(0,0,0,0.5)';
  r.ctx.fillRect(x + 4, y + 4, w, h);

  r.ctx.fillStyle = bgColor;
  r.ctx.fillRect(x, y, w, h);

  const teethSize = 8;
  const teethCount = Math.floor(w / (teethSize * 2));
  for (let i = 0; i < teethCount; i++) {
    // 顶部锯齿（向上 V）
    r.ctx.beginPath();
    r.ctx.moveTo(x + i * teethSize * 2, y);
    r.ctx.lineTo(x + i * teethSize * 2 + teethSize, y - teethSize);
    r.ctx.lineTo(x + (i + 1) * teethSize * 2, y);
    r.ctx.closePath();
    r.ctx.fillStyle = bgColor;
    r.ctx.fill();
    // 底部锯齿（向下 V）
    r.ctx.beginPath();
    r.ctx.moveTo(x + i * teethSize * 2, y + h);
    r.ctx.lineTo(x + i * teethSize * 2 + teethSize, y + h + teethSize);
    r.ctx.lineTo(x + (i + 1) * teethSize * 2, y + h);
    r.ctx.closePath();
    r.ctx.fill();
  }
}

// CTA 按钮
export function drawCTAButton(
  r: Renderer,
  text: string,
  cx: number, cy: number, w: number, h: number,
  bgColor: string = THEME.primaryYellow,
  borderColor: string = THEME.textInk,
  shadowColor: string = THEME.primaryRed,
  textColor: string = THEME.textInk,
  fontSize = 22,
): void {
  const x = cx - w / 2, y = cy - h / 2;
  r.ctx.fillStyle = shadowColor;
  r.ctx.fillRect(x + 1, y + 6, w, h);
  r.ctx.fillStyle = borderColor;
  r.ctx.fillRect(x, y, w, h);
  r.ctx.fillStyle = bgColor;
  r.ctx.fillRect(x + 4, y + 4, w - 8, h - 8);
  // 顶部高光
  r.ctx.fillStyle = 'rgba(255,255,255,0.18)';
  r.ctx.fillRect(x + 4, y + 4, w - 8, (h - 8) * 0.4);

  r.ctx.fillStyle = textColor;
  setFont(r.ctx, fontSize, 'black');
  r.ctx.textAlign = 'center';
  r.ctx.textBaseline = 'middle';
  r.ctx.fillText(text, cx, cy);
}

// ── sprite 绘制（v2: 严格保持原始 aspect ratio） ──

export async function drawSpriteCentered(
  r: Renderer,
  path: string,
  cy: number,
  maxSize: number,
): Promise<void> {
  await drawSpriteFit(r, path, r.width / 2, cy, maxSize, maxSize);
}

export async function drawSpriteAt(
  r: Renderer,
  path: string,
  cx: number,
  cy: number,
  maxSize: number,
): Promise<void> {
  await drawSpriteFit(r, path, cx, cy, maxSize, maxSize);
}

// 保持 aspect ratio 把 sprite 装进 maxW x maxH 的 box，居中
export async function drawSpriteFit(
  r: Renderer,
  path: string,
  cx: number,
  cy: number,
  maxW: number,
  maxH: number,
): Promise<void> {
  try {
    const img: any = await loadSprite(path);
    const iw = img.width, ih = img.height;
    if (!iw || !ih) return;
    const scale = Math.min(maxW / iw, maxH / ih);
    const dw = iw * scale, dh = ih * scale;
    const x = cx - dw / 2, y = cy - dh / 2;
    r.ctx.imageSmoothingEnabled = false;
    r.ctx.drawImage(img, x, y, dw, dh);
  } catch (e) {
    console.error('[renderer] sprite load failed:', path, e);
    r.ctx.fillStyle = THEME.primaryRed;
    r.ctx.fillRect(cx - maxW / 2, cy - maxH / 2, maxW, maxH);
  }
}

// 场景背景（保持 aspect ratio 用 cover 模式填满）
export async function drawSceneBG(
  r: Renderer,
  scenePath: string,
  overlayColor: string = THEME.overlaySplash,
): Promise<void> {
  try {
    const img: any = await loadSprite(scenePath);
    const iw = img.width, ih = img.height;
    const scale = Math.max(r.width / iw, r.height / ih);
    const dw = iw * scale, dh = ih * scale;
    const dx = (r.width - dw) / 2, dy = (r.height - dh) / 2;
    r.ctx.imageSmoothingEnabled = false;
    r.ctx.drawImage(img, dx, dy, dw, dh);
  } catch (e) {
    clear(r, THEME.bgDeep);
  }
  r.ctx.fillStyle = overlayColor;
  r.ctx.fillRect(0, 0, r.width, r.height);
}

// ── 辅助 ──

function applyAlpha(color: string, alpha: number): string {
  if (color.startsWith('#') && color.length === 7) {
    const ri = parseInt(color.slice(1, 3), 16);
    const gi = parseInt(color.slice(3, 5), 16);
    const bi = parseInt(color.slice(5, 7), 16);
    return `rgba(${ri},${gi},${bi},${alpha})`;
  }
  return color;
}

// 文字按宽度自动换行
export function drawWrappedText(
  r: Renderer,
  text: string,
  cx: number, cy: number,
  maxWidth: number,
  fontSize: number,
  color: string,
  weight: 'normal' | 'bold' | 'black' = 'bold',
  family: string = FF.zh,
  lineHeight = 1.45,
): number {
  r.ctx.fillStyle = color;
  setFont(r.ctx, fontSize, weight, family);
  r.ctx.textAlign = 'center';
  r.ctx.textBaseline = 'middle';

  const lines: string[] = [];
  let cur = '';
  for (let i = 0; i < text.length; i++) {
    const next = cur + text[i];
    if (r.ctx.measureText(next).width > maxWidth && cur.length > 0) {
      lines.push(cur);
      cur = text[i];
    } else {
      cur = next;
    }
  }
  if (cur) lines.push(cur);

  const totalH = lines.length * fontSize * lineHeight;
  const startY = cy - totalH / 2 + fontSize * lineHeight / 2;
  for (let i = 0; i < lines.length; i++) {
    r.ctx.fillText(lines[i], cx, startY + i * fontSize * lineHeight);
  }
  return totalH;
}
