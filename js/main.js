import { UIManager } from './ui.js';
import { Renderer } from './renderer.js';
import { GameEngine, GameState } from './game.js';

window.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('game-canvas');
  const renderer = new Renderer(canvas);
  window.addEventListener('resize', () => renderer.resize());

  let game = null;
  const ui = new UIManager({
    onPlay: () => {
      game.setState(GameState.PLAYING);
      ui.clearOverlay();
      ui.setHUDVisible(true);
    },
    onShowLevels: () => ui.showMainMenu(true),
    onShowSettings: () => ui.showSettings({ sound: true, shake: true }),
    onMainMenu: () => {
      game.setState(GameState.MAIN_MENU);
      ui.showMainMenu(true);
    },
    onToggleSound: () => ui.showMainMenu(false)
  });

  game = new GameEngine(renderer, ui);
  game.startLoop();
  ui.showMainMenu(true);
});
