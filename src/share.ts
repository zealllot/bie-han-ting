// 微信小游戏分享 · wx.shareAppMessage

const SHARE_TITLES = [
  '我撑了 {score} 分！来挑战「别喊停」',
  '别欺负天津小学生 · 我撑了 {score} 分',
  '看到反派别按！我撑了 {score} 分',
  '我妈弃保了 · 我撑了 {score} 分',
];

export function initShare(getScore: () => number): void {
  try {
    wx.showShareMenu({ withShareTicket: false } as any);
    wx.onShareAppMessage(() => {
      const score = getScore();
      const title = SHARE_TITLES[Math.floor(Math.random() * SHARE_TITLES.length)]
        .replace('{score}', `${score}`);
      return {
        title,
        // imageUrl 留空让微信自动截屏
      };
    });
  } catch (e) {
    console.warn('[share] init failed', e);
  }
}

export function triggerShare(score: number): void {
  try {
    const title = SHARE_TITLES[Math.floor(Math.random() * SHARE_TITLES.length)]
      .replace('{score}', `${score}`);
    (wx as any).shareAppMessage({ title });
  } catch (e) {
    console.warn('[share] trigger failed', e);
  }
}
