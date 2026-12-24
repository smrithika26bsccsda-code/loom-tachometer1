import { UIManager } from './ui.js';
import { Renderer } from './renderer.js';
import { GameEngine, GameState } from './game.js';
import { InputManager } from './input.js';
import { LEVELS } from './levels.js';
import { loadSaveData, saveProgress } from './storage.js';

window.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('game-canvas');
  const renderer = new Renderer(canvas);
  window.addEventListener('resize', () => renderer.resize());

  let game = null;
  const ui = new UIManager({
    onPlay: () => game.loadLevel(1),
    onShowLevels: () => ui.showLevelSelect(LEVELS, loadSaveData()),
    onSelectLevel: (id) => game.loadLevel(id),
    onShowSettings: () => ui.showSettings({ sound: !loadSaveData().muted, shake: true }),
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
    onToggleSound: () => {
      const data = loadSaveData();
      data.muted = !data.muted;
      saveProgress(data);
      game.audio.setMuted(data.muted);
      ui.showMainMenu(!data.muted);
    }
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
