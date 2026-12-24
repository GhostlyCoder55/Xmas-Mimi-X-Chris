
export function initSnow() {
  const canvas = document.getElementById("snow-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let flakes = [];
  let rafId = null;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(52, Math.max(22, Math.floor(width / 22)));
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.1 + Math.random() * 2.3,
      speedY: 0.35 + Math.random() * 0.75,
      drift: (Math.random() - 0.5) * 0.35,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.25 + Math.random() * 0.5,
    }));
  }

  function drawStatic() {
    ctx.clearRect(0, 0, width, height);
    for (const f of flakes) {
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 250, 240, ${f.alpha})`;
      ctx.fill();
    }
  }

  function tick() {
    if (document.hidden) {
      rafId = requestAnimationFrame(tick);
      return;
    }

    ctx.clearRect(0, 0, width, height);
    for (const f of flakes) {
      f.phase += 0.012;
      f.y += f.speedY;
      f.x += f.drift + Math.sin(f.phase) * 0.28;

      if (f.y > height + 8) {
        f.y = -8;
        f.x = Math.random() * width;
      }
      if (f.x > width + 8) f.x = -8;
      if (f.x < -8) f.x = width + 8;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 250, 240, ${f.alpha})`;
      ctx.fill();
    }

    rafId = requestAnimationFrame(tick);
  }

  resize();
  window.addEventListener("resize", resize, { passive: true });

  if (reducedMotion) {
    drawStatic();
  } else {
    rafId = requestAnimationFrame(tick);
  }

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener("resize", resize);
  };
}
