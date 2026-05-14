/* =========================================================
   지역상생AX협회 — main.js
   ========================================================= */

(function () {
  'use strict';

  // ---------- Mobile nav toggle ----------
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.querySelector('.site-nav');

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const open = siteNav.getAttribute('data-open') === 'true';
      siteNav.setAttribute('data-open', String(!open));
      navToggle.setAttribute('aria-expanded', String(!open));
    });
    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        siteNav.setAttribute('data-open', 'false');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---------- Reveal on scroll ----------
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  // ---------- Stat counter animation ----------
  const statEls = document.querySelectorAll('[data-count]');
  const animateCount = (el) => {
    const raw = el.getAttribute('data-count');
    if (!raw) return;

    const suffix = el.getAttribute('data-suffix') || '';
    const prefix = el.getAttribute('data-prefix') || '';
    const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);

    if (raw.includes('vs')) {
      const parts = raw.split('vs').map((p) => parseFloat(p.trim()));
      if (parts.length === 2 && !parts.some(Number.isNaN)) {
        const duration = 1400;
        const startTime = performance.now();
        const step = (now) => {
          const t = Math.min(1, (now - startTime) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          const a = parts[0] * eased;
          const b = parts[1] * eased;
          el.textContent = `${a.toFixed(1)}% vs ${b.toFixed(1)}%`;
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        return;
      }
    }

    const target = parseFloat(raw);
    if (Number.isNaN(target)) {
      el.textContent = raw;
      return;
    }

    const duration = 1400;
    const startTime = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const cur = target * eased;
      const formatted =
        decimals > 0
          ? cur.toFixed(decimals)
          : Math.floor(cur).toLocaleString('ko-KR');
      el.textContent = `${prefix}${formatted}${suffix}`;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if (statEls.length) {
    const statObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            statObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    statEls.forEach((el) => statObserver.observe(el));
  }

  // ---------- Active nav highlight ----------
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.site-nav a').forEach((a) => {
    const href = a.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      a.setAttribute('aria-current', 'page');
    }
  });

  // ---------- Smooth anchor scroll ----------
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#' || href.length < 2) return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const headerH = document.querySelector('.site-header')?.offsetHeight || 0;
      const stickyH = document.querySelector('.biz-anchor-nav')?.offsetHeight || 0;
      const top = target.getBoundingClientRect().top + window.scrollY - headerH - stickyH - 16;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // ---------- Contact form guard ----------
  const form = document.querySelector('.contact-form form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const consent = form.querySelector('input[name="consent"]');
      if (consent && !consent.checked) {
        alert('개인정보 처리방침에 동의해 주십시오.');
        return;
      }
      alert(
        '문의가 접수되었습니다.\n협회 사무국에서 영업일 기준 2~3일 내 회신 드립니다.\n\n(현재는 데모 단계로, 실제 전송은 협회 정식 출범 이후 활성화됩니다.)'
      );
      form.reset();
    });
  }
})();
