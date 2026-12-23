// Dual-theme monochrome starfield & occasional comets:
// - Dark (Observatorio): luminous bone/white stars & comets on #000000
// - Light (Monografía): delicate faint graphite celestial dots & trajectories on ivory paper

interface Star {
  x: number;
  y: number;
  r: number;
  depth: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  isCross: boolean;
}

interface Comet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
  brightness: number;
}

function initStarfield(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const isReadingPage = Boolean(document.querySelector('[data-post-reading]'));

  let width = 0;
  let height = 0;
  let dpr = 1;
  let stars: Star[] = [];
  let comets: Comet[] = [];
  let rafId = 0;
  let lastTime = 0;
  let elapsed = 0;
  let nextCometIn = 1.8;
  let scrollY = window.scrollY || 0;

  const isDarkTheme = () => document.documentElement.dataset.theme === 'dark';

  const populateStars = () => {
    const area = width * height;
    const count = Math.max(55, Math.min(135, Math.round(area / 12500)));
    stars = [];

    for (let i = 0; i < count; i++) {
      const roll = Math.random();
      const depth = roll < 0.62 ? 0 : roll < 0.91 ? 1 : 2;
      const r = depth === 0 ? 0.55 + Math.random() * 0.35 : depth === 1 ? 0.9 + Math.random() * 0.45 : 1.3 + Math.random() * 0.45;
      const baseAlpha =
        depth === 0
          ? 0.14 + Math.random() * 0.2
          : depth === 1
            ? 0.28 + Math.random() * 0.28
            : 0.48 + Math.random() * 0.32;

      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r,
        depth,
        baseAlpha: isReadingPage ? baseAlpha * 0.65 : baseAlpha,
        twinkleSpeed: 0.45 + Math.random() * 1.15,
        twinklePhase: Math.random() * Math.PI * 2,
        isCross: depth === 2 && Math.random() < 0.55,
      });
    }
  };

  const spawnComet = () => {
    if (isReadingPage || comets.length >= 2) return;

    const fromRight = Math.random() < 0.65;
    const startX = fromRight ? width * (0.45 + Math.random() * 0.6) : width * (-0.05 + Math.random() * 0.45);
    const startY = height * (-0.04 + Math.random() * 0.42);
    const angle = fromRight
      ? Math.PI - (0.36 + Math.random() * 0.28)
      : 0.36 + Math.random() * 0.28;
    const speed = 260 + Math.random() * 210;

    comets.push({
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      length: 85 + Math.random() * 95,
      life: 0,
      maxLife: 1.05 + Math.random() * 0.75,
      brightness: 0.58 + Math.random() * 0.32,
    });
  };

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.max(1, Math.round(width * dpr));
    canvas.height = Math.max(1, Math.round(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    populateStars();
    draw(0);
  };

  const drawCrossStar = (x: number, y: number, r: number, alpha: number, dark: boolean) => {
    const rgbSoft = dark ? '234, 234, 230' : '20, 20, 22';
    const rgbCore = dark ? '255, 255, 255' : '9, 9, 11';
    const arm = r * 2.9;

    ctx.strokeStyle = `rgba(${rgbSoft}, ${alpha * 0.72})`;
    ctx.lineWidth = 0.75;
    ctx.beginPath();
    ctx.moveTo(x - arm, y);
    ctx.lineTo(x + arm, y);
    ctx.moveTo(x, y - arm);
    ctx.lineTo(x, y + arm);
    ctx.stroke();

    ctx.fillStyle = `rgba(${rgbCore}, ${Math.min(1, alpha * 1.15)})`;
    ctx.beginPath();
    ctx.arc(x, y, r * 0.72, 0, Math.PI * 2);
    ctx.fill();
  };

  const draw = (dt: number) => {
    elapsed += dt;
    ctx.clearRect(0, 0, width, height);

    const dark = isDarkTheme();
    const themeAlphaScale = dark ? 1 : 0.26;
    const rgbSoft = dark ? '234, 234, 230' : '20, 20, 22';
    const rgbCore = dark ? '255, 255, 255' : '9, 9, 11';

    // 1. Stars / celestial ink dots
    const parallaxSpeeds = [0.035, 0.075, 0.125];
    for (const star of stars) {
      const shiftY = scrollY * parallaxSpeeds[star.depth];
      let y = (star.y - shiftY) % height;
      if (y < 0) y += height;

      const twinkle = prefersReduced.matches
        ? 1
        : 0.68 + 0.32 * Math.sin(elapsed * star.twinkleSpeed + star.twinklePhase);
      const alpha = star.baseAlpha * twinkle * themeAlphaScale;

      if (star.isCross) {
        drawCrossStar(star.x, y, star.r, alpha, dark);
      } else {
        ctx.fillStyle = `rgba(${rgbSoft}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(star.x, y, star.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (prefersReduced.matches) return;

    // 2. Occasional shooting comets / subtle trajectories
    nextCometIn -= dt;
    if (nextCometIn <= 0) {
      spawnComet();
      nextCometIn = 4.2 + Math.random() * 5.2;
    }

    for (let i = comets.length - 1; i >= 0; i--) {
      const c = comets[i];
      c.life += dt;
      c.x += c.vx * dt;
      c.y += c.vy * dt;

      const progress = c.life / c.maxLife;
      if (progress >= 1 || c.x < -200 || c.x > width + 200 || c.y > height + 200) {
        comets.splice(i, 1);
        continue;
      }

      const envelope = Math.sin(progress * Math.PI);
      const alpha = envelope * c.brightness * (dark ? 1 : 0.24);
      const speed = Math.hypot(c.vx, c.vy);
      const nx = c.vx / speed;
      const ny = c.vy / speed;
      const tailLen = c.length * (0.45 + 0.55 * envelope);
      const tailX = c.x - nx * tailLen;
      const tailY = c.y - ny * tailLen;

      const grad = ctx.createLinearGradient(c.x, c.y, tailX, tailY);
      grad.addColorStop(0, `rgba(${rgbCore}, ${alpha})`);
      grad.addColorStop(0.28, `rgba(${rgbSoft}, ${alpha * 0.48})`);
      grad.addColorStop(1, `rgba(${rgbSoft}, 0)`);

      ctx.strokeStyle = grad;
      ctx.lineWidth = dark ? 1.25 : 1;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(c.x, c.y);
      ctx.lineTo(tailX, tailY);
      ctx.stroke();

      if (dark) {
        const glow = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, 6);
        glow.addColorStop(0, `rgba(255, 255, 255, ${alpha * 0.9})`);
        glow.addColorStop(0.45, `rgba(234, 234, 230, ${alpha * 0.25})`);
        glow.addColorStop(1, 'rgba(234, 234, 230, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(c.x, c.y, 6, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = `rgba(${rgbCore}, ${Math.min(1, alpha * 1.15)})`;
      ctx.beginPath();
      ctx.arc(c.x, c.y, 1.15, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const loop = (now: number) => {
    rafId = 0;
    if (document.hidden || prefersReduced.matches) return;
    const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
    lastTime = now;
    draw(dt);
    rafId = requestAnimationFrame(loop);
  };

  const start = () => {
    if (prefersReduced.matches) {
      draw(0);
      return;
    }
    if (!rafId && !document.hidden) {
      lastTime = 0;
      rafId = requestAnimationFrame(loop);
    }
  };

  const stop = () => {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  window.addEventListener(
    'scroll',
    () => {
      scrollY = window.scrollY || 0;
      if (prefersReduced.matches) draw(0);
    },
    { passive: true },
  );

  window.addEventListener('mq-theme-change', () => draw(0));

  let resizeTimer = 0;
  window.addEventListener(
    'resize',
    () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 120);
    },
    { passive: true },
  );

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else start();
  });

  prefersReduced.addEventListener('change', () => {
    if (prefersReduced.matches) {
      stop();
      comets = [];
      draw(0);
    } else {
      start();
    }
  });

  resize();
  start();
}

const canvas = document.querySelector<HTMLCanvasElement>('[data-starfield]');
if (canvas) initStarfield(canvas);
