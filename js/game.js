import { Tachometer } from './tachometer.js';
import { Flywheel, applyShaftCoupling } from './flywheel.js';
import { MechanicalSwitch, SwitchType } from './switches.js';
import { EMPManager } from './emp.js';
import { ObstacleManager } from './obstacles.js';
import { calculateStars, getPerformanceRating, clampScore, ScoreValues } from './scoring.js';
import { SoundManager } from './audio.js';
import { loadSaveData, recordLevelCompletion } from './storage.js';
import { getLevelConfig, LEVELS } from './levels.js';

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
    this.audio = new SoundManager(loadSaveData().muted);
    this.state = GameState.MAIN_MENU;
    this.lastTime = 0;
    this.rafId = null;
    this.bgTime = 0;

    this.currentLevel = null;
    this.tachometers = [];
    this.flywheels = [];
    this.switches = [];
    this.lastUsedSwitch = null;

    this.elapsed = 0;
    this.stability = 100;
    this.score = 0;
    this.lives = 3;
    this.cycleProgress = 0;
    this.cyclesCompleted = 0;
  }

  setState(newState) {
    this.state = newState;
  }

  loadLevel(levelId) {
    const cfg = getLevelConfig(levelId);
    this.currentLevel = cfg;
    this.tachometers = cfg.tachometers.map((t) => new Tachometer(t));
    this.flywheels = cfg.flywheels.map((f) => new Flywheel(f));
    this.switches = cfg.switches.map((s) => new MechanicalSwitch(s));
    this.emp = new EMPManager(cfg.empInterval || 0, cfg.empDuration || 0);
    this.obstacles = new ObstacleManager(cfg.threads || []);
    this.lastUsedSwitch = null;

    this.elapsed = 0;
    this.stability = 100;
    this.score = 0;
    this.lives = 3;
    this.cycleProgress = 0;
    this.cyclesCompleted = 0;

    this.setState(GameState.PLAYING);
    this.ui.clearOverlay();
    this.ui.setHUDVisible(true);
    this.syncHUD();
  }

  syncHUD() {
    if (!this.currentLevel) return;
    this.ui.updateHUD({
      levelId: this.currentLevel.id,
      levelName: this.currentLevel.name,
      stability: this.stability,
      cycleProgress: this.cycleProgress,
      score: this.score,
      lives: this.lives,
      elapsed: this.elapsed
    });
  }

  handlePointerDown(x, y) {
    if (this.state !== GameState.PLAYING) return;
    for (const sw of this.switches) {
      if (sw.hitTest(x, y)) {
        this.activateSwitch(sw);
        break;
      }
    }
  }

  activateSwitch(sw) {
    if (!sw.activate()) return false;
    this.audio.playSwitch();
    this.lastUsedSwitch = sw;
    const tach = this.tachometers[sw.targetIndex];
    if (!tach) return false;

    let delta = 0;
    if (sw.type === SwitchType.INCREASE) delta = sw.power;
    else if (sw.type === SwitchType.DECREASE) delta = -sw.power;
    else if (sw.type === SwitchType.STABILIZE) {
      const mid = (tach.minSafe + tach.maxSafe) / 2;
      delta = (mid - tach.rpm) * 0.6;
    } else if (sw.type === SwitchType.BRAKE) {
      delta = -sw.power;
    } else if (sw.type === SwitchType.REDIRECT) {
      // Redirect power from targetIndex to the lowest-RPM shaft
      delta = -sw.power * 0.6;
      let lowestIdx = 0;
      let lowestRpm = Infinity;
      for (let i = 0; i < this.tachometers.length; i++) {
        if (i !== sw.targetIndex && this.tachometers[i].rpm < lowestRpm) {
          lowestRpm = this.tachometers[i].rpm;
          lowestIdx = i;
        }
      }
      if (lowestIdx !== sw.targetIndex && this.tachometers[lowestIdx]) {
        this.tachometers[lowestIdx].adjustRpm(sw.power * 0.5);
      }
    }

    tach.adjustRpm(delta);
    applyShaftCoupling(this.flywheels, this.tachometers, sw.targetIndex, delta);
    return true;
  }

  triggerEmergencyBrake() {
    if (this.state !== GameState.PLAYING) return;
    for (let i = 0; i < this.tachometers.length; i++) {
      this.tachometers[i].adjustRpm(-180);
    }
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
    if (this.state !== GameState.PLAYING || !this.currentLevel) return;

    this.elapsed += dt;
    const lvl = this.currentLevel;

    // Update switches & EMP
    for (const sw of this.switches) sw.update(dt);
    this.emp?.update(dt, this.lastUsedSwitch, this.switches, () => {
      this.score += 75;
    });

    // Update warp-thread obstacles
    this.obstacles?.update(dt, this.elapsed, this.flywheels, (_thread, _fw) => {
      this.stability = Math.max(0, this.stability - 8);
      this.score = Math.max(0, this.score - 50);
    });

    // Update tachometers & flywheels
    let allSafe = true;
    let anyRedline = false;
    let anyOverload = false;
    for (let i = 0; i < this.tachometers.length; i++) {
      const tach = this.tachometers[i];
      // Natural mechanical drift
      const drift = Math.sin(this.elapsed * 0.9 + i * 1.7) * lvl.driftRate * dt;
      tach.adjustRpm(drift);
      tach.update(dt);
      const fw = this.flywheels[i];
      fw?.update(dt, tach);

      if (!tach.isSafe()) allSafe = false;
      if (tach.isRedline()) anyRedline = true;
      if (fw?.overloaded) anyOverload = true;
    }

    if (anyRedline) {
      this.stability -= 14 * dt;
    } else if (anyOverload) {
      this.stability -= 9 * dt;
    } else if (allSafe) {
      this.stability = Math.min(100, this.stability + 4 * dt);
      this.score += 10 * dt;
      this.cycleProgress += dt / lvl.cycleDuration;
    } else {
      this.stability -= 3.5 * dt;
    }

    if (this.stability <= 0) {
      this.stability = 0;
      this.audio.playGameOver();
      this.setState(GameState.GAME_OVER);
      this.ui.showGameOver({ reason: 'Machine stability reached 0%.', score: this.score });
      this.syncHUD();
      return;
    }

    if (this.cycleProgress >= 1) {
      this.cyclesCompleted += 1;
      this.score += 100;
      if (this.cyclesCompleted >= lvl.cyclesRequired) {
        if (lvl.minStability && this.stability < lvl.minStability) {
          this.setState(GameState.GAME_OVER);
          this.ui.showGameOver({
            reason: `Stability (${Math.round(this.stability)}%) below required ${lvl.minStability}%.`,
            score: this.score
          });
          this.syncHUD();
          return;
        }
        this.score = clampScore(this.score + ScoreValues.LEVEL_COMPLETE_BONUS);
        const stars = calculateStars(this.stability, this.score, lvl.id);
        const rating = getPerformanceRating(stars, this.stability);
        recordLevelCompletion(lvl.id, this.score, stars);
        this.audio.playLevelComplete();
        const hasNext = lvl.id < LEVELS.length;
        this.setState(hasNext ? GameState.LEVEL_COMPLETE : GameState.ALL_LEVELS_COMPLETE);
        this.ui.showLevelComplete({
          levelId: lvl.id,
          levelName: lvl.name,
          score: this.score,
          stars,
          rating,
          elapsed: this.elapsed,
          hasNext
        });
      } else {
        this.cycleProgress = 0;
      }
    }

    this.syncHUD();
  }
}
