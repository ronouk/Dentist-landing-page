// Single source of contact info so every part of the site stays consistent
const CONTACT = {
  name: 'Leona Theoba',
  address: '1234 Maplewood Drive, Suite 200, Austin, TX 78701, USA',
  phone: '+1 (555) 294-6172',
  email: 'hello@leonatheoba.com'
};

document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;

  // ── Theme toggle (dark default, persists in localStorage) ──
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = (() => {
    try { return localStorage.getItem('lt-theme'); } catch { return null; }
  })();
  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.setAttribute('data-theme', savedTheme);
  }

  const syncThemeLabel = () => {
    const isLight = root.getAttribute('data-theme') === 'light';
    themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
  };
  syncThemeLabel();

  themeToggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('lt-theme', next); } catch { /* storage unavailable */ }
    syncThemeLabel();
  });

  // ── Header border on scroll + scroll progress bar ──
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('progress-bar');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 8);
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? window.scrollY / docHeight : 0;
    progressBar.style.width = `${Math.min(ratio * 100, 100)}%`;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ── Mobile nav ──
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  navToggle.addEventListener('click', () => {
    const open = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // ── Booking dialog ──
  const dialog = document.getElementById('booking-dialog');
  const closeBtn = document.getElementById('close-booking');
  const form = document.getElementById('booking-form');
  const submitBtn = document.getElementById('booking-submit');
  const success = document.getElementById('booking-success');
  const closeSuccess = document.getElementById('close-success');
  const btnLabel = submitBtn.querySelector('.btn-label');
  const btnLoader = submitBtn.querySelector('.btn-loader');
  const firstInput = document.getElementById('patient-name');

  const resetSubmitButton = () => {
    submitBtn.disabled = false;
    btnLabel.style.display = 'inline-flex';
    btnLoader.style.display = 'none';
  };

  const openDialog = () => {
    dialog.classList.add('open');
    dialog.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => firstInput.focus(), 180);
  };

  const closeDialog = () => {
    dialog.classList.remove('open');
    dialog.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    form.style.display = '';
    success.hidden = true;
    form.reset();
    resetSubmitButton();
  };

  document.querySelectorAll('.js-open-booking').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      openDialog();
    });
  });
  closeBtn.addEventListener('click', closeDialog);
  closeSuccess.addEventListener('click', closeDialog);
  dialog.addEventListener('click', e => {
    if (e.target === dialog) closeDialog();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && dialog.classList.contains('open')) closeDialog();
  });

  // Form submit: loading state, then success view
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    submitBtn.disabled = true;
    btnLabel.style.display = 'none';
    btnLoader.style.display = 'flex';
    setTimeout(() => {
      resetSubmitButton();
      form.style.display = 'none';
      success.hidden = false;
    }, 1500);
  });

  // Date picker: no past dates
  const dateInput = document.getElementById('patient-date');
  if (dateInput) {
    const today = new Date();
    const pad = n => String(n).padStart(2, '0');
    dateInput.min = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
  }

  // ── Scroll reveal ──
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.08 });
    revealEls.forEach(el => revealObserver.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  // ── Count-up stats ──
  const counters = document.querySelectorAll('[data-count]');
  const runCounter = el => {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1200;
    const start = performance.now();
    const tick = now => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const value = target * eased;
      el.textContent = (decimals ? value.toFixed(decimals) : Math.round(value)) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if ('IntersectionObserver' in window) {
    const countObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        runCounter(entry.target);
        countObserver.unobserve(entry.target);
      });
    }, { threshold: 0.4 });
    counters.forEach(el => countObserver.observe(el));
  } else {
    counters.forEach(runCounter);
  }
});
