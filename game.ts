// 「别喊停」小游戏入口

import { start } from './src/main';

console.log('[game] booting...');
try {
  start();
  console.log('[game] boot complete');
} catch (e) {
  console.error('[game] boot failed:', e);
  throw e;
}
