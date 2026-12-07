/* ==========================================================================
   Rytm Health Foundation — Shared Brand Logo Auto-Fit, Header & Footer Helper
   ========================================================================== */
window.RytmCommon = (() => {
  'use strict';

  const SOCIAL_SVGS = {
    linkedin: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`,
    instagram: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
    facebook: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
    youtube: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>`,
    default: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12h8"/><path d="m12 8 4 4-4 4"/></svg>`,
  };

  const escapeHtml = (str) =>
    String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const safeHref = (url, isSubpage = false) => {
    const trimmed = String(url || '#').trim();
    if (trimmed.startsWith('#')) return isSubpage ? `/${trimmed}` : trimmed;
    if (/^(https?:\/\/|mailto:|tel:|\/)/i.test(trimmed)) return trimmed;
    return isSubpage ? '/' : '#';
  };

  function setTextByPath(selector, text) {
    document.querySelectorAll(selector).forEach((el) => {
      el.textContent = text ?? '';
    });
  }

  function applyBrandLogo(brand) {
    const height = Math.min(72, Math.max(28, Number(brand.logoHeight) || 48));
    document.documentElement.style.setProperty('--brand-logo-h', `${height}px`);

    const hasMainLogo = Boolean(brand.logoUrl && String(brand.logoUrl).trim());
    const hasFooterLogo = Boolean(brand.footerLogoUrl && String(brand.footerLogoUrl).trim());
    const showText = Boolean(brand.showTextWithLogo);

    // Header brand lockup
    const headerLockup = document.querySelector('.brand-lockup');
    const headerSlot = document.querySelector('[data-cms-logo-slot]');
    if (headerLockup && headerSlot && hasMainLogo) {
      headerSlot.innerHTML = `<img src="${escapeHtml(brand.logoUrl)}" alt="${escapeHtml(brand.name || 'Rytm Health Foundation')} logo" class="brand-logo-img" />`;
      headerLockup.classList.toggle('brand-lockup--custom-only', !showText);
    }

    // Footer brand lockup
    const footerLockup = document.querySelector('.footer-brand-lockup');
    const footerSlot = document.querySelector('[data-cms-footer-logo-slot]');
    if (footerLockup && footerSlot && (hasFooterLogo || hasMainLogo)) {
      const src = hasFooterLogo ? brand.footerLogoUrl : brand.logoUrl;
      const wrapClass = hasFooterLogo ? 'footer-logo-wrap footer-logo-wrap--transparent' : 'footer-logo-wrap';
      footerSlot.innerHTML = `<span class="${wrapClass}"><img src="${escapeHtml(src)}" alt="${escapeHtml(brand.name || 'Rytm Health Foundation')} logo" /></span>`;
      footerLockup.classList.toggle('footer-brand-lockup--custom-only', !showText);
    }
  }

  function hydrateHeaderAndFooter(data, options = {}) {
    const isSubpage = Boolean(options.isSubpage);
    const currentPath = (options.currentPath || window.location.pathname || '/').replace(/\/+$/, '') || '/';

    const brand = data.brand || {};
    setTextByPath('[data-cms="brand.name"]', brand.name || 'RYTM');
    setTextByPath('[data-cms="brand.subtitleFlat"]', brand.subtitle || 'Health Foundation');

    const headerSub = document.querySelector('[data-cms="brand.subtitle"]');
    if (headerSub && brand.subtitle) {
      const words = String(brand.subtitle).trim().split(/\s+/);
      headerSub.innerHTML =
        words.length > 1
          ? `${escapeHtml(words[0])}<br />${escapeHtml(words.slice(1).join(' '))}`
          : escapeHtml(brand.subtitle);
    }

    applyBrandLogo(brand);

    const navLinks = Array.isArray(brand.navLinks) && brand.navLinks.length ? brand.navLinks : [];
    const navList = document.getElementById('cms-nav-list');
    const footerLinks = document.getElementById('cms-footer-links');

    if (navLinks.length && navList) {
      navList.innerHTML = navLinks
        .map((n) => {
          const href = safeHref(n.href, isSubpage);
          const cleanHref = href.replace(/\/+$/, '') || '/';
          const isCurrent = isSubpage && cleanHref === currentPath;
          return `<li><a href="${escapeHtml(href)}" class="nav-link ${isCurrent ? 'is-active' : ''}">${escapeHtml(n.label)}</a></li>`;
        })
        .join('');
    }

    if (navLinks.length && footerLinks) {
      footerLinks.innerHTML = navLinks
        .map((n) => `<li><a href="${escapeHtml(safeHref(n.href, isSubpage))}">${escapeHtml(n.label)}</a></li>`)
        .join('');
    }

    const footer = data.footer || {};
    setTextByPath('[data-cms="footer.tagline"]', footer.tagline || '');
    setTextByPath('[data-cms="footer.copyrightLeft"]', footer.copyrightLeft || '');
    setTextByPath('[data-cms="footer.copyrightRight"]', footer.copyrightRight || '');

    const phoneEl = document.getElementById('cms-footer-phone');
    if (phoneEl && footer.phone) {
      phoneEl.textContent = footer.phone;
      phoneEl.href = `tel:${String(footer.phone).replace(/[^+\d]/g, '')}`;
    }
    const emailEl = document.getElementById('cms-footer-email');
    if (emailEl && footer.email) {
      emailEl.textContent = footer.email;
      emailEl.href = `mailto:${footer.email}`;
    }

    const socialsEl = document.getElementById('cms-footer-socials');
    const socials = footer.socials || [];
    if (socialsEl) {
      socialsEl.innerHTML = socials
        .map((s) => {
          const key = String(s.name || '').toLowerCase().trim();
          const icon = SOCIAL_SVGS[key] || SOCIAL_SVGS.default;
          return `
            <li>
              <a href="${escapeHtml(safeHref(s.url, false))}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(s.name)}">
                ${icon}
                <span>${escapeHtml(s.name)}</span>
              </a>
            </li>`;
        })
        .join('');
    }
  }

  function initSubpageChrome() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const header = document.querySelector('.site-header');
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const primaryNav = document.querySelector('#primary-nav');
    const progressBar = document.getElementById('scroll-progress');

    const handleScroll = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle('is-scrolled', y > 8);
      if (progressBar) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
        progressBar.style.transform = `scaleX(${ratio})`;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    if (menuToggle && primaryNav) {
      const closeMenu = () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        primaryNav.classList.remove('is-open');
      };
      menuToggle.addEventListener('click', () => {
        const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', String(!isOpen));
        primaryNav.classList.toggle('is-open', !isOpen);
      });
      primaryNav.addEventListener('click', (e) => {
        if (e.target.closest('a')) closeMenu();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMenu();
      });
    }

    const reveals = document.querySelectorAll('.reveal');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-inview'));
      return;
    }

    reveals.forEach((el) => {
      const delay = el.getAttribute('data-delay');
      if (delay) el.style.transitionDelay = `${delay}ms`;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-inview');
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => observer.observe(el));
  }

  return {
    escapeHtml,
    safeHref,
    setTextByPath,
    applyBrandLogo,
    hydrateHeaderAndFooter,
    initSubpageChrome,
  };
})();
