export class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.width = 0;
    this.height = 0;
    this.resize();
  }

  resize() {
    const parent = this.canvas.parentElement;
    if (!parent) return;
    this.width = parent.clientWidth;
    this.height = parent.clientHeight;
    this.canvas.width = this.width;
    this.canvas.height = this.height;
  }

  render(game) {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    const t = game.bgTime || 0;

    // Industrial dark background
    ctx.fillStyle = '#101820';
    ctx.fillRect(0, 0, w, h);

    this.drawFactoryBackground(ctx, w, h, t);

    if (game.currentLevel && game.state !== 'MAIN_MENU' && game.state !== 'LEVEL_SELECT') {
      this.drawMachinery(ctx, game, w, h);
      this.drawEMPOverlay(ctx, game.emp, w);
    }
  }

  drawEMPOverlay(ctx, emp, w) {
    if (!emp || (!emp.warning && !emp.active)) return;
    ctx.save();
    ctx.fillStyle = emp.active ? 'rgba(239, 68, 68, 0.85)' : 'rgba(242, 201, 76, 0.9)';
    ctx.font = 'bold 14px sans-serif';
    ctx.textAlign = 'center';
    const msg = emp.active
      ? `⚡ EMP ACTIVE — SWITCH LOCKED (${Math.ceil(emp.activeTimer)}s)`
      : `⚠ EMP SURGE INCOMING (${emp.timer.toFixed(1)}s)`;
    ctx.fillText(msg, w / 2, 34);
    ctx.restore();
  }

  drawMachinery(ctx, game, w, h) {
    const tachs = game.tachometers;
    const count = tachs.length;
    if (count === 0) return;

    const cols = count <= 3 ? count : Math.ceil(count / 2);
    const rows = count <= 3 ? 1 : 2;
    const cellW = w / cols;
    const areaH = h - 110;
    const cellH = areaH / rows;
    const radius = Math.min(72, Math.min(cellW, cellH) * 0.34);

    // Draw tachometers and flywheels
    for (let i = 0; i < count; i++) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const cx = cellW * (col + 0.5);
      const cy = 40 + cellH * (row + 0.45);

      const fw = game.flywheels[i];
      if (fw) {
        this.drawFlywheel(ctx, fw, cx + radius * 0.85, cy - radius * 0.55);
      }
      this.drawTachometer(ctx, tachs[i], cx, cy, radius);
    }

    // Draw warp-thread obstacles
    game.obstacles?.draw(ctx, w, h);

    // Draw switches along the bottom control panel
    const switches = game.switches;
    const swCount = switches.length;
    if (swCount > 0) {
      const swW = Math.min(92, (w - 40) / swCount - 8);
      const swH = 44;
      const totalW = swCount * (swW + 8) - 8;
      const startX = (w - totalW) / 2;
      const swY = h - 68;

      for (let i = 0; i < swCount; i++) {
        const sw = switches[i];
        sw.setBounds(startX + i * (swW + 8), swY, swW, swH);
        this.drawSwitch(ctx, sw);
      }
    }
  }

  drawFactoryBackground(ctx, w, h, t) {
    // Subtle blueprint / factory grid
    ctx.strokeStyle = 'rgba(137, 152, 165, 0.06)';
    ctx.lineWidth = 1;
    const step = 48;
    for (let x = 0; x < w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Wooden factory beams at top & bottom
    ctx.fillStyle = '#2a1d15';
    ctx.fillRect(0, 0, w, 14);
    ctx.fillRect(0, h - 14, w, 14);

    // Copper overhead pipe
    ctx.fillStyle = '#8b532b';
    ctx.fillRect(0, 22, w, 6);
    ctx.fillStyle = '#C47A43';
    ctx.fillRect(0, 23, w, 2);

    // Ambient rotating background gears
    this.drawGear(ctx, w * 0.12, h * 0.22, 54, 12, t * 0.35, 'rgba(137, 152, 165, 0.12)');
    this.drawGear(ctx, w * 0.12 + 78, h * 0.22 + 34, 34, 8, -t * 0.55, 'rgba(196, 122, 67, 0.12)');
    this.drawGear(ctx, w * 0.88, h * 0.75, 64, 14, -t * 0.28, 'rgba(137, 152, 165, 0.10)');
    this.drawGear(ctx, w * 0.88 - 88, h * 0.75 - 32, 38, 9, t * 0.48, 'rgba(196, 122, 67, 0.10)');

    // Ambient vertical warp threads in background
    ctx.strokeStyle = 'rgba(54, 169, 225, 0.06)';
    ctx.lineWidth = 1;
    for (let i = 1; i <= 8; i++) {
      const x = (w / 9) * i + Math.sin(t * 0.8 + i) * 4;
      ctx.beginPath();
      ctx.moveTo(x, 28);
      ctx.lineTo(x, h - 14);
      ctx.stroke();
    }
  }

  drawTachometer(ctx, tach, cx, cy, radius) {
    const startAngle = Math.PI * 0.75;
    const endAngle = Math.PI * 2.25;
    const totalAngle = endAngle - startAngle;
    const rpmToAngle = (r) => startAngle + (Math.min(tach.maxRpm, Math.max(0, r)) / tach.maxRpm) * totalAngle;

    // Outer copper/steel bezel
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fillStyle = '#1C2935';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = tach.isRedline() ? '#EF4444' : '#C47A43';
    ctx.stroke();

    const arcR = radius * 0.82;
    ctx.lineWidth = Math.max(6, radius * 0.12);

    // Under-speed arc (steel)
    ctx.beginPath();
    ctx.arc(cx, cy, arcR, rpmToAngle(0), rpmToAngle(tach.minSafe));
    ctx.strokeStyle = '#475569';
    ctx.stroke();

    // Safe zone arc (green)
    ctx.beginPath();
    ctx.arc(cx, cy, arcR, rpmToAngle(tach.minSafe), rpmToAngle(tach.maxSafe));
    ctx.strokeStyle = '#35C979';
    ctx.stroke();

    // Warning zone arc (yellow)
    ctx.beginPath();
    ctx.arc(cx, cy, arcR, rpmToAngle(tach.maxSafe), rpmToAngle(tach.redline));
    ctx.strokeStyle = '#F2C94C';
    ctx.stroke();

    // Redline zone arc (red)
    ctx.beginPath();
    ctx.arc(cx, cy, arcR, rpmToAngle(tach.redline), rpmToAngle(tach.maxRpm));
    ctx.strokeStyle = '#EF4444';
    ctx.stroke();

    // Needle
    const needleAngle = rpmToAngle(tach.displayRpm);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(
      cx + Math.cos(needleAngle) * (radius * 0.72),
      cy + Math.sin(needleAngle) * (radius * 0.72)
    );
    ctx.strokeStyle = '#F0F4F8';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Center cap
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.12, 0, Math.PI * 2);
    ctx.fillStyle = '#C47A43';
    ctx.fill();

    // Digital RPM & label
    ctx.fillStyle = '#F0F4F8';
    ctx.font = `bold ${Math.max(11, Math.round(radius * 0.24))}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText(`${Math.round(tach.rpm)}`, cx, cy + radius * 0.48);

    ctx.fillStyle = '#8998A5';
    ctx.font = `${Math.max(10, Math.round(radius * 0.18))}px sans-serif`;
    ctx.fillText(tach.label, cx, cy + radius * 0.74);
    ctx.restore();
  }

  drawGear(ctx, cx, cy, radius, teeth, angle, color) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.fillStyle = color;
    ctx.beginPath();
    const inner = radius * 0.78;
    const outer = radius;
    for (let i = 0; i < teeth * 2; i++) {
      const r = i % 2 === 0 ? outer : inner;
      const a = (i * Math.PI) / teeth;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();

    // Inner hub
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.3, 0, Math.PI * 2);
    ctx.fillStyle = '#101820';
    ctx.fill();
    ctx.restore();
  }

  drawSwitch(ctx, sw) {
    ctx.save();
    const { x, y, width: w, height: h, active, locked, label, type, lockTimer } = sw;

    let bg = '#1C2935';
    let border = '#8998A5';
    if (locked) {
      bg = '#3b1518';
      border = '#EF4444';
    } else if (active) {
      bg = '#2c483a';
      border = '#35C979';
    } else if (type === 'brake') {
      bg = '#421a1d';
      border = '#EF4444';
    }

    ctx.fillStyle = bg;
    ctx.strokeStyle = border;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = locked ? '#FCA5A5' : '#F0F4F8';
    ctx.font = 'bold 13px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const text = locked ? `LOCK ${Math.ceil(lockTimer)}s` : label;
    ctx.fillText(text, x + w / 2, y + h / 2);
    ctx.restore();
  }

  drawFlywheel(ctx, fw, cx, cy) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(fw.angle);

    // Outer rim
    ctx.beginPath();
    ctx.arc(0, 0, fw.size, 0, Math.PI * 2);
    ctx.strokeStyle = fw.overloaded ? '#EF4444' : '#8998A5';
    ctx.lineWidth = 6;
    ctx.stroke();

    // Spokes
    ctx.strokeStyle = fw.overloaded ? '#FCA5A5' : '#C47A43';
    ctx.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * fw.size, Math.sin(a) * fw.size);
      ctx.stroke();
    }

    // Center hub
    ctx.beginPath();
    ctx.arc(0, 0, fw.size * 0.22, 0, Math.PI * 2);
    ctx.fillStyle = '#C47A43';
    ctx.fill();
    ctx.restore();
  }
}
