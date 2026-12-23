const prefersMotion = window.matchMedia('(prefers-reduced-motion: no-preference)');
const allowsMotion = () => prefersMotion.matches;

function setupReveals() {
  const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  if (!elements.length || !allowsMotion() || !('IntersectionObserver' in window)) return;

  const pending = new Set<HTMLElement>();
  const vh = window.innerHeight;

  // Arm ONLY elements strictly below the viewport edge (0px visible) so nothing visible ever blinks
  for (const el of elements) {
    if (el.getBoundingClientRect().top >= vh) {
      el.dataset.revealState = 'pending';
      pending.add(el);
    }
  }

  if (!pending.size) return;

  // Force one layout flush so the initial pending state (transition: none) commits before observing
  void document.body.offsetHeight;

  const revealElement = (el: HTMLElement, delayMs: number, observer: IntersectionObserver) => {
    if (!pending.has(el)) return;
    pending.delete(el);
    observer.unobserve(el);
    if (delayMs > 0) {
      el.style.setProperty('--reveal-delay', `${delayMs}ms`);
    } else {
      el.style.removeProperty('--reveal-delay');
    }
    el.dataset.revealState = 'visible';
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const toShow = entries
        .filter((entry) => entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

      toShow.forEach((entry, index) => {
        revealElement(entry.target as HTMLElement, Math.min(index * 55, 220), observer);
      });
    },
    { threshold: 0.01, rootMargin: '0px 0px -20px 0px' },
  );

  for (const el of pending) observer.observe(el);

  // Safety sweep on anchor jumps or rapid scroll so nothing ever stays stuck hidden
  const revealAboveFold = () => {
    const limit = window.innerHeight + 24;
    for (const el of Array.from(pending)) {
      if (el.getBoundingClientRect().top <= limit) {
        revealElement(el, 0, observer);
      }
    }
  };

  window.addEventListener('hashchange', () => requestAnimationFrame(revealAboveFold));

  prefersMotion.addEventListener('change', () => {
    if (!allowsMotion()) {
      for (const el of Array.from(pending)) {
        revealElement(el, 0, observer);
      }
      observer.disconnect();
    }
  });
}

function setupActiveNav() {
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.site-header .nav-links a')).filter(
    (link) => link.hash && link.pathname === location.pathname,
  );
  if (!links.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      const entry = entries.find((candidate) => candidate.isIntersecting);
      if (!entry) return;

      for (const link of links) {
        if (link.hash === `#${entry.target.id}`) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      }
    },
    { rootMargin: '-20% 0px -65% 0px' },
  );

  document.querySelectorAll('main > section[id]').forEach((section) => observer.observe(section));
}

function setupScrollProgress() {
  const bar = document.querySelector<HTMLElement>('[data-progress]');
  if (!bar) return;

  let frame = 0;
  const update = () => {
    frame = 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
  };

  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };

  schedule();
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(document.body);
}

function setupCopyEmailButtons() {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-copy-email]');
  if (!buttons.length || !navigator.clipboard?.writeText) return;

  buttons.forEach((button) => {
    const label = button.querySelector<HTMLElement>('[data-copy-label]');
    const { copyEmail, ready, copied, failed } = button.dataset;
    if (!label || !copyEmail) return;

    let resetTimer = 0;
    button.hidden = false;

    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(copyEmail);
        label.textContent = copied ?? 'Copied ✓';
        button.dataset.copyState = 'copied';
      } catch {
        label.textContent = failed ?? 'Error';
        button.dataset.copyState = 'failed';
      }

      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        delete button.dataset.copyState;
        label.textContent = ready ?? '';
      }, 2400);
    });
  });
}

setupReveals();
setupActiveNav();
setupScrollProgress();
setupCopyEmailButtons();
