// Mechanical Switch model
export const SwitchType = {
  INCREASE: 'increase',
  DECREASE: 'decrease',
  STABILIZE: 'stabilize',
  REDIRECT: 'redirect',
  BRAKE: 'brake'
};

export class MechanicalSwitch {
  constructor({ id, label, type, targetIndex = 0, power = 80 }) {
    this.id = id;
    this.label = label;
    this.type = type;
    this.targetIndex = targetIndex;
    this.power = power;
    this.active = false;
    this.animTimer = 0;
    this.locked = false;
    this.lockTimer = 0;
    this.x = 0;
    this.y = 0;
    this.width = 72;
    this.height = 48;
  }

  setBounds(x, y, w, h) {
    this.x = x;
    this.y = y;
    this.width = w;
    this.height = h;
  }

  hitTest(px, py) {
    return (
      px >= this.x &&
      px <= this.x + this.width &&
      py >= this.y &&
      py <= this.y + this.height
    );
  }

  activate() {
    if (this.locked) return false;
    this.active = true;
    this.animTimer = 0.25;
    return true;
  }

  lock(duration) {
    this.locked = true;
    this.lockTimer = duration;
    this.active = false;
  }

  unlock() {
    this.locked = false;
    this.lockTimer = 0;
  }

  update(dt) {
    if (this.animTimer > 0) {
      this.animTimer = Math.max(0, this.animTimer - dt);
      if (this.animTimer === 0) this.active = false;
    }
    if (this.locked) {
      this.lockTimer -= dt;
      if (this.lockTimer <= 0) {
        this.unlock();
      }
    }
  }
}
