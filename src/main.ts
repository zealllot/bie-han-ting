// 主循环 + 状态机

import { CHARACTERS, getCharacter, SCENE_BG, ITEMS_IMG } from './data';
import { createRenderer, Renderer } from './renderer';
import { initInput, setTapHandler } from './input';
import { GameState, newGameState } from './state';
import { getDifficulty, getNewMilestoneUnlocks, jitteredSpawnDelay } from './difficulty';
import { makeButton, hitTest, updateJitter, updateDrift } from './buttons';
import { renderSplash, renderTeaching, renderChallenge, renderDeath } from './frames';
import { preloadAll } from './sprites';
import {
  soundCorrectCombo,
  soundSpawn,
  soundUnlock,
  soundDeath,
  soundTeachingNext,
  soundStart,
} from './audio';
import { loadHighScore, saveHighScore } from './storage';
import { initShare, triggerShare } from './share';

declare function requestAnimationFrame(cb: () => void): number;

let renderer: Renderer;
const state: GameState = newGameState();

const POST_TEACHING_BREATHER_MS = 800;
const POP_ANIM_MS = 250;

// Combo 阶梯
function multiplierFromCombo(combo: number): number {
  if (combo >= 50) return 5;
  if (combo >= 30) return 4;
  if (combo >= 15) return 3;
  if (combo >= 5)  return 2;
  return 1;
}

// Stage 计算（每 50 撑分一个 stage）
function stageFromScore(score: number): number {
  return Math.floor(score / 50) + 1;
}

// 漂移速度（随撑分增长，配合更快的难度曲线）
function driftSpeedAt(score: number): number {
  if (score < 15) return 0;
  return Math.min(55, 10 + (score - 15) * 0.2);
}

let lastTickAt = 0;

export function start(): void {
  renderer = createRenderer();
  initInput();
  setTapHandler(onTap);

  state.highScore = loadHighScore();
  console.log('[main] loaded highScore:', state.highScore);

  initShare(() => state.score);

  preloadAll([
    SCENE_BG,
    ITEMS_IMG,
    ...CHARACTERS.map(c => c.sprite),
  ]).then(() => console.log('[main] sprites preloaded'));

  enterSplash();
  rafLoop();
  console.log('[main] game started');
}

function enterSplash(): void {
  state.frame = 'splash';
  state.buttons = [];
  state.teachingQueue = [];
  state.currentTeaching = null;
  state.death = null;
  state.shareBtnBox = null;
  state.combo = 0;
  state.comboMultiplier = 1;
}

function startNewGame(): void {
  state.score = 0;
  state.scorePopAt = 0;
  state.combo = 0;
  state.comboMultiplier = 1;
  state.multiplierShownAt = 0;
  state.stage = 1;
  state.stageBannerAt = 0;
  state.lastBonusSpawnAt = 0;
  state.unlockedIds = new Set(['dayuye', 'xiaoxuesheng']);
  state.buttons = [];
  state.lastSpawnAt = 0;
  state.nextSpawnDelay = 0;
  state.nextButtonId = 0;
  state.teachingQueue = [getCharacter('dayuye'), getCharacter('xiaoxuesheng')];
  soundStart();
  advanceTeaching();
}

function advanceTeaching(): void {
  if (state.teachingQueue.length === 0) {
    state.frame = 'challenge';
    state.challengeStartedAt = Date.now();
    state.lastSpawnAt = 0;
    state.nextSpawnDelay = 0;
    return;
  }
  state.currentTeaching = state.teachingQueue.shift()!;
  state.frame = 'teaching';
  if (state.score > 0) soundUnlock();
  else soundTeachingNext();
}

function onTap(x: number, y: number): void {
  if (state.frame === 'splash') {
    startNewGame();
    return;
  }
  if (state.frame === 'teaching') {
    soundTeachingNext();
    advanceTeaching();
    return;
  }
  if (state.frame === 'death') {
    if (state.shareBtnBox) {
      const b = state.shareBtnBox;
      if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
        triggerShare(state.score);
        return;
      }
    }
    enterSplash();
    return;
  }
  if (state.frame === 'challenge') {
    const hit = hitTest(state.buttons, x, y);
    if (!hit) return;

    if (hit.isBonus) {
      // 黄金奖励：+5 分 +5 combo
      hit.poppedAt = Date.now();
      state.combo += 5;
      checkComboMultiplier();
      soundCorrectCombo(state.combo);
      addScore(5);
      return;
    }
    if (hit.character!.alignment === 'enemy') {
      die(hit.character!, 'tapped-enemy');
    } else {
      hit.poppedAt = Date.now();
      state.combo++;
      checkComboMultiplier();
      soundCorrectCombo(state.combo);
      addScore(1);
    }
  }
}

function checkComboMultiplier(): void {
  const newMult = multiplierFromCombo(state.combo);
  if (newMult > state.comboMultiplier) {
    state.comboMultiplier = newMult;
    state.multiplierShownAt = Date.now();
    state.multiplierBannerValue = newMult;
  }
}

function tickChallenge(now: number, dtSec: number): void {
  const diff = getDifficulty(state.score);

  const sinceStart = now - state.challengeStartedAt;
  if (sinceStart < POST_TEACHING_BREATHER_MS) return;

  // 清理 popped
  state.buttons = state.buttons.filter(b => {
    if (b.poppedAt > 0 && now - b.poppedAt > POP_ANIM_MS) return false;
    return true;
  });

  // 过期检查
  let died = false;
  const remaining: typeof state.buttons = [];
  for (const b of state.buttons) {
    if (b.poppedAt > 0) {
      remaining.push(b);
      continue;
    }
    if (b.expiresAt <= now) {
      if (b.isBonus) {
        // bonus 漏掉无惩罚
      } else if (b.character!.alignment === 'ally') {
        die(b.character!, 'missed-ally');
        died = true;
        break;
      } else {
        // 反派自然过期 +1
        state.combo++;
        checkComboMultiplier();
        soundCorrectCombo(state.combo);
        addScore(1);
      }
    } else {
      remaining.push(b);
    }
  }
  if (died) return;
  state.buttons = remaining;
  if (state.frame !== 'challenge') return;

  // ── 黄金奖励 spawn（每 20-40 秒）──
  const sinceBonus = now - state.lastBonusSpawnAt;
  const bonusInterval = 20000 + Math.random() * 20000;
  if (sinceBonus > bonusInterval && state.score > 10) {
    const dummy = CHARACTERS[0]; // 占位，bonus 不用 character
    state.buttons.push(
      makeButton(dummy, renderer.width, renderer.height, state.buttons, now, 2500, state.nextButtonId++, true, driftSpeedAt(state.score) * 1.5)
    );
    state.lastBonusSpawnAt = now;
    soundSpawn();
  }

  // ── 普通 spawn ──
  const sinceSpawn = now - state.lastSpawnAt;
  const activeCount = state.buttons.filter(b => b.poppedAt === 0 && !b.isBonus).length;
  if (activeCount < diff.maxOnScreen &&
      (state.lastSpawnAt === 0 || sinceSpawn > state.nextSpawnDelay)) {
    const pool = Array.from(state.unlockedIds).map(getCharacter);
    if (pool.length > 0) {
      const c = pool[Math.floor(Math.random() * pool.length)];
      state.buttons.push(
        makeButton(c, renderer.width, renderer.height, state.buttons, now, diff.timeWindow, state.nextButtonId++, false, driftSpeedAt(state.score))
      );
      state.lastSpawnAt = now;
      state.nextSpawnDelay = jitteredSpawnDelay(diff.spawnInterval);
      soundSpawn();
    }
  }

  // 抖动 + 漂移
  updateJitter(state.buttons.filter(b => b.poppedAt === 0), diff.jitterAmplitude);
  updateDrift(state.buttons, dtSec, renderer.width, renderer.height);
}

function addScore(baseN: number): void {
  const prev = state.score;
  const gained = baseN * state.comboMultiplier;
  state.score += gained;
  state.scorePopAt = Date.now();
  if (state.score > state.highScore) {
    state.highScore = state.score;
    saveHighScore(state.highScore);
  }

  // Stage 变化检查
  const newStage = stageFromScore(state.score);
  if (newStage > state.stage) {
    state.stage = newStage;
    state.stageBannerAt = Date.now();
  }

  const unlocks = getNewMilestoneUnlocks(prev, state.score);
  for (const id of unlocks) {
    if (!state.unlockedIds.has(id)) {
      state.unlockedIds.add(id);
      state.teachingQueue.push(getCharacter(id));
    }
  }
  if (state.teachingQueue.length > 0 && state.frame === 'challenge') {
    state.buttons = [];
    advanceTeaching();
  }
}

function die(character: any, reason: 'tapped-enemy' | 'missed-ally'): void {
  state.death = { character, reason };
  state.frame = 'death';
  state.deathAt = Date.now();
  state.buttons = [];
  state.combo = 0;
  state.comboMultiplier = 1;
  soundDeath();
}

function rafLoop(): void {
  const now = Date.now();
  const dtSec = lastTickAt === 0 ? 0 : Math.min(0.05, (now - lastTickAt) / 1000);
  lastTickAt = now;

  if (state.frame === 'challenge') tickChallenge(now, dtSec);

  if (state.frame === 'splash') renderSplash(renderer, state);
  else if (state.frame === 'teaching' && state.currentTeaching) renderTeaching(renderer, state.currentTeaching);
  else if (state.frame === 'challenge') renderChallenge(renderer, state, now);
  else if (state.frame === 'death') renderDeath(renderer, state, now);

  requestAnimationFrame(rafLoop);
}
