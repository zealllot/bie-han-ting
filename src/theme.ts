// 方向 A · 灯泡街招（Arcade Marquee）视觉系统

export const THEME = {
  // 街招色板
  bgDeep:        '#1a0808',
  bgBrick:       '#2a0d0d',
  primaryRed:    '#d62828',
  primaryYellow: '#ffc933',
  primaryGold:   '#ffaa00',
  bulbCream:     '#fdf6c0',
  bulbWhite:     '#fff8e1',
  accentGreen:   '#3eb853',
  accentDanger:  '#ff5722',
  textInk:       '#1a0808',
  textDim:       '#b08855',
  paperCream:    '#f4ecd8',

  // 背景遮罩色（v2 scene 已经够暗，遮罩调低）
  overlaySplash: 'rgba(26,8,8,0.62)',
  overlayTeach:  'rgba(26,8,8,0.68)',
  overlayChal:   'rgba(26,8,8,0.42)',
  overlayDeath:  'rgba(60,4,4,0.72)',
};

// 字体：family 和 weight 分开，避免 Canvas font 字符串拼接错乱
export const FF = {
  zh: '"PingFang SC", "Heiti SC", "Microsoft YaHei", sans-serif',
  mono: '"Menlo", "Consolas", "Courier New", monospace',
};
