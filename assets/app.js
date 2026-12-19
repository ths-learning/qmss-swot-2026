// Scroll progress bar
window.addEventListener('scroll', () => {
  const bar = document.querySelector('.scroll-progress');
  if (!bar) return;
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  bar.style.width = Math.min(100, Math.max(0, pct)) + '%';
}, { passive: true });

// Reveal on scroll + animated progress bars + number counters
document.addEventListener('DOMContentLoaded', () => {
  const revealEls = document.querySelectorAll('[data-reveal]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        // Animate any child progress bars inside this section
        entry.target.querySelectorAll('.bar-fill[data-width]').forEach((bar) => {
          bar.style.width = bar.dataset.width;
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach((el) => observer.observe(el));

  // Count-up animation for KPIs
  const counters = document.querySelectorAll('[data-count]');
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      const duration = 1200;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = target * eased;
        el.textContent = prefix + val.toFixed(decimals) + suffix;
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = prefix + target.toFixed(decimals) + suffix;
        }
      }
      requestAnimationFrame(tick);
      countObserver.unobserve(el);
    });
  }, { threshold: 0.3 });

  counters.forEach((c) => countObserver.observe(c));

  // Subtle parallax drift on big SWOT watermarks
  const watermarks = document.querySelectorAll('.watermark-letter');
  if (watermarks.length) {
    window.addEventListener('scroll', () => {
      watermarks.forEach((wm) => {
        const rect = wm.parentElement.getBoundingClientRect();
        const offset = rect.top * 0.12;
        wm.style.transform = `translateY(calc(-50% + ${offset}px))`;
      });
    }, { passive: true });
  }
});

// Shared Chart.js dark theme defaults
function initChartDefaults() {
  if (typeof Chart === 'undefined') return;
  Chart.defaults.color = '#94A3B8';
  Chart.defaults.borderColor = 'rgba(255, 255, 255, 0.08)';
  Chart.defaults.font.family = "'Plus Jakarta Sans', 'Noto Sans TC', sans-serif";
}
