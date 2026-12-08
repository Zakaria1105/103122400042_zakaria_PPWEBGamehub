/**
 * GAMEHUB — motion-engine.js
 *
 * Adaptasi prinsip motion dari Huggo Tape Template untuk dunia gaming Obsidian Crimson:
 *  1. Scroll-triggered section & card reveals (IntersectionObserver, bukan opacity:0 permanen).
 *  2. Velocity-reactive kinetic marquee pada Crimson Energy Ribbon (mempercepat saat scroll).
 *  3. Cleanup menyeluruh agar aman dengan React 19 StrictMode dan HMR.
 *  4. Menghormati prefers-reduced-motion secara penuh.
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

  // 1. Scroll-based reveal & stagger
  const revealTargets = Array.from(document.querySelectorAll('[data-reveal]'));
  if ('IntersectionObserver' in window && revealTargets.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    revealTargets.forEach((el) => observer.observe(el));
    cleanups.push(() => observer.disconnect());
  } else {
    revealTargets.forEach((el) => el.classList.add('is-revealed'));
  }

  // 2. Velocity-reactive kinetic marquee (terinspirasi pita Huggo)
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
      boost = Math.min(260, Math.max(boost, delta * 4.5));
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
          offset = (offset + dt * (46 + boost)) % halfWidth;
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
