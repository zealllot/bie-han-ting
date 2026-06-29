// 触摸事件抽象

export type TapHandler = (x: number, y: number) => void;

let currentHandler: TapHandler | null = null;

export function setTapHandler(handler: TapHandler | null): void {
  currentHandler = handler;
}

export function initInput(): void {
  wx.onTouchStart((e) => {
    if (!currentHandler) return;
    const t = e.touches[0];
    if (!t) return;
    currentHandler(t.clientX, t.clientY);
  });
}
