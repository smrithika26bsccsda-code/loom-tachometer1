import { UIManager } from './ui.js';
import { Renderer } from './renderer.js';
import { GameEngine, GameState } from './game.js';
import { InputManager } from './input.js';

window.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('game-canvas');
  const renderer = new Renderer(canvas);
  window.addEventListener('resize', () => renderer.resize());

  let game = null;
  const ui = new UIManager({
    onPlay: () => game.loadLevel(1),
    onShowLevels: () => ui.showMainMenu(true),
    onShowSettings: () => ui.showSettings({ sound: true, shake: true }),
    onMainMenu: () => {
      game.setState(GameState.MAIN_MENU);
      ui.showMainMenu(true);
    },
    onPauseToggle: () => {
      if (game.state === GameState.PLAYING) {
        game.setState(GameState.PAUSED);
        ui.showPauseMenu();
      } else if (game.state === GameState.PAUSED) {
        game.setState(GameState.PLAYING);
        ui.clearOverlay();
      }
    },
    onRestart: () => {
      if (game.currentLevel) game.loadLevel(game.currentLevel.id);
    },
    onNextLevel: () => {
      if (game.currentLevel) game.loadLevel(game.currentLevel.id + 1);
    },
    onToggleSound: () => ui.showMainMenu(false)
  });

  game = new GameEngine(renderer, ui);

  new InputManager(canvas, {
    onPointerDown: (x, y) => game.handlePointerDown(x, y),
    onEmergencyBrake: () => game.triggerEmergencyBrake(),
    onPauseToggle: () => ui.cb.onPauseToggle(),
    onRestart: () => ui.cb.onRestart()
  });

  game.startLoop();
  ui.showMainMenu(true);
});
