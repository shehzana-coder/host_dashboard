import { useEffect, useMemo, useRef } from 'react';

const makeRgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const lerpColor = (c1, c2, p) => [
  c1[0] + (c2[0] - c1[0]) * p,
  c1[1] + (c2[1] - c1[1]) * p,
  c1[2] + (c2[2] - c1[2]) * p,
];

const roundRectPath = (ctx, x, y, w, h, r) => {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
};

export default function BannerBackgroundCanvas({ className }) {
  const hostRef = useRef(null);
  const canvasRef = useRef(null);

  const palette = useMemo(() => {
    const CYAN = [220, 220, 220];
    const PINK = [150, 150, 150];
    const BLUE = [90, 90, 90];
    const WHITE = [206, 206, 206];
    return { CYAN, PINK, BLUE, WHITE };
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let W = 0;
    let H = 0;
    let cx = 0;
    let cy = 0;
    let t = 0;
    let raf = 0;

    const stars = Array.from({ length: 120 }, () => ({
      x: 0,
      y: 0,
      r: Math.random() * 1.2 + 0.2,
      phase: Math.random() * Math.PI * 2,
      color: Math.random() > 0.5 ? palette.CYAN : palette.PINK,
    }));

    const resetStars = () => {
      stars.forEach((s) => {
        s.x = Math.random() * W;
        s.y = Math.random() * H;
      });
    };

    const resize = () => {
      const rect = host.getBoundingClientRect();
      const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
      W = Math.max(1, Math.floor(rect.width));
      H = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = W / 2;
      cy = H / 2;
      resetStars();
    };

    const drawBackground = () => {
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, W, H);

      let g = ctx.createRadialGradient(cx - 200, cy, 0, cx - 200, cy, 320);
      g.addColorStop(0, 'rgba(200,200,200,0.10)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      g = ctx.createRadialGradient(cx + 200, cy, 0, cx + 200, cy, 320);
      g.addColorStop(0, 'rgba(150,150,150,0.10)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 180);
      g.addColorStop(0, 'rgba(206,206,206,0.08)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    };

    const drawWave = (color, amplitude, freq, phase, speed, alpha, lw, yOffset = 0) => {
      ctx.beginPath();
      for (let x = 0; x <= W; x++) {
        const nx = x / W;
        const env = Math.pow(Math.sin(Math.PI * nx), 0.55);
        const wave =
          Math.sin(freq * nx * Math.PI * 2 + phase + t * speed) * env * amplitude +
          Math.sin(freq * 1.618 * nx * Math.PI * 2 - phase * 0.7 + t * speed * 1.4) * env * amplitude * 0.35 +
          Math.sin(freq * 0.5 * nx * Math.PI * 2 + t * speed * 0.6) * env * amplitude * 0.15;
        const y = cy + yOffset + wave;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      ctx.strokeStyle = makeRgba(color, alpha * 0.3);
      ctx.lineWidth = lw * 4;
      ctx.shadowColor = makeRgba(color, 0.8);
      ctx.shadowBlur = 18;
      ctx.stroke();

      ctx.strokeStyle = makeRgba(color, alpha);
      ctx.lineWidth = lw;
      ctx.shadowBlur = 8;
      ctx.stroke();
      ctx.shadowBlur = 0;
    };

    const drawOrbitParticles = (count, r, color, speed, size = 1.5) => {
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + t * speed;
        const wobble = Math.sin(t * 2 + i * 1.3) * 10;
        const px = cx + Math.cos(angle) * (r + wobble);
        const py = cy + Math.sin(angle) * (r + wobble) * 0.55;
        const pulse = 0.5 + 0.5 * Math.sin(t * 3 + i);
        ctx.beginPath();
        ctx.arc(px, py, size * pulse, 0, Math.PI * 2);
        ctx.fillStyle = makeRgba(color, 0.7 * pulse);
        ctx.shadowColor = makeRgba(color, 1);
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    };

    const drawStars = () => {
      stars.forEach((s) => {
        const alpha = 0.15 + 0.25 * Math.sin(t * 1.5 + s.phase);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = makeRgba(s.color, alpha);
        ctx.fill();
      });
    };

    const drawNeuralWeb = (count, radius, color, alpha) => {
      const pts = [];
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + t * 0.1;
        const rr = radius + Math.sin(t * 1.8 + i * 0.6) * 14;
        pts.push({ x: cx + Math.cos(angle) * rr, y: cy + Math.sin(angle) * rr * 0.6 });
      }
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 90) {
            ctx.beginPath();
            ctx.strokeStyle = makeRgba(color, alpha * (1 - d / 90));
            ctx.lineWidth = 0.6;
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
      }
      pts.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = makeRgba(color, alpha + 0.2);
        ctx.shadowColor = makeRgba(color, 0.9);
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.shadowBlur = 0;
      });
    };

    const drawBurst = () => {
      const rays = 72;
      for (let i = 0; i < rays; i++) {
        const angle = (i / rays) * Math.PI * 2;
        const len = 60 + Math.sin(t * 2.5 + i * 0.4) * 22;
        const color = i % 2 === 0 ? palette.CYAN : palette.PINK;
        const alpha = 0.04 + 0.03 * Math.sin(t * 3 + i * 0.7);
        const x1 = cx + Math.cos(angle) * 52;
        const y1 = cy + Math.sin(angle) * 52;
        const x2 = cx + Math.cos(angle) * (52 + len);
        const y2 = cy + Math.sin(angle) * (52 + len);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = makeRgba(color, alpha);
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    };

    const drawMic = () => {
      const R = 46;

      for (let i = 4; i >= 1; i--) {
        const ringR = R + 16 + i * 12 + Math.sin(t * 2 + i) * 4;
        const c = lerpColor(palette.CYAN, palette.PINK, i / 4);
        ctx.beginPath();
        ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
        ctx.strokeStyle = makeRgba(c, 0.15 - i * 0.02);
        ctx.lineWidth = 1.5;
        ctx.shadowColor = makeRgba(c, 0.6);
        ctx.shadowBlur = 10;
        ctx.stroke();
        ctx.shadowBlur = 0;
      }

      const cg = ctx.createRadialGradient(cx - 10, cy - 10, 0, cx, cy, R);
      cg.addColorStop(0, '#222');
      cg.addColorStop(1, '#050505');
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = cg;
      ctx.shadowColor = makeRgba(palette.BLUE, 0.8);
      ctx.shadowBlur = 30;
      ctx.fill();
      ctx.shadowBlur = 0;

      const border = ctx.createLinearGradient(cx - R, cy, cx + R, cy);
      border.addColorStop(0, makeRgba(palette.CYAN, 0.9));
      border.addColorStop(0.5, makeRgba(palette.BLUE, 0.7));
      border.addColorStop(1, makeRgba(palette.PINK, 0.9));
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.strokeStyle = border;
      ctx.lineWidth = 2;
      ctx.shadowColor = makeRgba(palette.CYAN, 1);
      ctx.shadowBlur = 20;
      ctx.stroke();
      ctx.shadowBlur = 0;

      const mw = 14;
      const mh = 22;
      const mx = cx - mw / 2;
      const my = cy - mh / 2 - 3;
      const micGrad = ctx.createLinearGradient(mx, my, mx + mw, my + mh);
      micGrad.addColorStop(0, makeRgba(palette.CYAN, 1));
      micGrad.addColorStop(1, makeRgba(palette.BLUE, 1));

      roundRectPath(ctx, mx, my, mw, mh, mw / 2);
      ctx.fillStyle = micGrad;
      ctx.shadowColor = makeRgba(palette.CYAN, 1);
      ctx.shadowBlur = 14;
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.beginPath();
      ctx.arc(cx, my + mh + 1, mw * 0.95, 0, Math.PI);
      ctx.strokeStyle = makeRgba(palette.CYAN, 0.9);
      ctx.lineWidth = 2.2;
      ctx.shadowColor = makeRgba(palette.CYAN, 0.8);
      ctx.shadowBlur = 8;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx, my + mh + 1 + mw * 0.95);
      ctx.lineTo(cx, my + mh + 1 + mw * 0.95 + 5);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx - 9, my + mh + 1 + mw * 0.95 + 5);
      ctx.lineTo(cx + 9, my + mh + 1 + mw * 0.95 + 5);
      ctx.stroke();
      ctx.shadowBlur = 0;
    };

    const drawEdgeBars = () => {
      const barCount = 5;
      const positions = [0.15, 0.28, 0.72, 0.85];
      positions.forEach((nx, idx) => {
        const x = nx * W;
        const color = idx < 2 ? palette.CYAN : palette.PINK;
        for (let b = 0; b < barCount; b++) {
          const barH = 6 + Math.abs(Math.sin(t * 2.5 + b * 0.8 + idx * 1.2)) * 22;
          const by = cy - barH / 2;
          const bx = x + (b - 2) * 5;
          ctx.fillStyle = makeRgba(color, 0.35);
          ctx.shadowColor = makeRgba(color, 0.8);
          ctx.shadowBlur = 6;
          ctx.fillRect(bx - 1.5, by, 3, barH);
          ctx.shadowBlur = 0;
        }
      });
    };

    const frame = () => {
      drawBackground();
      drawStars();
      drawBurst();

      drawNeuralWeb(32, 160, palette.CYAN, 0.18);
      drawNeuralWeb(22, 130, palette.PINK, 0.14);

      drawOrbitParticles(55, 100, palette.CYAN, 0.25, 1.2);
      drawOrbitParticles(35, 78, palette.PINK, -0.18, 1.0);
      drawOrbitParticles(20, 60, palette.WHITE, 0.35, 0.7);

      drawWave(palette.CYAN, 62, 2, 0, 1.0, 0.70, 1.8);
      drawWave(palette.CYAN, 38, 3, 1.4, 1.3, 0.40, 1.1);
      drawWave(palette.PINK, 58, 2, Math.PI, 1.0, 0.70, 1.8);
      drawWave(palette.PINK, 35, 3, -1.4, 1.3, 0.40, 1.1);
      drawWave(palette.BLUE, 22, 4, 0.7, 1.6, 0.30, 0.9);
      drawWave(palette.WHITE, 12, 5, 2.0, 2.0, 0.18, 0.7);
      drawWave(palette.CYAN, 18, 1.5, 3.2, 0.7, 0.22, 1.3, -2);
      drawWave(palette.PINK, 16, 1.5, 0.5, 0.8, 0.22, 1.3, 2);

      drawEdgeBars();
      drawMic();

      t += 0.016;
      raf = window.requestAnimationFrame(frame);
    };

    const ro = new ResizeObserver(() => resize());
    ro.observe(host);
    resize();
    raf = window.requestAnimationFrame(frame);

    return () => {
      ro.disconnect();
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [palette]);

  return (
    <div ref={hostRef} className={className} aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}



