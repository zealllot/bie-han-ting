// 持久化存储 · 用 wx.setStorageSync

const KEY_HIGH_SCORE = 'biehanting:highscore';

export function loadHighScore(): number {
  try {
    const v = wx.getStorageSync(KEY_HIGH_SCORE);
    if (typeof v === 'number') return v;
    if (typeof v === 'string') return parseInt(v, 10) || 0;
    return 0;
  } catch (e) {
    return 0;
  }
}

export function saveHighScore(score: number): void {
  try {
    wx.setStorageSync(KEY_HIGH_SCORE, score);
  } catch (e) {
    console.warn('[storage] save high score failed', e);
  }
}
