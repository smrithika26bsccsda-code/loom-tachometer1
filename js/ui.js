// UI Manager for menus, HUD, level select, settings, and overlays
export class UIManager {
  constructor(callbacks) {
    this.cb = callbacks;
    this.overlay = document.getElementById('ui-overlay');
    this.topBar = document.getElementById('top-bar');
    this.hudLevel = document.getElementById('hud-level');
    this.hudLevelName = document.getElementById('hud-level-name');
    this.stabilityFill = document.getElementById('stability-fill');
    this.stabilityText = document.getElementById('stability-text');
    this.cycleFill = document.getElementById('cycle-fill');
    this.cycleText = document.getElementById('cycle-text');
    this.hudScore = document.getElementById('hud-score');
    this.hudLives = document.getElementById('hud-lives');
    this.hudTimer = document.getElementById('hud-timer');
    this.btnPause = document.getElementById('btn-pause');

    if (this.btnPause) {
      this.btnPause.addEventListener('click', () => this.cb.onPauseToggle?.());
    }
  }

  setHUDVisible(visible) {
    this.topBar.classList.toggle('hidden', !visible);
  }

  updateHUD({ levelId, levelName, stability, cycleProgress, score, lives, elapsed }) {
    if (levelId !== undefined) this.hudLevel.textContent = `Level ${levelId}`;
    if (levelName !== undefined) this.hudLevelName.textContent = levelName;
    if (stability !== undefined) {
      const s = Math.max(0, Math.min(100, Math.round(stability)));
      this.stabilityFill.style.width = `${s}%`;
      this.stabilityFill.style.backgroundColor =
        s > 60 ? 'var(--safe)' : s > 30 ? 'var(--warn)' : 'var(--danger)';
      this.stabilityText.textContent = `${s}%`;
    }
    if (cycleProgress !== undefined) {
      const c = Math.max(0, Math.min(100, Math.round(cycleProgress * 100)));
      this.cycleFill.style.width = `${c}%`;
      this.cycleText.textContent = `${c}%`;
    }
    if (score !== undefined) this.hudScore.textContent = `Score: ${Math.max(0, Math.floor(score))}`;
    if (lives !== undefined) this.hudLives.textContent = `Lives: ${lives}`;
    if (elapsed !== undefined) {
      const mins = String(Math.floor(elapsed / 60)).padStart(2, '0');
      const secs = String(Math.floor(elapsed % 60)).padStart(2, '0');
      this.hudTimer.textContent = `${mins}:${secs}`;
    }
  }

  clearOverlay() {
    this.overlay.innerHTML = '';
    this.overlay.style.pointerEvents = 'none';
  }

  showModal(html) {
    this.overlay.innerHTML = `<div class="modal-backdrop">${html}</div>`;
    this.overlay.style.pointerEvents = 'auto';
  }

  showMainMenu(soundEnabled) {
    this.setHUDVisible(false);
    this.showModal(`
      <div class="menu-card">
        <div class="industrial-badge">INDUSTRIAL WEAVING CONTROL</div>
        <h1 class="game-title">LOOM TACHOMETER</h1>
        <p class="subtitle">Regulate shafts, balance flywheels, survive EMPs &amp; untangle warp threads.</p>
        <div class="menu-actions">
          <button class="btn primary" id="menu-play">▶ Play Game</button>
          <button class="btn" id="menu-levels">⚙ Level Select</button>
          <button class="btn" id="menu-instructions">📖 Instructions</button>
          <button class="btn" id="menu-settings">🔧 Settings</button>
          <button class="btn" id="menu-sound">${soundEnabled ? '🔊 Sound: ON' : '🔇 Sound: OFF'}</button>
        </div>
        <div class="credits">Built with HTML5 Canvas &amp; Vanilla JS</div>
      </div>
    `);
    document.getElementById('menu-play').onclick = () => this.cb.onPlay?.();
    document.getElementById('menu-levels').onclick = () => this.cb.onShowLevels?.();
    document.getElementById('menu-instructions').onclick = () => this.showInstructions();
    document.getElementById('menu-settings').onclick = () => this.cb.onShowSettings?.();
    document.getElementById('menu-sound').onclick = () => this.cb.onToggleSound?.();
  }

  showLevelSelect(levels, saveData, devMode = false) {
    this.setHUDVisible(false);
    const cards = levels.map((lvl) => {
      const unlocked = devMode || lvl.id <= (saveData.unlockedLevel || 1) || (Array.isArray(saveData.unlockedLevels) && saveData.unlockedLevels.includes(lvl.id));
      const completed = Array.isArray(saveData.completedLevels) && saveData.completedLevels.includes(lvl.id);
      const best = saveData.bestScores[lvl.id] || 0;
      const stars = saveData.stars[lvl.id] || 0;
      const starStr = '★'.repeat(stars) + '☆'.repeat(3 - stars);
      return `
        <div class="level-card ${unlocked ? 'unlocked' : 'locked'}" data-id="${lvl.id}">
          <div class="lvl-header">
            <span class="lvl-num">LVL ${lvl.id}</span>
            <span class="lvl-diff">${lvl.difficulty}</span>
          </div>
          <h3>${lvl.name}</h3>
          <div class="lvl-stars">${starStr}</div>
          <div class="lvl-meta">
            <span>${completed ? '✓ Completed' : unlocked ? 'Unlocked' : '🔒 Locked'}</span>
            <span>Best: ${best}</span>
          </div>
        </div>
      `;
    }).join('');

    this.showModal(`
      <div class="menu-card wide">
        <h2>Select Level</h2>
        <div class="level-grid">${cards}</div>
        <div class="menu-row">
          <button class="btn" id="lvl-back">← Back</button>
          <label class="dev-toggle">
            <input type="checkbox" id="dev-unlock" ${devMode ? 'checked' : ''} />
            Dev Mode (Unlock All)
          </label>
        </div>
      </div>
    `);

    document.getElementById('lvl-back').onclick = () => this.cb.onMainMenu?.();
    document.getElementById('dev-unlock').onchange = (e) => {
      this.cb.onToggleDevMode?.(e.target.checked);
    };
    this.overlay.querySelectorAll('.level-card.unlocked').forEach((card) => {
      card.onclick = () => this.cb.onSelectLevel?.(Number(card.dataset.id));
    });
  }

  showInstructions() {
    this.showModal(`
      <div class="menu-card wide">
        <h2>Operator Manual</h2>
        <div class="instructions-body">
          <p><strong>1. Tachometers:</strong> Keep each shaft's RPM inside the <span class="safe-txt">Green Safe Zone</span>. Exceeding the <span class="danger-txt">Redline</span> drains stability and costs lives.</p>
          <p><strong>2. Mechanical Switches:</strong> Click or tap switches to Increase (+), Decrease (-), Stabilize (=), Redirect Power (⇄), or Emergency Brake (🛑 / Spacebar).</p>
          <p><strong>3. Coupled Flywheels:</strong> Adjusting one shaft affects connected flywheels.</p>
          <p><strong>4. EMP Interference:</strong> Periodic EMPs lock your most recently used switch temporarily. Use other controls until it recovers.</p>
          <p><strong>5. Warp Threads:</strong> Watch out for moving warp threads crossing the floor—collisions reduce stability and score.</p>
          <p><strong>Shortcuts:</strong> <code>Space</code> Emergency Brake | <code>P</code> / <code>Esc</code> Pause | <code>R</code> Restart</p>
        </div>
        <button class="btn primary" id="inst-back">Got It</button>
      </div>
    `);
    document.getElementById('inst-back').onclick = () => this.cb.onMainMenu?.();
  }

  showSettings(settings) {
    this.showModal(`
      <div class="menu-card">
        <h2>Settings</h2>
        <div class="settings-list">
          <label class="setting-item">
            <span>Sound Effects</span>
            <input type="checkbox" id="set-sound" ${settings.sound ? 'checked' : ''} />
          </label>
          <label class="setting-item">
            <span>Screen Shake</span>
            <input type="checkbox" id="set-shake" ${settings.shake !== false ? 'checked' : ''} />
          </label>
        </div>
        <div class="menu-actions">
          <button class="btn danger" id="set-reset">Reset Progress</button>
          <button class="btn" id="set-back">← Back</button>
        </div>
      </div>
    `);
    document.getElementById('set-sound').onchange = (e) => this.cb.onUpdateSetting?.('sound', e.target.checked);
    document.getElementById('set-shake').onchange = (e) => this.cb.onUpdateSetting?.('shake', e.target.checked);
    document.getElementById('set-reset').onclick = () => {
      if (confirm('Reset all saved progress, scores, and unlocked levels?')) {
        this.cb.onResetProgress?.();
      }
    };
    document.getElementById('set-back').onclick = () => this.cb.onMainMenu?.();
  }

  showPauseMenu() {
    this.showModal(`
      <div class="menu-card">
        <h2>Paused</h2>
        <div class="menu-actions">
          <button class="btn primary" id="pause-resume">▶ Resume</button>
          <button class="btn" id="pause-restart">↻ Restart Level</button>
          <button class="btn" id="pause-main">🏠 Main Menu</button>
        </div>
      </div>
    `);
    document.getElementById('pause-resume').onclick = () => this.cb.onPauseToggle?.();
    document.getElementById('pause-restart').onclick = () => this.cb.onRestart?.();
    document.getElementById('pause-main').onclick = () => this.cb.onMainMenu?.();
  }

  showLevelComplete({ levelId, levelName, score, stars, elapsed, hasNext }) {
    const starStr = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    this.showModal(`
      <div class="menu-card">
        <div class="industrial-badge">CYCLE COMPLETE</div>
        <h2>Level ${levelId}: ${levelName}</h2>
        <div class="big-stars">${starStr}</div>
        <p class="stat-line">Score: <strong>${Math.floor(score)}</strong></p>
        <p class="stat-line">Time: <strong>${elapsed.toFixed(1)}s</strong></p>
        <div class="menu-actions">
          ${hasNext ? '<button class="btn primary" id="win-next">Next Level ▶</button>' : ''}
          <button class="btn" id="win-replay">↻ Replay</button>
          <button class="btn" id="win-menu">🏠 Main Menu</button>
        </div>
      </div>
    `);
    if (hasNext) document.getElementById('win-next').onclick = () => this.cb.onNextLevel?.();
    document.getElementById('win-replay').onclick = () => this.cb.onRestart?.();
    document.getElementById('win-menu').onclick = () => this.cb.onMainMenu?.();
  }

  showGameOver({ reason, score }) {
    this.showModal(`
      <div class="menu-card">
        <div class="industrial-badge danger">MACHINE FAILURE</div>
        <h2>Game Over</h2>
        <p class="stat-line">${reason || 'Machine stability dropped to zero.'}</p>
        <p class="stat-line">Final Score: <strong>${Math.floor(score)}</strong></p>
        <div class="menu-actions">
          <button class="btn primary" id="go-retry">↻ Retry Level</button>
          <button class="btn" id="go-menu">🏠 Main Menu</button>
        </div>
      </div>
    `);
    document.getElementById('go-retry').onclick = () => this.cb.onRestart?.();
    document.getElementById('go-menu').onclick = () => this.cb.onMainMenu?.();
  }

  showAllLevelsComplete({ totalScore, totalTime }) {
    this.showModal(`
      <div class="menu-card wide">
        <div class="industrial-badge">FACTORY STABILIZED</div>
        <h1>CONGRATULATIONS!</h1>
        <h3>YOU ARE THE MASTER OF THE LOOM!</h3>
        <div class="big-stars">★★★</div>
        <p class="stat-line">Total Score: <strong>${Math.floor(totalScore)}</strong></p>
        <p class="stat-line">Total Play Time: <strong>${totalTime.toFixed(1)}s</strong></p>
        <div class="menu-actions">
          <button class="btn primary" id="all-restart">↻ Play Again</button>
          <button class="btn" id="all-menu">🏠 Main Menu</button>
        </div>
      </div>
    `);
    document.getElementById('all-restart').onclick = () => this.cb.onSelectLevel?.(1);
    document.getElementById('all-menu').onclick = () => this.cb.onMainMenu?.();
  }
}
