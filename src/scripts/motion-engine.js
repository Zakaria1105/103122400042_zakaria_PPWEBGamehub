/**
 * GAMEHUB — motion-engine.js
 *
 * 1. Scroll-triggered section reveals yang aman untuk komponen asinkron:
 *    menggunakan threshold: 0 + MutationObserver + pengecekan viewport langsung
 *    sehingga elemen yang baru dirender setelah GET /games tidak pernah terjebak opacity: 0.
 * 2. Velocity-reactive kinetic marquee pada Crimson Energy Ribbon.
 * 3. Cleanup menyeluruh untuk React 19 StrictMode dan prefers-reduced-motion.
 */
export function initMotionEngine() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  const cleanups = [];

  if (reducedMotion) {
    root.classList.remove('motion-ready');
    document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-revealed'));
    return () => {};
  }

  root.classList.add('motion-ready');
  cleanups.push(() => root.classList.remove('motion-ready'));

  const observed = new WeakSet();

  const revealImmediatelyIfVisible = (el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight + 120) {
      el.classList.add('is-revealed');
      return true;
    }
    return false;
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px 120px 0px', threshold: 0 },
    );

    const scanTargets = () => {
      document.querySelectorAll('[data-reveal]').forEach((el) => {
        if (el.classList.contains('is-revealed')) return;
        if (revealImmediatelyIfVisible(el)) return;
        if (!observed.has(el)) {
          observed.add(el);
          observer.observe(el);
        }
      });
    };

    scanTargets();

    const mutationObserver = new MutationObserver(() => {
      scanTargets();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    cleanups.push(() => observer.disconnect());
    cleanups.push(() => mutationObserver.disconnect());
  } else {
    document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-revealed'));
  }

  // 2. Velocity-reactive kinetic marquee
  const track = document.querySelector('[data-energy-marquee]');
  if (track) {
    let offset = 0;
    let boost = 0;
    let paused = false;
    let lastY = window.scrollY;
    let lastTime = performance.now();
    let rafId = null;

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = Math.abs(currentY - lastY);
      lastY = currentY;
      boost = Math.min(240, Math.max(boost, delta * 4));
    };

    const onEnter = () => {
      paused = true;
    };
    const onLeave = () => {
      paused = false;
    };

    const step = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!paused) {
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0) {
          offset = (offset + dt * (44 + boost)) % halfWidth;
          track.style.transform = `translate3d(-${offset.toFixed(1)}px, 0, 0)`;
        }
      }

      boost *= 0.92;
      if (boost < 0.5) boost = 0;
      rafId = window.requestAnimationFrame(step);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    track.addEventListener('pointerenter', onEnter);
    track.addEventListener('pointerleave', onLeave);
    rafId = window.requestAnimationFrame(step);

    cleanups.push(() => {
      window.removeEventListener('scroll', onScroll);
      track.removeEventListener('pointerenter', onEnter);
      track.removeEventListener('pointerleave', onLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      track.style.transform = '';
    });
  }

  return () => {
    cleanups.forEach((fn) => fn());
  };
}
