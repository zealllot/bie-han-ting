// 5 难度轴参数曲线
// 见 ADR 0006 / 0007 v2

export interface Difficulty {
  timeWindow: number;
  spawnInterval: number;
  maxOnScreen: number;
  jitterAmplitude: number;
}

export function getDifficulty(score: number): Difficulty {
  // 难度加速：0-200 分内基本爬到天花板（之前是 0-500）
  const t = Math.min(1, score / 200);

  // A 轴：1.3s → 0.4s（之前 1.5 → 0.5）
  const timeWindow = 1300 - 900 * t;

  // D 轴：1.4s → 0.3s（之前 2 → 0.4）
  const spawnInterval = 1400 - 1100 * t;

  // C 轴：阶梯前压（之前 30/150/350/500）
  let maxOnScreen = 1;
  if (score >= 10) maxOnScreen = 2;   // 10 分就上双按钮
  if (score >= 50) maxOnScreen = 3;   // 50 分上三按钮
  if (score >= 120) maxOnScreen = 4;  // 120 上四
  if (score >= 200) maxOnScreen = 5;  // 200 上五（最大）

  // E·F1：10 分就开始抖
  const jitterAmplitude = score < 10 ? 0 : Math.min(8, 2 + (score - 10) * 0.035);

  return { timeWindow, spawnInterval, maxOnScreen, jitterAmplitude };
}

// 每次 spawn 后，下一次允许 spawn 的延迟随机抖动到 0.6x-1.4x（D 轴去规律化）
export function jitteredSpawnDelay(baseInterval: number): number {
  return baseInterval * (0.6 + Math.random() * 0.8);
}

export const MILESTONES: { score: number; charId: string }[] = [
  { score: 100, charId: 'huimao' },
  { score: 200, charId: 'luren' },
  { score: 300, charId: 'weizhuang_dayuye' },
  { score: 500, charId: 'huanggou' },
];

export function getNewMilestoneUnlocks(prevScore: number, newScore: number): string[] {
  return MILESTONES
    .filter(m => m.score > prevScore && m.score <= newScore)
    .map(m => m.charId);
}
