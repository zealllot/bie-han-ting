// Button 生成 / 命中检测 / 抖动 / 漂移

import { Character } from './data';
import { Button } from './state';

export function makeButton(
  character: Character,
  screenW: number,
  screenH: number,
  existing: Button[],
  now: number,
  timeWindow: number,
  id: number,
  isBonus: boolean = false,
  driftSpeed: number = 0,
): Button {
  // 按钮缩小约 30%（之前太大了）
  const size = isBonus
    ? Math.min(90, screenW * 0.22)   // bonus 稍小
    : Math.min(110, screenW * 0.28);

  const padding = 24;
  const minX = size / 2 + padding;
  const maxX = screenW - size / 2 - padding;
  const minY = screenH * 0.22;
  const maxY = screenH * 0.85;

  let cx = (minX + maxX) / 2;
  let cy = (minY + maxY) / 2;
  for (let i = 0; i < 25; i++) {
    const tryX = minX + Math.random() * (maxX - minX);
    const tryY = minY + Math.random() * (maxY - minY);
    const tooClose = existing.some(b =>
      Math.abs(b.cx - tryX) < size * 0.95 &&
      Math.abs(b.cy - tryY) < size * 0.95
    );
    if (!tooClose) {
      cx = tryX;
      cy = tryY;
      break;
    }
  }

  // 漂移速度：随机方向，速度按 driftSpeed
  const angle = Math.random() * Math.PI * 2;
  const driftDx = Math.cos(angle) * driftSpeed;
  const driftDy = Math.sin(angle) * driftSpeed;

  return {
    id,
    character: isBonus ? null : character,
    isBonus,
    cx,
    cy,
    size,
    spawnedAt: now,
    expiresAt: now + timeWindow,
    jitter: { x: 0, y: 0 },
    driftDx,
    driftDy,
    poppedAt: 0,
  };
}

export function hitTest(buttons: Button[], x: number, y: number): Button | null {
  for (let i = buttons.length - 1; i >= 0; i--) {
    const b = buttons[i];
    if (b.poppedAt > 0) continue; // 已 pop 不参与命中
    const half = b.size / 2;
    const bx = b.cx + b.jitter.x;
    const by = b.cy + b.jitter.y;
    if (x >= bx - half && x <= bx + half && y >= by - half && y <= by + half) {
      return b;
    }
  }
  return null;
}

export function updateJitter(buttons: Button[], amplitude: number): void {
  if (amplitude <= 0) {
    for (const b of buttons) {
      b.jitter.x = 0;
      b.jitter.y = 0;
    }
    return;
  }
  for (const b of buttons) {
    b.jitter.x = (Math.random() - 0.5) * amplitude * 2;
    b.jitter.y = (Math.random() - 0.5) * amplitude * 2;
  }
}

// 更新按钮位置（漂移 + 反弹）
export function updateDrift(buttons: Button[], dtSec: number, screenW: number, screenH: number): void {
  const padding = 24;
  for (const b of buttons) {
    if (b.poppedAt > 0) continue;
    const half = b.size / 2;
    b.cx += b.driftDx * dtSec;
    b.cy += b.driftDy * dtSec;
    // 反弹
    if (b.cx - half < padding) { b.cx = padding + half; b.driftDx = Math.abs(b.driftDx); }
    if (b.cx + half > screenW - padding) { b.cx = screenW - padding - half; b.driftDx = -Math.abs(b.driftDx); }
    if (b.cy - half < screenH * 0.22) { b.cy = screenH * 0.22 + half; b.driftDy = Math.abs(b.driftDy); }
    if (b.cy + half > screenH * 0.85) { b.cy = screenH * 0.85 - half; b.driftDy = -Math.abs(b.driftDy); }
  }
}
