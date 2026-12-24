// Tachometer model: tracks RPM, safe/warning/redline zones, and needle smoothing
export class Tachometer {
  constructor({
    id,
    label = 'Shaft',
    rpm = 0,
    minSafe = 400,
    maxSafe = 700,
    redline = 850,
    maxRpm = 1000
  }) {
    this.id = id;
    this.label = label;
    this.rpm = rpm;
    this.displayRpm = rpm;
    this.minSafe = minSafe;
    this.maxSafe = maxSafe;
    this.redline = redline;
    this.maxRpm = maxRpm;
    this.overheatTimer = 0;
  }

  getZone() {
    if (this.rpm >= this.redline) return 'redline';
    if (this.rpm > this.maxSafe) return 'warning';
    if (this.rpm >= this.minSafe) return 'safe';
    return 'under';
  }

  isSafe() {
    return this.getZone() === 'safe';
  }

  isRedline() {
    return this.getZone() === 'redline';
  }

  setRpm(val) {
    this.rpm = Math.max(0, Math.min(this.maxRpm, val));
  }

  adjustRpm(delta) {
    this.setRpm(this.rpm + delta);
  }

  update(dt) {
    // Smooth needle interpolation
    const diff = this.rpm - this.displayRpm;
    this.displayRpm += diff * Math.min(1, dt * 10);

    if (this.isRedline()) {
      this.overheatTimer += dt;
    } else {
      this.overheatTimer = Math.max(0, this.overheatTimer - dt * 2);
    }
  }
}
