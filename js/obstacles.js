export class WarpThread {
  constructor(config) {
    this.x1 = config.x1 ?? 0;
    this.y1 = config.y1 ?? 0;
    this.x2 = config.x2 ?? 1;
    this.y2 = config.y2 ?? 0;
    this.speed = config.speed ?? 0.18;
    this.phase = config.phase ?? 0;
    this.amplitude = config.amplitude ?? 0.08;
    this.vertical = config.vertical ?? false;
    this.blocked = false;
    this.warning = false;
    this.tangledTimer = 0;
  }

  update(dt, time) {
    const offset = Math.sin(time * this.speed * 6 + this.phase) * this.amplitude;
    if (this.vertical) {
      this.cx1 = this.x1 + offset;
      this.cx2 = this.x2 - offset * 0.6;
      this.cy1 = this.y1;
      this.cy2 = this.y2;
    } else {
      this.cx1 = this.x1;
      this.cx2 = this.x2;
      this.cy1 = this.y1 + offset;
      this.cy2 = this.y2 - offset * 0.6;
    }
    if (this.tangledTimer > 0) {
      this.tangledTimer = Math.max(0, this.tangledTimer - dt);
      if (this.tangledTimer === 0) this.blocked = false;
    }
  }

  /**
   * Distance from normalized point (px, py) to the thread segment.
   */
  distanceToPoint(px, py) {
    const x1 = this.cx1 ?? this.x1;
    const y1 = this.cy1 ?? this.y1;
    const x2 = this.cx2 ?? this.x2;
    const y2 = this.cy2 ?? this.y2;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const lenSq = dx * dx + dy * dy;
    if (lenSq === 0) return Math.hypot(px - x1, py - y1);
    const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / lenSq));
    const projX = x1 + t * dx;
    const projY = y1 + t * dy;
    return Math.hypot(px - projX, py - projY);
  }
}

export class ObstacleManager {
  constructor(threadConfigs = []) {
    this.threads = threadConfigs.map((cfg) => new WarpThread(cfg));
    this.collisionCooldown = 0;
    this.lastCollisionTime = 0;
  }

  update(dt, time, flywheels, onCollision) {
    if (this.collisionCooldown > 0) {
      this.collisionCooldown = Math.max(0, this.collisionCooldown - dt);
    }

    for (const thread of this.threads) {
      thread.update(dt, time);
      thread.warning = false;

      for (const fw of flywheels) {
        const dist = thread.distanceToPoint(fw.x, fw.y);
        if (dist < 0.09) {
          thread.warning = true;
        }
        if (dist < 0.055 && this.collisionCooldown <= 0) {
          thread.blocked = true;
          thread.tangledTimer = 2.0;
          this.collisionCooldown = 3.0;
          onCollision?.(thread, fw);
        }
      }
    }
  }

  draw(ctx, w, h) {
    for (const thread of this.threads) {
      const x1 = (thread.cx1 ?? thread.x1) * w;
      const y1 = (thread.cy1 ?? thread.y1) * h;
      const x2 = (thread.cx2 ?? thread.x2) * w;
      const y2 = (thread.cy2 ?? thread.y2) * h;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.lineWidth = thread.blocked ? 4 : thread.warning ? 3 : 2;
      ctx.strokeStyle = thread.blocked
        ? '#EF4444'
        : thread.warning
        ? '#F2C94C'
        : 'rgba(196, 122, 67, 0.75)';
      if (thread.warning || thread.blocked) {
        ctx.setLineDash([8, 5]);
      }
      ctx.stroke();

      // Anchor pins
      ctx.fillStyle = '#8998A5';
      ctx.beginPath();
      ctx.arc(x1, y1, 4, 0, Math.PI * 2);
      ctx.arc(x2, y2, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
}
