const prefersMotion = window.matchMedia('(prefers-reduced-motion: no-preference)');
const allowsMotion = () => prefersMotion.matches;

function setupReveals() {
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (allowsMotion() && !target.matches(':focus-within')) {
          target.classList.add('is-revealed');
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );

  document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));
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
