// Flywheel and shaft coupling simulation
export class Flywheel {
  constructor({ id, size = 36, coupledTo = [], overloadThreshold = 820 }) {
    this.id = id;
    this.size = size;
    this.angle = 0;
    this.coupledTo = coupledTo; // [{ targetIndex, ratio }]
    this.overloadThreshold = overloadThreshold;
    this.overloaded = false;
  }

  update(dt, tach) {
    const angularSpeed = (tach.rpm / 60) * Math.PI * 0.4;
    this.angle = (this.angle + angularSpeed * dt) % (Math.PI * 2);
    this.overloaded = tach.rpm >= this.overloadThreshold;
  }
}

export function applyShaftCoupling(flywheels, tachs, sourceIndex, deltaRpm) {
  const fw = flywheels[sourceIndex];
  if (!fw || !fw.coupledTo) return;
  for (const link of fw.coupledTo) {
    const targetTach = tachs[link.targetIndex];
    if (targetTach) {
      targetTach.adjustRpm(deltaRpm * link.ratio);
    }
  }
}
