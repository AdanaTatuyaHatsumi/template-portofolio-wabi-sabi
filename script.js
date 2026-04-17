/* ============================================
   0xKAF — Portfolio V3 Script
   Theme   : Japanese Minimalist / Wabi-Sabi
   Author  : Kasirun Sitorus
   GitHub  : github.com/AdanaTatuyaHatsumi
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── FOOTER YEAR ──────────────────────────────
  const yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();


  // ── CUSTOM CURSOR ────────────────────────────
  const dot = document.getElementById('curDot');
  if (dot) {
    document.addEventListener('mousemove', e => {
      dot.style.left = e.clientX + 'px';
      dot.style.top  = e.clientY + 'px';
    });

    document.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('mouseenter', () => dot.classList.add('hover'));
      el.addEventListener('mouseleave', () => dot.classList.remove('hover'));
    });
  }


  // ── SCROLL REVEAL ────────────────────────────
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('on');
        // Stagger children if section-label
        if (e.target.classList.contains('section-label')) {
          [...e.target.children].forEach((child, i) => {
            child.style.transitionDelay = `${i * 0.08}s`;
          });
        }
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));


  // ── SKILL BAR ANIMATION ──────────────────────
  const skillObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.skill-bar').forEach((bar, i) => {
          const fill = bar.querySelector('.skill-bar-fill');
          const pct  = bar.dataset.pct || 0;
          setTimeout(() => {
            fill.style.width = pct + '%';
            // Top skill gets accent color
            if (parseInt(pct) >= 85) fill.classList.add('accent');
          }, i * 120);
        });
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.skills-list').forEach(el => skillObs.observe(el));


  // ── LANGUAGE BAR ANIMATION ───────────────────
  const langObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.lang-fill').forEach((fill, i) => {
          setTimeout(() => {
            fill.style.width = fill.dataset.w + '%';
          }, i * 200);
        });
      }
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('.lang-grid').forEach(el => langObs.observe(el));


  // ── ACTIVE NAV HIGHLIGHT ─────────────────────
  const sections = document.querySelectorAll('section[id], div[id]');
  const navLinks  = document.querySelectorAll('.nav-links a');

  const navObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(a => {
          a.style.color = '';
          if (a.getAttribute('href') === '#' + e.target.id) {
            a.style.color = 'var(--ink)';
          }
        });
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(s => navObs.observe(s));


  // ── SMOOTH NAV SCROLL ────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
