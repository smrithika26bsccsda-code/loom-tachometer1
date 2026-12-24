import { UIManager } from './ui.js';

window.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');

  const resize = () => {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
    ctx.fillStyle = '#101820';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };
  window.addEventListener('resize', resize);
  resize();

  const ui = new UIManager({
    onPlay: () => console.log('Play clicked'),
    onShowLevels: () => console.log('Levels clicked'),
    onShowSettings: () => ui.showSettings({ sound: true, shake: true }),
    onMainMenu: () => ui.showMainMenu(true),
    onToggleSound: () => ui.showMainMenu(false)
  });

  ui.showMainMenu(true);
});
