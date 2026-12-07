(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

  const normalizeNavHref = (href) => {
    const trimmed = String(href || '/').trim();
    if (trimmed.startsWith('#')) return `/${trimmed}`;
    if (/^(https?:\/\/|mailto:|tel:|\/)/i.test(trimmed)) return trimmed;
    return '/';
  };

  let allOpenings = [];
  let activeCategory = 'All';
  let selectedResumeFile = null;

  function setTextByPath(selector, text) {
    document.querySelectorAll(selector).forEach((el) => {
      el.textContent = text ?? '';
    });
  }

  function formatBytes(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  function fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('Failed to read resume file.'));
      reader.readAsDataURL(file);
    });
  }

  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  function smoothScrollToElement(target) {
    if (!target) return;
    const header = document.querySelector('.site-header');
    const offset = header ? header.getBoundingClientRect().height + 10 : 88;
    const targetY = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);

    if (prefersReducedMotion) {
      window.scrollTo(0, targetY);
      return;
    }

    const startY = window.scrollY;
    const distance = targetY - startY;
    const duration = 760;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      window.scrollTo(0, startY + distance * easeInOutCubic(progress));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function renderHeaderAndFooter(data) {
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

    if (brand.logoUrl) {
      document.querySelectorAll('[data-cms-logo-slot], [data-cms-footer-logo-slot]').forEach((slot) => {
        slot.innerHTML = `<img src="${escapeHtml(brand.logoUrl)}" alt="${escapeHtml(brand.name || 'Rytm')} logo" />`;
      });
    }

    const navLinks = Array.isArray(brand.navLinks) && brand.navLinks.length ? brand.navLinks : [];
    const navList = document.getElementById('cms-nav-list');
    const footerLinks = document.getElementById('cms-footer-links');

    if (navLinks.length && navList) {
      navList.innerHTML = navLinks
        .map((n) => {
          const href = normalizeNavHref(n.href);
          const isCurrent = href.replace(/\/+$/, '') === '/careers';
          return `<li><a href="${escapeHtml(href)}" class="nav-link ${isCurrent ? 'is-active' : ''}">${escapeHtml(n.label)}</a></li>`;
        })
        .join('');
    }

    if (navLinks.length && footerLinks) {
      footerLinks.innerHTML = navLinks
        .map((n) => `<li><a href="${escapeHtml(normalizeNavHref(n.href))}">${escapeHtml(n.label)}</a></li>`)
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
              <a href="${escapeHtml(s.url || '#')}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(s.name)}">
                ${icon}
                <span>${escapeHtml(s.name)}</span>
              </a>
            </li>`;
        })
        .join('');
    }
  }

  function renderCareersHeader(careers, footer) {
    setTextByPath('[data-cms="careers.eyebrow"]', careers.eyebrow || 'Join Our Mission');
    setTextByPath('[data-cms="careers.title"]', careers.title || 'Careers at Rytm');
    setTextByPath('[data-cms="careers.subtitle"]', careers.subtitle || '');
    setTextByPath('[data-cms="careers.openingsEyebrow"]', careers.openingsEyebrow || 'Current Openings');
    setTextByPath('[data-cms="careers.openingsTitle"]', careers.openingsTitle || 'Explore Available Opportunities');
    setTextByPath('[data-cms="careers.formEyebrow"]', careers.formEyebrow || 'Apply Now');
    setTextByPath('[data-cms="careers.formTitle"]', careers.formTitle || 'Submit Your Application');
    setTextByPath('[data-cms="careers.formDescription"]', careers.formDescription || '');

    const recipient = careers.recipientEmail || footer?.email || 'care@rytmhealth.org';
    const recipientLink = document.getElementById('careers-recipient-display');
    if (recipientLink) {
      recipientLink.textContent = recipient;
      recipientLink.href = `mailto:${recipient}`;
    }
  }

  function populatePositionDropdown(openings) {
    const select = document.getElementById('apply-position');
    if (!select) return;
    const optionsHtml = openings
      .map((job) => `<option value="${escapeHtml(job.id)}">${escapeHtml(job.title)} (${escapeHtml(job.location || job.type || 'Open')})</option>`)
      .join('');
    select.innerHTML = `<option value="general">General Application / Other Roles</option>${optionsHtml}`;
  }

  function updateSelectedRoleBanner() {
    const select = document.getElementById('apply-position');
    const bar = document.getElementById('selected-role-bar');
    const nameEl = document.getElementById('selected-role-name');
    if (!select || !bar || !nameEl) return;

    if (select.value === 'general') {
      bar.hidden = true;
    } else {
      const job = allOpenings.find((j) => j.id === select.value);
      nameEl.textContent = job ? job.title : select.options[select.selectedIndex]?.text || '';
      bar.hidden = false;
    }
  }

  function selectJobAndScroll(jobId) {
    const select = document.getElementById('apply-position');
    const formCard = document.getElementById('apply-section');
    const formEl = document.getElementById('career-apply-form');
    const successEl = document.getElementById('apply-success');

    if (successEl && !successEl.hidden && formEl) {
      successEl.hidden = true;
      formEl.hidden = false;
    }

    if (select) {
      select.value = jobId || 'general';
      updateSelectedRoleBanner();
    }

    smoothScrollToElement(formCard);
    setTimeout(() => {
      document.getElementById('apply-name')?.focus({ preventScroll: true });
    }, 680);
  }

  function renderCategoryFilters() {
    const filtersEl = document.getElementById('openings-filters');
    if (!filtersEl) return;

    const categories = ['All', ...Array.from(new Set(allOpenings.map((j) => j.category).filter(Boolean)))];
    if (categories.length <= 2) {
      filtersEl.innerHTML = '';
      return;
    }

    filtersEl.innerHTML = categories
      .map(
        (cat) => `
        <button type="button" class="filter-pill ${cat === activeCategory ? 'is-active' : ''}" data-filter="${escapeHtml(cat)}" role="tab" aria-selected="${cat === activeCategory}">
          ${escapeHtml(cat)}
        </button>`
      )
      .join('');

    filtersEl.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.filter;
        renderCategoryFilters();
        renderOpeningsList();
      });
    });
  }

  function renderOpeningsList() {
    const listEl = document.getElementById('openings-list');
    if (!listEl) return;

    const visible =
      activeCategory === 'All'
        ? allOpenings
        : allOpenings.filter((j) => j.category === activeCategory);

    if (!visible.length) {
      listEl.innerHTML = `
        <div class="openings-empty">
          <h3>No open roles listed right now</h3>
          <p>We welcome expressions of interest from clinicians, psychiatric social workers, researchers, and volunteers. Submit your resume using the application form below.</p>
          <a href="#apply-section" class="opening-cta">Submit General Application →</a>
        </div>`;
      return;
    }

    listEl.innerHTML = visible
      .map(
        (job) => `
        <article class="opening-card" data-job-id="${escapeHtml(job.id)}">
          <div class="opening-card-top">
            <div>
              <div class="opening-tags">
                ${job.category ? `<span class="opening-tag opening-tag--category">${escapeHtml(job.category)}</span>` : ''}
                ${job.type ? `<span class="opening-tag opening-tag--meta">${escapeHtml(job.type)}</span>` : ''}
                ${job.location ? `<span class="opening-tag opening-tag--meta">${escapeHtml(job.location)}</span>` : ''}
              </div>
              <h3 class="opening-title">${escapeHtml(job.title)}</h3>
              <p class="opening-summary">${escapeHtml(job.summary)}</p>
            </div>
            <button type="button" class="opening-cta" data-apply-job="${escapeHtml(job.id)}">
              <span>Apply Now</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>

          <div class="opening-details-row">
            <div class="opening-meta-inline">
              ${job.experience ? `<span><strong>Experience:</strong> ${escapeHtml(job.experience)}</span>` : ''}
              ${job.closingDate ? `<span><strong>Status:</strong> ${escapeHtml(job.closingDate)}</span>` : ''}
            </div>
            ${
              job.requirements
                ? `<button type="button" class="opening-toggle-btn" data-toggle-req="${escapeHtml(job.id)}" aria-expanded="false">View role requirements +</button>`
                : ''
            }
          </div>

          ${
            job.requirements
              ? `<div class="opening-requirements" id="req-${escapeHtml(job.id)}" hidden>
                  <strong>Qualifications &amp; Requirements</strong>
                  <p>${escapeHtml(job.requirements)}</p>
                </div>`
              : ''
          }
        </article>`
      )
      .join('');

    listEl.querySelectorAll('[data-apply-job]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectJobAndScroll(btn.dataset.applyJob);
      });
    });

    listEl.querySelectorAll('[data-toggle-req]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const panel = document.getElementById(`req-${btn.dataset.toggleReq}`);
        if (!panel) return;
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!expanded));
        panel.hidden = expanded;
        btn.textContent = expanded ? 'View role requirements +' : 'Hide role requirements −';
      });
    });
  }

  function initResumeDropzone() {
    const dropzone = document.getElementById('resume-dropzone');
    const fileInput = document.getElementById('apply-resume');
    const emptyView = document.getElementById('dropzone-empty');
    const selectedView = document.getElementById('dropzone-selected');
    const nameEl = document.getElementById('resume-file-name');
    const sizeEl = document.getElementById('resume-file-size');
    const removeBtn = document.getElementById('remove-resume-btn');
    const errEl = document.getElementById('apply-error');

    if (!dropzone || !fileInput) return;

    const setFile = (file) => {
      errEl.hidden = true;
      if (!file) {
        selectedResumeFile = null;
        fileInput.value = '';
        emptyView.hidden = false;
        selectedView.hidden = true;
        return;
      }

      const ext = file.name.split('.').pop()?.toLowerCase() || '';
      if (!['pdf', 'doc', 'docx'].includes(ext)) {
        errEl.textContent = 'Please select a PDF, DOC, or DOCX resume file.';
        errEl.hidden = false;
        fileInput.value = '';
        return;
      }

      if (file.size > 10 * 1024 * 1024) {
        errEl.textContent = 'Resume file must be smaller than 10 MB.';
        errEl.hidden = false;
        fileInput.value = '';
        return;
      }

      selectedResumeFile = file;
      nameEl.textContent = file.name;
      sizeEl.textContent = formatBytes(file.size);
      emptyView.hidden = true;
      selectedView.hidden = false;
    };

    fileInput.addEventListener('change', () => {
      setFile(fileInput.files?.[0] || null);
    });

    removeBtn?.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      setFile(null);
    });

    ['dragenter', 'dragover'].forEach((evt) => {
      dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dropzone.classList.add('is-dragover');
      });
    });

    ['dragleave', 'drop'].forEach((evt) => {
      dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dropzone.classList.remove('is-dragover');
      });
    });

    dropzone.addEventListener('drop', (e) => {
      const file = e.dataTransfer?.files?.[0];
      if (file) setFile(file);
    });

    return { clearFile: () => setFile(null) };
  }

  function initApplicationForm(dropzoneApi) {
    const form = document.getElementById('career-apply-form');
    const select = document.getElementById('apply-position');
    const resetRoleBtn = document.getElementById('reset-role-btn');
    const errEl = document.getElementById('apply-error');
    const submitBtn = document.getElementById('apply-submit-btn');
    const successEl = document.getElementById('apply-success');
    const successMsg = document.getElementById('apply-success-message');
    const applyAgainBtn = document.getElementById('apply-again-btn');

    select?.addEventListener('change', updateSelectedRoleBanner);
    resetRoleBtn?.addEventListener('click', () => {
      if (select) {
        select.value = 'general';
        updateSelectedRoleBanner();
      }
    });

    applyAgainBtn?.addEventListener('click', () => {
      successEl.hidden = true;
      form.hidden = false;
      form.reset();
      dropzoneApi?.clearFile();
      updateSelectedRoleBanner();
    });

    form?.addEventListener('submit', async (e) => {
      e.preventDefault();
      errEl.hidden = true;

      const fullName = document.getElementById('apply-name').value.trim();
      const email = document.getElementById('apply-email').value.trim();
      const phone = document.getElementById('apply-phone').value.trim();
      const location = document.getElementById('apply-location').value.trim();
      const experience = document.getElementById('apply-experience').value.trim();
      const coverNote = document.getElementById('apply-cover').value.trim();
      const positionId = select.value;
      const matchedJob = allOpenings.find((j) => j.id === positionId);
      const positionTitle = matchedJob ? matchedJob.title : 'General Application';

      if (!fullName || !email || !phone) {
        errEl.textContent = 'Please fill in your Full Name, Email Address, and Phone Number.';
        errEl.hidden = false;
        return;
      }

      if (!selectedResumeFile) {
        errEl.textContent = 'Please attach your resume (PDF, DOC, or DOCX) before submitting.';
        errEl.hidden = false;
        return;
      }

      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Submitting Application...</span>';

      try {
        const dataUrl = await fileToDataUrl(selectedResumeFile);
        const res = await fetch('/api/careers/apply', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            positionId,
            positionTitle,
            fullName,
            email,
            phone,
            location,
            experience,
            coverNote,
            resume: {
              filename: selectedResumeFile.name,
              dataUrl,
            },
          }),
        });

        const result = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(result.error || 'Unable to submit application right now.');

        form.hidden = true;
        document.getElementById('selected-role-bar').hidden = true;
        successMsg.textContent = result.emailSent
          ? `Thank you, ${fullName}. Your application for "${positionTitle}" and resume have been sent directly to ${result.recipientEmail}.`
          : `Thank you, ${fullName}. Your application for "${positionTitle}" and resume have been recorded with our recruitment team (${result.recipientEmail}).`;
        successEl.hidden = false;
        smoothScrollToElement(document.getElementById('apply-section'));
      } catch (err) {
        errEl.textContent = err.message;
        errEl.hidden = false;
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<span>Submit Application</span><span aria-hidden="true">→</span>';
      }
    });
  }

  function initHeaderScrollAndReveal() {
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
    }

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          e.preventDefault();
          smoothScrollToElement(target);
        }
      });
    });

    const reveals = document.querySelectorAll('.reveal');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-inview'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => observer.observe(el));
  }

  async function boot() {
    let data = {};
    try {
      const res = await fetch('/api/content', { cache: 'no-store' });
      if (res.ok) data = await res.json();
    } catch {
      // keep static fallback markup
    }

    renderHeaderAndFooter(data);
    const careers = data.careers || {};
    renderCareersHeader(careers, data.footer);

    allOpenings = (careers.openings || []).filter((j) => String(j.status || 'Open').toLowerCase() !== 'closed');
    populatePositionDropdown(allOpenings);
    renderCategoryFilters();
    renderOpeningsList();

    const dropzoneApi = initResumeDropzone();
    initApplicationForm(dropzoneApi);
    initHeaderScrollAndReveal();
  }

  boot();
})();
