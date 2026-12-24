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
}
