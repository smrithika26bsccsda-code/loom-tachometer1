export const GameState = {
  MAIN_MENU: 'MAIN_MENU',
  LEVEL_SELECT: 'LEVEL_SELECT',
  PLAYING: 'PLAYING',
  PAUSED: 'PAUSED',
  LEVEL_COMPLETE: 'LEVEL_COMPLETE',
  GAME_OVER: 'GAME_OVER',
  ALL_LEVELS_COMPLETE: 'ALL_LEVELS_COMPLETE'
};

export class GameEngine {
  constructor(renderer, ui) {
    this.renderer = renderer;
    this.ui = ui;
    this.state = GameState.MAIN_MENU;
    this.lastTime = 0;
    this.rafId = null;
    this.bgTime = 0;
    this.elapsed = 0;
    this.stability = 100;
    this.score = 0;
    this.lives = 3;
    this.cycleProgress = 0;
  }

  setState(newState) {
    this.state = newState;
  }

  startLoop() {
    this.lastTime = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - this.lastTime) / 1000);
      this.lastTime = now;
      this.update(dt);
      this.renderer.render(this, dt);
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  stopLoop() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
  }

  update(dt) {
    this.bgTime += dt;
    if (this.state !== GameState.PLAYING) return;
    this.elapsed += dt;
  }
}
