// EMP Interference System
export class EMPManager {
  constructor(interval = 0, duration = 0) {
    this.interval = interval;
    this.duration = duration;
    this.timer = interval;
    this.active = false;
    this.activeTimer = 0;
    this.warning = false;
    this.lockedSwitch = null;
  }

  isEnabled() {
    return this.interval > 0 && this.duration > 0;
  }

  update(dt, lastUsedSwitch, switches, onSurvived) {
    if (!this.isEnabled()) return;

    if (this.active) {
      this.activeTimer -= dt;
      if (this.activeTimer <= 0) {
        this.active = false;
        this.warning = false;
        if (this.lockedSwitch) {
          this.lockedSwitch.unlock();
          this.lockedSwitch = null;
        }
        this.timer = this.interval;
        onSurvived?.();
      }
      return;
    }

    this.timer -= dt;
    this.warning = this.timer <= 2.5 && this.timer > 0;

    if (this.timer <= 0) {
      this.active = true;
      this.activeTimer = this.duration;
      this.warning = false;
      const target = lastUsedSwitch || switches[0];
      if (target) {
        target.lock(this.duration);
        this.lockedSwitch = target;
      }
    }
  }
}
