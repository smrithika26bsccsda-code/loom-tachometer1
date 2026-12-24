// Input Manager for mouse, touch, and keyboard controls
export class InputManager {
  constructor(canvas, callbacks) {
    this.canvas = canvas;
    this.cb = callbacks;
    this.bindEvents();
  }

  bindEvents() {
    const getCanvasPos = (clientX, clientY) => {
      const rect = this.canvas.getBoundingClientRect();
      return {
        x: clientX - rect.left,
        y: clientY - rect.top
      };
    };

    this.canvas.addEventListener('pointerdown', (e) => {
      const pos = getCanvasPos(e.clientX, e.clientY);
      this.cb.onPointerDown?.(pos.x, pos.y);
    });

    window.addEventListener('keydown', (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.code === 'Space') {
        e.preventDefault();
        this.cb.onEmergencyBrake?.();
      } else if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') {
        this.cb.onPauseToggle?.();
      } else if (e.key === 'r' || e.key === 'R') {
        this.cb.onRestart?.();
      } else if (e.key >= '1' && e.key <= '6') {
        this.cb.onQuickLevel?.(Number(e.key));
      }
    });
  }
}
