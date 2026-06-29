// 4 个 frame 渲染 · 方向 A 灯泡街招

import {
  Renderer,
  drawCenteredText,
  drawText,
  drawSpriteFit,
  drawSceneBG,
  draw3DText,
  drawMarqueeDots,
  drawArcadeCard,
  drawStamp,
  drawRedTape,
  drawDashedBox,
  drawCTAButton,
  drawWrappedText,
  drawReceiptBox,
} from './renderer';
import { loadSprite } from './sprites';
import { GameState } from './state';
import { Character, SCENE_BG, ITEMS_IMG } from './data';
import { THEME, FF } from './theme';

const POP_ANIM_MS = 250;
const SPAWN_ANIM_MS = 200;
const DEATH_FLASH_MS = 400;

// ════════════════════════════════════════
//  SPLASH
// ════════════════════════════════════════

export async function renderSplash(r: Renderer, state: GameState): Promise<void> {
  await drawSceneBG(r, SCENE_BG, THEME.overlaySplash);

  const t = Date.now() / 200;

  // marquee strip
  const stripY = 28;
  const stripH = 40;
  r.ctx.fillStyle = THEME.primaryRed;
  r.ctx.fillRect(0, stripY, r.width, stripH);
  r.ctx.fillStyle = THEME.primaryYellow;
  r.ctx.fillRect(0, stripY, r.width, 3);
  r.ctx.fillRect(0, stripY + stripH - 3, r.width, 3);
  drawMarqueeDots(r, 18, stripY + 8, r.width - 36, 'h', THEME.primaryYellow, 2.5, 12, t);
  drawMarqueeDots(r, 18, stripY + stripH - 8, r.width - 36, 'h', THEME.primaryYellow, 2.5, 12, t + Math.PI);
  drawCenteredText(r, '★ 幸 运 大 转 盘 · 50 一 把 ★', stripY + stripH / 2, 16, THEME.primaryYellow, 'black');

  // 标题
  const titleCenterY = r.height * 0.32;
  draw3DText(r, '别', r.width / 2 - 4, titleCenterY - 92, 88, THEME.primaryYellow, THEME.primaryRed, 8, THEME.textInk, 5);
  draw3DText(r, '喊', r.width / 2 + 4, titleCenterY, 88, THEME.bulbCream, THEME.primaryRed, 8, THEME.textInk, 5);
  draw3DText(r, '停', r.width / 2 - 4, titleCenterY + 92, 88, THEME.primaryYellow, THEME.primaryRed, 8, THEME.textInk, 5);
  drawCenteredText(r, 'B I E   H A N   T I N G', titleCenterY + 162, 13, THEME.bulbCream, 'bold', FF.mono);

  // 规则
  const ruleY = r.height * 0.66;
  const ruleH = 84;
  const rulePad = 28;
  r.ctx.fillStyle = 'rgba(255,201,51,0.1)';
  r.ctx.fillRect(rulePad, ruleY, r.width - rulePad * 2, ruleH);
  drawDashedBox(r, rulePad, ruleY, r.width - rulePad * 2, ruleH, THEME.primaryYellow, 2, 8, 6);
  drawCenteredText(r, '看到 玩家方 · 要 按', ruleY + 24, 18, THEME.accentGreen, 'black');
  drawCenteredText(r, '看到 反派 · 千 万 别 按', ruleY + 54, 18, THEME.accentDanger, 'black');

  // 最高撑分
  if (state.highScore > 0) {
    const hiY = ruleY + ruleH + 22;
    drawCenteredText(r, '最 高 撑 分', hiY, 11, THEME.textDim, 'bold', FF.mono);
    draw3DText(r, `${state.highScore}`, r.width / 2, hiY + 30, 40, THEME.bulbCream, THEME.primaryRed, 4, THEME.textInk, 3);
  }

  // CTA 呼吸
  const breathing = 1 + 0.035 * Math.sin(t / 2.2);
  r.ctx.save();
  r.ctx.translate(r.width / 2, r.height - 96);
  r.ctx.scale(breathing, breathing);
  drawCTAButton(r, '▶  点 击 开 始', 0, 0, 240, 54, THEME.primaryYellow, THEME.textInk, THEME.primaryRed, THEME.textInk, 20);
  r.ctx.restore();

  // ─── 底部署名 + AI 标识（ADR 0009/0010 合规）───
  drawCenteredText(
    r,
    '灵感来源 @肥龙和老西 · 与原作者无商业关联',
    r.height - 42,
    9,
    THEME.textDim,
    'normal',
    FF.zh,
  );
  drawCenteredText(
    r,
    '美术由 豆包 Seedream AI 生成',
    r.height - 24,
    9,
    THEME.textDim,
    'normal',
    FF.zh,
  );
}

// ════════════════════════════════════════
//  TEACHING
// ════════════════════════════════════════

export async function renderTeaching(r: Renderer, c: Character): Promise<void> {
  await drawSceneBG(r, SCENE_BG, THEME.overlayTeach);

  const t = Date.now() / 200;

  drawStamp(r, '★ 认 识 角 色 ★', 118, 56, 13, THEME.primaryRed, THEME.primaryYellow, -3);

  const storyY = 102;
  const storyH = 72;
  const sp = 18;
  r.ctx.fillStyle = 'rgba(0,0,0,0.5)';
  r.ctx.fillRect(sp + 3, storyY + 3, r.width - sp * 2, storyH);
  r.ctx.fillStyle = THEME.primaryRed;
  r.ctx.fillRect(sp, storyY, 5, storyH);
  r.ctx.fillStyle = THEME.bulbCream;
  r.ctx.fillRect(sp + 5, storyY, r.width - sp * 2 - 5, storyH);
  drawWrappedText(r, c.story, r.width / 2 + 3, storyY + storyH / 2, r.width - sp * 2 - 28, 14, THEME.textInk, 'bold');

  const cardY = 200;
  const cardX = 32;
  const cardW = r.width - 64;
  const cardH = 260;
  r.ctx.fillStyle = THEME.primaryRed;
  r.ctx.fillRect(cardX + 6, cardY + 6, cardW, cardH);
  r.ctx.fillStyle = THEME.textInk;
  r.ctx.fillRect(cardX, cardY, cardW, cardH);
  const grad = r.ctx.createLinearGradient(0, cardY, 0, cardY + cardH);
  grad.addColorStop(0, '#f4d34a');
  grad.addColorStop(1, THEME.primaryYellow);
  r.ctx.fillStyle = grad;
  r.ctx.fillRect(cardX + 3, cardY + 3, cardW - 6, cardH - 6);
  drawMarqueeDots(r, cardX + 22, cardY + 16, cardW - 44, 'h', THEME.bulbCream, 4, 17, t);
  drawMarqueeDots(r, cardX + 22, cardY + cardH - 16, cardW - 44, 'h', THEME.bulbCream, 4, 17, t + Math.PI);
  await drawSpriteFit(r, c.sprite, r.width / 2, cardY + cardH / 2 + 4, cardW - 70, cardH - 70);

  const nameY = cardY + cardH + 40;
  draw3DText(r, c.name, r.width / 2, nameY, 42, THEME.bulbCream, THEME.textInk, 4, null, 0);
  drawCenteredText(r, `"${c.catchphrase}"`, nameY + 40, 17, THEME.primaryYellow, 'bold');

  const isAlly = c.alignment === 'ally';
  const verdictY = nameY + 76;
  const verdictH = 64;
  r.ctx.fillStyle = 'rgba(0,0,0,0.5)';
  r.ctx.fillRect(28 + 4, verdictY + 4, r.width - 56, verdictH);
  r.ctx.fillStyle = isAlly ? THEME.accentGreen : THEME.primaryRed;
  r.ctx.fillRect(28, verdictY, r.width - 56, verdictH);
  drawDashedBox(r, 36, verdictY + 7, r.width - 72, verdictH - 14, THEME.primaryYellow, 2, 7, 5);
  drawCenteredText(r, isAlly ? '✓ 玩 家 方 · 必 须 按' : '✗ 反 派 · 千 万 别 按', verdictY + 24, 22, THEME.primaryYellow, 'black');
  drawCenteredText(r, isAlly ? 'ALLY · TAP IN TIME' : 'ENEMY · DO NOT TAP', verdictY + verdictH - 16, 9, THEME.bulbCream, 'bold', FF.mono);

  drawWrappedText(r, '辨识：' + getKeyHint(c), r.width / 2, verdictY + verdictH + 24, r.width - 56, 12, THEME.bulbCream, 'bold');
  drawCenteredText(r, '▶ 点 击 屏 幕 继 续', r.height - 36, 14, THEME.primaryYellow, 'bold');
}

// ════════════════════════════════════════
//  CHALLENGE
// ════════════════════════════════════════

export async function renderChallenge(r: Renderer, state: GameState, now: number): Promise<void> {
  await drawSceneBG(r, SCENE_BG, THEME.overlayChal);

  const t = now / 200;

  // 撑分（带 pop 动画）
  const scoreY = 72;
  const popElapsed = now - state.scorePopAt;
  const popScale = popElapsed < 200 ? 1 + 0.25 * (1 - popElapsed / 200) : 1;
  r.ctx.save();
  r.ctx.translate(r.width / 2, scoreY);
  r.ctx.scale(popScale, popScale);
  draw3DText(r, `${state.score}`, 0, 0, 68, THEME.primaryYellow, THEME.primaryRed, 6, THEME.textInk, 4);
  r.ctx.restore();
  drawCenteredText(r, '撑 分 · SCORE', scoreY + 52, 11, THEME.bulbCream, 'bold', FF.mono);

  // 喘息
  const breatherLeft = 800 - (now - state.challengeStartedAt);
  if (breatherLeft > 0 && state.buttons.length === 0) {
    drawStamp(r, '准 备…', r.width / 2, r.height * 0.5, 22, THEME.primaryRed, THEME.primaryYellow, -2);
  }

  // 按钮（带 spawn/pop 动画）
  for (const b of state.buttons) {
    const total = b.expiresAt - b.spawnedAt;
    const lifeLeft = Math.max(0, (b.expiresAt - now) / total);
    const cx = b.cx + b.jitter.x;
    const cy = b.cy + b.jitter.y;
    const half = b.size / 2;
    const isAlert = lifeLeft < 0.3 && b.poppedAt === 0 && !b.isBonus;
    const alertPulse = isAlert ? Math.sin(t * 5) * 0.5 + 0.5 : 0;

    let animScale = 1;
    const sinceSpawn = now - b.spawnedAt;
    if (sinceSpawn < SPAWN_ANIM_MS) {
      const p = sinceSpawn / SPAWN_ANIM_MS;
      animScale = 1 - Math.pow(1 - p, 3);
    }
    if (b.poppedAt > 0) {
      const sincePop = now - b.poppedAt;
      const p = Math.min(1, sincePop / POP_ANIM_MS);
      animScale = p < 0.3 ? 1 + 0.4 * (p / 0.3) : 1.4 * (1 - (p - 0.3) / 0.7);
    }

    if (b.isBonus) {
      // ─── 黄金奖励按钮 ───
      const goldPulse = Math.sin(t * 8) * 0.5 + 0.5;
      // 光晕
      const haloGrad = r.ctx.createRadialGradient(cx, cy, 0, cx, cy, b.size * 0.9);
      haloGrad.addColorStop(0, `rgba(255,215,80,${0.4 + 0.3 * goldPulse})`);
      haloGrad.addColorStop(1, 'rgba(255,215,80,0)');
      r.ctx.fillStyle = haloGrad;
      r.ctx.beginPath();
      r.ctx.arc(cx, cy, b.size * 0.9, 0, Math.PI * 2);
      r.ctx.fill();

      r.ctx.save();
      r.ctx.translate(cx, cy);
      r.ctx.scale(animScale, animScale);

      // 金色方框
      r.ctx.fillStyle = '#aa7700';
      r.ctx.fillRect(-half + 5, -half + 5, b.size, b.size);
      r.ctx.fillStyle = '#ffd700';
      r.ctx.fillRect(-half, -half, b.size, b.size);
      r.ctx.fillStyle = '#ffea60';
      r.ctx.fillRect(-half + 4, -half + 4, b.size - 8, b.size - 8);

      // 大字 +5
      r.ctx.fillStyle = '#aa6600';
      r.ctx.font = `900 ${b.size * 0.35}px ${FF.zh}`;
      r.ctx.textAlign = 'center';
      r.ctx.textBaseline = 'middle';
      r.ctx.fillText('+5', 0, -6);

      // 标语
      r.ctx.fillStyle = '#7a4400';
      r.ctx.font = `bold ${b.size * 0.13}px ${FF.zh}`;
      r.ctx.fillText('黄金奖励', 0, b.size * 0.22);

      r.ctx.restore();

      // 闪烁星点
      for (let i = 0; i < 4; i++) {
        const sa = (i / 4) * Math.PI * 2 + t * 0.5;
        const sx = cx + Math.cos(sa) * (half + 12);
        const sy = cy + Math.sin(sa) * (half + 12);
        r.ctx.fillStyle = `rgba(255,235,150,${0.6 + 0.4 * goldPulse})`;
        r.ctx.beginPath();
        r.ctx.arc(sx, sy, 3, 0, Math.PI * 2);
        r.ctx.fill();
      }

      // 倒计时
      const barW = b.size - 24;
      const barH = 5;
      const barY = cy + half - 14;
      r.ctx.fillStyle = 'rgba(0,0,0,0.4)';
      r.ctx.fillRect(cx - barW / 2, barY, barW, barH);
      r.ctx.fillStyle = '#ffea60';
      r.ctx.fillRect(cx - barW / 2, barY, barW * lifeLeft, barH);
      continue;
    }

    // 常规按钮
    r.ctx.save();
    r.ctx.translate(cx, cy);
    r.ctx.scale(animScale, animScale);

    r.ctx.fillStyle = THEME.primaryRed;
    r.ctx.fillRect(-half + 5, -half + 5, b.size, b.size);
    r.ctx.fillStyle = isAlert ? THEME.accentDanger : THEME.primaryYellow;
    r.ctx.fillRect(-half, -half, b.size, b.size);
    r.ctx.fillStyle = THEME.bgDeep;
    r.ctx.fillRect(-half + 3, -half + 3, b.size - 6, b.size - 6);
    r.ctx.fillStyle = 'rgba(255,201,51,0.08)';
    r.ctx.fillRect(-half + 3, -half + 3, b.size - 6, 8);

    r.ctx.restore();

    if (b.character) {
      await drawSpriteFit(r, b.character.sprite, cx, cy - 6, (b.size - 28) * animScale, (b.size - 28) * animScale);
    }

    if (b.poppedAt === 0) {
      const barW = b.size - 24;
      const barH = 6;
      const barY = cy + half - 16;
      r.ctx.fillStyle = 'rgba(0,0,0,0.4)';
      r.ctx.fillRect(cx - barW / 2, barY, barW, barH);
      r.ctx.fillStyle = lifeLeft > 0.4 ? THEME.primaryYellow : THEME.accentDanger;
      r.ctx.fillRect(cx - barW / 2, barY, barW * lifeLeft, barH);
      r.ctx.strokeStyle = THEME.textInk;
      r.ctx.lineWidth = 1;
      r.ctx.strokeRect(cx - barW / 2, barY, barW, barH);
    }

    if (isAlert) {
      r.ctx.strokeStyle = `rgba(255, 87, 34, ${0.5 + alertPulse * 0.5})`;
      r.ctx.lineWidth = 3;
      r.ctx.strokeRect(cx - half - 5, cy - half - 5, b.size + 10, b.size + 10);
    }
  }

  // ── Combo 显示（左下角）──
  if (state.combo >= 3) {
    const cy = r.height - 56;
    drawText(r, 'COMBO', 18, cy, 10, THEME.textDim, 'bold', FF.mono, 'left');
    draw3DText(r, `${state.combo}`, 38, cy + 22, 26, THEME.primaryYellow, THEME.primaryRed, 3, THEME.textInk, 2);
    if (state.comboMultiplier > 1) {
      r.ctx.save();
      r.ctx.translate(r.width - 38, cy + 12);
      drawText(r, `×${state.comboMultiplier}`, 0, 0, 28, THEME.accentGreen, 'black', FF.zh, 'center');
      r.ctx.restore();
    }
  }

  // ── 倍率 banner（每次升级 1.2 秒）──
  const multElapsed = now - state.multiplierShownAt;
  if (multElapsed < 1200 && state.multiplierBannerValue > 1) {
    const p = multElapsed / 1200;
    let bannerScale = 1, bannerAlpha = 1;
    if (p < 0.15) { bannerScale = 0.5 + 3 * p; bannerAlpha = p / 0.15; }
    else if (p < 0.7) { bannerScale = 1.4 - 0.4 * (p - 0.15) / 0.55; }
    else { bannerAlpha = 1 - (p - 0.7) / 0.3; }
    r.ctx.save();
    r.ctx.translate(r.width / 2, r.height * 0.45);
    r.ctx.scale(bannerScale, bannerScale);
    r.ctx.globalAlpha = Math.max(0, bannerAlpha);
    draw3DText(r, `COMBO ×${state.multiplierBannerValue}!`, 0, 0, 36, THEME.primaryYellow, THEME.primaryRed, 6, THEME.textInk, 4);
    r.ctx.restore();
  }

  // ── Stage banner ──
  const stageElapsed = now - state.stageBannerAt;
  if (stageElapsed < 1500 && state.stageBannerAt > 0) {
    const p = stageElapsed / 1500;
    let bannerX = 0, bannerAlpha = 1;
    if (p < 0.2) { bannerX = -r.width * (1 - p / 0.2); }
    else if (p > 0.8) { bannerX = r.width * (p - 0.8) / 0.2; bannerAlpha = 1 - (p - 0.8) / 0.2; }
    r.ctx.save();
    r.ctx.globalAlpha = Math.max(0, bannerAlpha);
    r.ctx.translate(bannerX, 0);
    drawRedTape(r, `★  S T A G E   ${state.stage}  ★`, r.height * 0.4, 32, THEME.primaryRed, THEME.primaryYellow, THEME.primaryYellow, -3);
    r.ctx.restore();
  }

  // 底部 stage 标识
  drawCenteredText(r, `STAGE ${state.stage}  ·  已识 ${state.unlockedIds.size} 角色`, r.height - 26, 10, THEME.textDim, 'bold', FF.mono);
}

// ════════════════════════════════════════
//  DEATH
// ════════════════════════════════════════

export async function renderDeath(r: Renderer, state: GameState, now: number): Promise<void> {
  // 场景背景（重遮罩 + 红血色，保留氛围又不抢戏）
  await drawSceneBG(r, SCENE_BG, 'rgba(15,4,4,0.82)');
  // 加红血色叠加
  r.ctx.fillStyle = 'rgba(80,8,8,0.45)';
  r.ctx.fillRect(0, 0, r.width, r.height);
  // 中心暗角
  const vig = r.ctx.createRadialGradient(r.width / 2, r.height * 0.5, r.width * 0.25, r.width / 2, r.height * 0.5, r.width);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(0,0,0,0.7)');
  r.ctx.fillStyle = vig;
  r.ctx.fillRect(0, 0, r.width, r.height);

  // 入场红闪
  const deathElapsed = now - state.deathAt;
  if (deathElapsed < DEATH_FLASH_MS) {
    const a = 1 - deathElapsed / DEATH_FLASH_MS;
    r.ctx.fillStyle = `rgba(255,40,40,${0.55 * a})`;
    r.ctx.fillRect(0, 0, r.width, r.height);
  }

  // 整体上移：所有 y 坐标 -0.03~0.05
  // 红胶带
  drawRedTape(r, '✗  没 中 了 大 哥  ✗', r.height * 0.08, 40, THEME.primaryRed, THEME.primaryYellow, THEME.primaryYellow, -4);

  // 撑分
  drawCenteredText(r, '撑 了', r.height * 0.16, 22, THEME.primaryYellow, 'bold');
  draw3DText(r, `${state.score}`, r.width / 2, r.height * 0.23, 80, THEME.bulbCream, THEME.primaryRed, 7, THEME.textInk, 5);
  drawCenteredText(r, '分', r.height * 0.30, 20, THEME.primaryYellow, 'bold');

  if (state.score > 0 && state.score === state.highScore) {
    drawStamp(r, '✨ 新 纪 录 ✨', r.width / 2, r.height * 0.34, 16, THEME.primaryYellow, THEME.primaryRed, 2);
  }

  // 翻车票据
  if (state.death) {
    const c = state.death.character;
    const recY = r.height * 0.38;
    const recH = 130;
    const recPad = 24;
    drawReceiptBox(r, recPad, recY, r.width - recPad * 2, recH, THEME.bulbCream);
    drawCenteredText(r, '★ 翻 车 现 场 笔 录 ★', recY + 20, 19, THEME.textInk, 'black', FF.mono);

    r.ctx.strokeStyle = THEME.textInk;
    r.ctx.lineWidth = 1;
    r.ctx.setLineDash([3, 3]);
    r.ctx.beginPath();
    r.ctx.moveTo(recPad + 10, recY + 40);
    r.ctx.lineTo(r.width - recPad - 10, recY + 40);
    r.ctx.stroke();
    r.ctx.setLineDash([]);

    // 角色头像（更大）
    await drawSpriteFit(r, c.sprite, recPad + 48, recY + 88, 72, 72);

    drawText(r, c.name, recPad + 102, recY + 70, 30, THEME.textInk, 'black', FF.zh, 'left');
    const reasonText = state.death.reason === 'tapped-enemy'
      ? '按了反派 → 喊慢了！'
      : '漏按玩家方 → 没中';
    drawText(r, reasonText, recPad + 102, recY + 106, 18, THEME.primaryRed, 'bold', FF.zh, 'left');
  }

  // 奖品：道具图（字号与图同重量）
  try {
    const items: any = await loadSprite(ITEMS_IMG);
    const prizePad = 20;
    const innerPad = 16;
    const titleH = 44;     // 标题区域加大
    const footerH = 32;    // footer 区域加大
    const availW = r.width - prizePad * 2 - innerPad * 2;
    const iw = items.width, ih = items.height;
    const dw = availW;
    const dh = dw * (ih / iw);

    const prizeBoxH = titleH + dh + footerH + 14;
    // 按钮区上方留 30px 透气
    const prizeY = r.height - 130 - prizeBoxH;

    r.ctx.fillStyle = 'rgba(255,201,51,0.12)';
    r.ctx.fillRect(prizePad, prizeY, r.width - prizePad * 2, prizeBoxH);
    drawDashedBox(r, prizePad, prizeY, r.width - prizePad * 2, prizeBoxH, THEME.primaryYellow, 2, 8, 6);

    // 标题（字号 +50%）
    drawCenteredText(r, '▼ 差 点 中 的 奖 品 ▼', prizeY + 24, 22, THEME.primaryYellow, 'bold', FF.zh);

    const dx = (r.width - dw) / 2, dy = prizeY + titleH;
    r.ctx.imageSmoothingEnabled = false;
    r.ctx.drawImage(items, dx, dy, dw, dh);

    // 底部说明（往上挪，留更多盒内边距）
    drawCenteredText(r, '都是假货', prizeY + prizeBoxH - 24, 16, THEME.bulbCream, 'black', FF.zh);
    drawCenteredText(r, '塑料钥匙 · 巧克力金条 · 玩具纸钞 · 翻盖手机', prizeY + prizeBoxH - 8, 11, THEME.textDim, 'normal', FF.zh);
  } catch (e) {/* */ }

  // ── 双按钮（分享 + 重来）放大 ──
  const btnY = r.height - 62;
  const btnW = (r.width - 48) / 2 - 8;
  const btnH = 64;

  const shareX = 24;
  drawCTAButton(r, '↗  分 享', shareX + btnW / 2, btnY, btnW, btnH, THEME.accentGreen, THEME.textInk, '#1a6028', THEME.bulbCream, 22);
  const restartX = r.width - 24 - btnW;
  drawCTAButton(r, '▶  重 来', restartX + btnW / 2, btnY, btnW, btnH, THEME.primaryYellow, THEME.textInk, THEME.primaryRed, THEME.textInk, 22);

  state.shareBtnBox = { x: shareX, y: btnY - btnH / 2, w: btnW, h: btnH };
}

function getKeyHint(c: Character): string {
  switch (c.id) {
    case 'dayuye': return '深棕雷锋帽 + 圆胖脸 + 藏蓝棉袄 + 金牙';
    case 'xiaoxuesheng': return '蘑菇头 + 亮黄卫衣 + 橙书包';
    case 'huimao': return '灰斑纹猫 + 黑皮夹克 + 嘴叼牙签';
    case 'huanggou': return '金毛大狗 + 黑西装 + 黑墨镜';
    case 'luren': return '深灰鸭舌帽 + 墨绿夹克';
    case 'weizhuang_dayuye': return '黄帽似小学生 + 但脸是大爷的胡渣 + 金牙';
    default: return c.name;
  }
}
