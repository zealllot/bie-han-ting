// 游戏状态机
import { Character } from './data';

export type FrameType = 'splash' | 'teaching' | 'challenge' | 'death';

export interface Button {
  id: number;
  character: Character | null; // null = bonus 黄金奖励
  isBonus: boolean;
  cx: number;
  cy: number;
  size: number;
  spawnedAt: number;
  expiresAt: number;
  jitter: { x: number; y: number };
  driftDx: number;  // 漂移速度 px/sec
  driftDy: number;
  poppedAt: number; // 被点对时记录，用于 250ms shrink 动画
}

export interface DeathInfo {
  character: Character;
  reason: 'tapped-enemy' | 'missed-ally';
}

export interface GameState {
  frame: FrameType;
  score: number;
  highScore: number;
  scorePopAt: number;
  teachingQueue: Character[];
  currentTeaching: Character | null;
  unlockedIds: Set<string>;
  buttons: Button[];
  lastSpawnAt: number;
  nextSpawnDelay: number;
  nextButtonId: number;
  death: DeathInfo | null;
  deathAt: number;
  challengeStartedAt: number;
  shareBtnBox: { x: number, y: number, w: number, h: number } | null;

  // 游戏 feel 增强
  combo: number;
  comboMultiplier: number;
  multiplierShownAt: number; // 倍率变化时刻，触发 banner 动画
  multiplierBannerValue: number; // banner 显示的倍率值
  stage: number;
  stageBannerAt: number;     // stage 变化时刻
  lastBonusSpawnAt: number;  // 上次黄金奖励 spawn 时间
}

export function newGameState(): GameState {
  return {
    frame: 'splash',
    score: 0,
    highScore: 0,
    scorePopAt: 0,
    teachingQueue: [],
    currentTeaching: null,
    unlockedIds: new Set(),
    buttons: [],
    lastSpawnAt: 0,
    nextSpawnDelay: 0,
    nextButtonId: 0,
    death: null,
    deathAt: 0,
    challengeStartedAt: 0,
    shareBtnBox: null,
    combo: 0,
    comboMultiplier: 1,
    multiplierShownAt: 0,
    multiplierBannerValue: 1,
    stage: 1,
    stageBannerAt: 0,
    lastBonusSpawnAt: 0,
  };
}
