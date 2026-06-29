// 程序化音效（WebAudio Oscillator，无需音频文件）

let ctx: any = null;
let muted = false;

function ensureCtx(): any {
  if (ctx) return ctx;
  try {
    ctx = (wx as any).createWebAudioContext();
    console.log('[audio] WebAudio ready');
  } catch (e) {
    console.warn('[audio] WebAudio unavailable', e);
    ctx = null;
  }
  return ctx;
}

function beep(freq: number, durMs: number, vol = 0.12, type: 'sine' | 'square' | 'triangle' | 'sawtooth' = 'sine'): void {
  if (muted) return;
  const c = ensureCtx();
  if (!c) return;
  try {
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, c.currentTime);
    // ADSR-lite：避免爆破音
    gain.gain.setValueAtTime(0, c.currentTime);
    gain.gain.linearRampToValueAtTime(vol, c.currentTime + 0.005);
    gain.gain.linearRampToValueAtTime(0, c.currentTime + durMs / 1000);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start();
    osc.stop(c.currentTime + durMs / 1000);
  } catch (e) {
    /* ignore */
  }
}

function sweep(startFreq: number, endFreq: number, durMs: number, vol = 0.15): void {
  if (muted) return;
  const c = ensureCtx();
  if (!c) return;
  try {
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(startFreq, c.currentTime);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), c.currentTime + durMs / 1000);
    gain.gain.setValueAtTime(0, c.currentTime);
    gain.gain.linearRampToValueAtTime(vol, c.currentTime + 0.01);
    gain.gain.linearRampToValueAtTime(0, c.currentTime + durMs / 1000);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start();
    osc.stop(c.currentTime + durMs / 1000);
  } catch (e) {
    /* ignore */
  }
}

export function soundCorrect(): void { beep(880, 80, 0.10, 'sine'); }
export function soundCorrectCombo(combo: number): void {
  // combo 越高音越高
  const freq = 880 + Math.min(combo, 20) * 40;
  beep(freq, 70, 0.10, 'sine');
}
export function soundSpawn(): void { beep(520, 30, 0.06, 'sine'); }
export function soundUnlock(): void {
  beep(660, 80, 0.12, 'triangle');
  setTimeout(() => beep(880, 100, 0.12, 'triangle'), 90);
  setTimeout(() => beep(1100, 140, 0.12, 'triangle'), 200);
}
export function soundDeath(): void {
  sweep(440, 80, 350, 0.18);
}
export function soundTeachingNext(): void { beep(500, 50, 0.08); }
export function soundStart(): void {
  beep(440, 60, 0.10);
  setTimeout(() => beep(660, 80, 0.10), 70);
}

export function setMuted(m: boolean): void { muted = m; }
export function isMuted(): boolean { return muted; }
