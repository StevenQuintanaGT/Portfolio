// Editorial Black Hole entry choreography (Option A — Horizon Morph to Hero)
// Runs once per session on homepage load without hash. 100% CSP-compliant, respects reduced motion.

function initIntro() {
  const html = document.documentElement;
  if (html.dataset.intro !== 'active') return;

  const atlas = document.querySelector<HTMLElement>('.hero-visual .bh-atlas');
  if (!atlas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    delete html.dataset.intro;
    return;
  }

  // Ensure we measure from the top of the document
  if (window.scrollY > 4) window.scrollTo(0, 0);

  const rect = atlas.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) {
    delete html.dataset.intro;
    return;
  }

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const isMobile = vw < 840;

  // Target dramatic centered size that fits comfortably inside viewport
  const targetSize = isMobile ? Math.min(vw * 0.72, 270) : Math.min(vw * 0.42, vh * 0.56, 480);
  const startScale = Math.max(1.06, Math.min(1.55, targetSize / rect.width));

  const currentCx = rect.left + rect.width / 2;
  const currentCy = rect.top + rect.height / 2;
  const dx = vw / 2 - currentCx;
  const dy = vh / 2 - currentCy;

  // Build quiet centered caption + skip cue
  const isEs = html.lang === 'es';
  const overlay = document.createElement('div');
  overlay.className = 'intro-caption-layer';
  overlay.setAttribute('aria-hidden', 'true');

  const brandLabel = document.createElement('span');
  brandLabel.className = 'intro-caption-brand';
  brandLabel.textContent = '+  MSQUINTANA.COM  +';

  const skipBtn = document.createElement('button');
  skipBtn.type = 'button';
  skipBtn.className = 'intro-skip';
  skipBtn.textContent = isEs ? 'Saltar' : 'Skip';
  skipBtn.setAttribute('aria-label', isEs ? 'Saltar animación de entrada' : 'Skip intro animation');

  overlay.append(brandLabel, skipBtn);
  document.body.append(overlay);

  // Place real BlackHoleAtlas at viewport center (zero transition initially)
  atlas.classList.add('is-intro-morph', 'is-intro-born');
  atlas.style.transition = 'none';
  atlas.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${(startScale * 0.84).toFixed(3)})`;
  atlas.style.opacity = '0';

  // Force layout flush so the initial transform is committed before animating
  void atlas.getBoundingClientRect();

  let phase1Timer = 0;
  let landTimer = 0;
  let cleanupTimer = 0;
  let finished = false;

  const markSeen = () => {
    try {
      sessionStorage.setItem('mq-intro-seen', '1');
    } catch {
      // Ignore storage errors
    }
  };

  const cleanup = () => {
    if (finished) return;
    finished = true;
    window.clearTimeout(phase1Timer);
    window.clearTimeout(landTimer);
    window.clearTimeout(cleanupTimer);
    atlas.classList.remove('is-intro-morph', 'is-intro-born', 'is-intro-landing');
    atlas.style.removeProperty('transition');
    atlas.style.removeProperty('transform');
    atlas.style.removeProperty('opacity');
    overlay.remove();
    html.dataset.intro = 'done';
    markSeen();
  };

  const land = (fast = false) => {
    if (finished) return;
    window.clearTimeout(phase1Timer);
    window.clearTimeout(landTimer);

    html.dataset.intro = 'revealing';
    overlay.classList.add('is-leaving');
    atlas.classList.remove('is-intro-born');
    atlas.classList.add('is-intro-landing');

    const dur = fast ? '0.42s' : '1.15s';
    atlas.style.transition = `transform ${dur} cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease`;
    atlas.style.transform = 'translate3d(0, 0, 0) scale(1)';
    atlas.style.opacity = '1';

    cleanupTimer = window.setTimeout(cleanup, fast ? 460 : 1220);
  };

  // Skip on button click, backdrop click, or Escape
  skipBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    land(true);
  });

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
      window.removeEventListener('keydown', onKey);
      land(true);
    }
  };
  window.addEventListener('keydown', onKey);

  // Phase 1: Emerge & expand silently at viewport center
  requestAnimationFrame(() => {
    if (finished) return;
    overlay.classList.add('is-visible');
    atlas.style.transition = 'transform 0.95s cubic-bezier(0.2, 0.78, 0.2, 1), opacity 0.7s ease';
    atlas.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${startScale.toFixed(3)})`;
    atlas.style.opacity = '1';
  });

  // Phase 2: Glide smoothly into its real Hero position while content reveals
  landTimer = window.setTimeout(() => {
    window.removeEventListener('keydown', onKey);
    land(false);
  }, 1480);

  // Hard safety net: never leave page locked
  phase1Timer = window.setTimeout(cleanup, 4500);
}

initIntro();
