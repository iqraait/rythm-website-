(() => {
  'use strict';

  const ICON_OPTIONS = [
    { key: 'heart-care', label: 'Heart Care' },
    { key: 'globe', label: 'Globe / Across Settings' },
    { key: 'award', label: 'Award / Milestones' },
    { key: 'book', label: 'Open Book / Evidence' },
    { key: 'document', label: 'Document / Research' },
    { key: 'id-card', label: 'ID Card / Support Access' },
    { key: 'users', label: 'Community / People' },
    { key: 'home', label: 'Home Visits' },
    { key: 'stethoscope', label: 'Medical / Liaison' },
    { key: 'shield', label: 'Rights & Protection' },
    { key: 'compass', label: 'Guidance / Compass' },
    { key: 'sparkles', label: 'Wellness / Renewal' },
  ];

  const ICON_SVGS = {
    'heart-care': `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 21s-6.5-4.35-8.5-8.5A5.25 5.25 0 0 1 12 6.8a5.25 5.25 0 0 1 8.5 5.7C18.5 16.65 12 21 12 21z"/><path d="M9.5 12.5h5"/><path d="M12 10v5"/></svg>`,
    'globe': `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8"/><path d="M3.6 15h16.8"/><path d="M12 3a14.5 14.5 0 0 0 0 18"/><path d="M12 3a14.5 14.5 0 0 1 0 18"/></svg>`,
    'award': `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="8.5" r="5"/><path d="M8.8 12.6L7.5 21l4.5-2.3L16.5 21l-1.3-8.4"/></svg>`,
    'book': `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H10a3 3 0 0 1 3 3v14a2 2 0 0 0-2-2H4.5A2.5 2.5 0 0 1 2 15.5v-10z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H14a3 3 0 0 0-3 3v14a2 2 0 0 1 2-2h6.5a2.5 2.5 0 0 0 2.5-2.5v-10z"/></svg>`,
    'document': `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><polyline points="14 3 14 8 19 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="13" y2="17"/></svg>`,
    'id-card': `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="11.5" r="2"/><path d="M6.5 16c.6-1.2 1.5-1.8 2.5-1.8s1.9.6 2.5 1.8"/><line x1="14" y1="10" x2="18" y2="10"/><line x1="14" y1="13.5" x2="17.5" y2="13.5"/></svg>`,
    'users': `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    'home': `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/><path d="M9 21v-6h6v6"/></svg>`,
    'stethoscope': `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg>`,
    'shield': `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
    'compass': `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    'sparkles': `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/></svg>`,
  };

  const TAB_TITLES = {
    brand: 'Brand & Auto-Fit Logo Manager',
    hero: 'Hero Banner Carousel',
    about: 'Home: About Section',
    aboutPage: 'About Us Page — Executive Director & Panel Members',
    community: 'Care Closer to Community',
    services: 'Services (What We Do)',
    acrossSettings: 'Across Settings — Programmes',
    milestones: 'Programme Milestones & Stats',
    research: 'Research & Publications',
    team: 'Team Members',
    gallery: 'Community Image Gallery',
    careers: 'Careers Page, Job Openings & Email Settings',
    applications: 'Submitted Job Applications',
    footer: 'Footer & Contact Info',
    security: 'Admin Security Settings',
  };


  let state = null;
  let activeTab = 'brand';
  let isDirty = false;
  let toastTimer = null;

  const loginScreen = document.getElementById('login-screen');
  const cmsShell = document.getElementById('cms-shell');
  const workspace = document.getElementById('cms-workspace');
  const titleEl = document.getElementById('active-section-title');
  const statusEl = document.getElementById('unsaved-status');
  const toastEl = document.getElementById('toast');

  const esc = (v) =>
    String(v ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  function showToast(msg, isError = false) {
    toastEl.textContent = msg;
    toastEl.classList.toggle('is-error', isError);
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  function markDirty() {
    isDirty = true;
    statusEl.textContent = 'Unsaved changes — click "Save & Publish" to update live site';
    statusEl.classList.add('is-dirty');
  }

  function clearDirty() {
    isDirty = false;
    statusEl.textContent = 'All changes published to live site';
    statusEl.classList.remove('is-dirty');
  }

  async function api(path, options = {}) {
    const res = await fetch(path, {
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
    return data;
  }

  function fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('Failed to read image file'));
      reader.readAsDataURL(file);
    });
  }

  async function uploadImageFile(file) {
    const dataUrl = await fileToDataUrl(file);
    const res = await api('/api/upload', {
      method: 'POST',
      body: JSON.stringify({ filename: file.name, dataUrl }),
    });
    return res.url;
  }

  function moveItem(arr, index, dir) {
    const next = index + dir;
    if (next < 0 || next >= arr.length) return;
    const [removed] = arr.splice(index, 1);
    arr.splice(next, 0, removed);
    markDirty();
    renderTab();
  }

  function fileUploaderHtml(currentUrl, bindAttr, accept = 'image/*', buttonLabel = 'Upload Image', isSquare = false) {
    const isPdf = accept.includes('pdf') && !accept.includes('image');
    const thumbClass = isSquare ? 'upload-thumb upload-thumb--square' : 'upload-thumb';
    const previewHtml = isPdf
      ? `<div class="upload-thumb upload-thumb--square" style="display:flex;align-items:center;justify-content:center;font-weight:700;font-size:0.75rem;color:#0D3B26;">${currentUrl ? 'PDF' : '—'}</div>`
      : currentUrl
        ? `<img src="${esc(currentUrl)}" alt="Preview" class="${thumbClass}" />`
        : `<div class="${thumbClass}"></div>`;
    return `
      <div class="upload-box">
        ${previewHtml}
        <div class="upload-meta">
          <input type="text" value="${esc(currentUrl)}" placeholder="File URL or upload below" ${bindAttr} />
          <div class="upload-controls">
            <label class="file-label">
              ${esc(buttonLabel)}
              <input type="file" accept="${esc(accept)}" data-upload-for="${esc(bindAttr)}" />
            </label>
            ${currentUrl ? `<button type="button" class="btn btn-secondary btn-sm" data-clear-for="${esc(bindAttr)}">Clear</button>` : ''}
          </div>
        </div>
      </div>`;
  }

  function imageUploaderHtml(currentUrl, bindAttr, isSquare = false) {
    return fileUploaderHtml(currentUrl, bindAttr, 'image/*', 'Upload Image', isSquare);
  }

  /* ------------------------------------------------------------------------
     Tab Renderers
     ------------------------------------------------------------------------ */
  function renderTab() {
    if (!state) return;
    titleEl.textContent = TAB_TITLES[activeTab] || 'CMS Editor';

    document.querySelectorAll('.side-tab').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.tab === activeTab);
    });

    switch (activeTab) {
      case 'brand':
        renderBrandTab();
        break;
      case 'hero':
        renderHeroTab();
        break;
      case 'about':
        renderAboutTab();
        break;
      case 'aboutPage':
        renderAboutPageTab();
        break;
      case 'community':
        renderCommunityTab();
        break;
      case 'services':
        renderServicesTab();
        break;
      case 'acrossSettings':
        renderAcrossSettingsTab();
        break;
      case 'milestones':
        renderMilestonesTab();
        break;
      case 'research':
        renderResearchTab();
        break;
      case 'team':
        renderTeamTab();
        break;
      case 'gallery':
        renderGalleryTab();
        break;
      case 'careers':
        renderCareersTab();
        break;
      case 'applications':
        renderApplicationsTab();
        break;
      case 'footer':
        renderFooterTab();
        break;
      case 'security':
        renderSecurityTab();
        break;
    }

    bindCommonEvents();
  }

  function renderBrandTab() {
    const b = state.brand;
    const logoH = Math.min(72, Math.max(28, Number(b.logoHeight) || 48));
    const showText = Boolean(b.showTextWithLogo);
    const headerPreview = b.logoUrl
      ? `<img src="${esc(b.logoUrl)}" alt="Header logo preview" style="height:${logoH}px;" />${
          showText ? `<span style="font-family:var(--font-serif);font-weight:700;color:#0D3B26;">${esc(b.name)}</span>` : ''
        }`
      : `<span style="font-family:var(--font-serif);font-weight:700;color:#0D3B26;font-size:1.2rem;">${esc(b.name)} | <span style="font-family:var(--font-sans);font-size:0.75rem;color:#166534;">${esc(b.subtitle)}</span></span>`;

    const footerSrc = b.footerLogoUrl || b.logoUrl;
    const footerPreview = footerSrc
      ? `${
          b.footerLogoUrl
            ? `<img src="${esc(footerSrc)}" alt="Footer logo preview" style="height:${logoH}px;" />`
            : `<span class="logo-preview-pill"><img src="${esc(footerSrc)}" alt="Footer logo preview" style="height:${Math.min(logoH, 46)}px;" /></span>`
        }${showText ? `<span style="font-family:var(--font-serif);font-weight:700;color:#FFFFFF;">${esc(b.name)}</span>` : ''}`
      : `<span style="font-family:var(--font-serif);font-weight:700;color:#FFFFFF;font-size:1.2rem;">${esc(b.name)} · <span style="font-family:var(--font-sans);font-size:0.75rem;color:#D9E5C3;">${esc(b.subtitle)}</span></span>`;

    workspace.innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <div>
            <h3>Main Logo &amp; Auto-Fit Sizing</h3>
            <p>Upload any horizontal or square logo (PNG, SVG, JPG, WebP) — it scales proportionally and fits automatically across all pages.</p>
          </div>
        </div>
        <div class="field-grid">
          <div class="field field--full">
            <label>Main Header Logo Image</label>
            ${imageUploaderHtml(b.logoUrl || '', 'data-path="brand.logoUrl"', true)}
          </div>
          <div class="field field--full">
            <label>Optional White/Light Footer Logo (Leave blank to auto-frame Main Logo cleanly on the dark footer)</label>
            ${imageUploaderHtml(b.footerLogoUrl || '', 'data-path="brand.footerLogoUrl"', true)}
          </div>
          <div class="field">
            <label>Auto-Fit Logo Height (<span id="logo-h-val">${logoH}px</span>)</label>
            <div class="range-row">
              <input type="range" min="30" max="68" step="2" id="brand-logo-height-range" value="${logoH}" />
            </div>
          </div>
          <div class="field" style="justify-content:center;">
            <label class="checkbox-row" style="margin-top:1.1rem;">
              <input type="checkbox" id="brand-show-text-cb" ${showText ? 'checked' : ''} />
              <span>Show "RYTM | Health Foundation" text beside uploaded logo</span>
            </label>
          </div>
          <div class="field field--full">
            <label>Live Auto-Fit Preview</label>
            <div class="logo-preview-stage">
              <div class="logo-preview-box logo-preview-box--light">
                <span class="logo-preview-label">Header Bar Preview</span>
                <div class="logo-preview-render">${headerPreview}</div>
              </div>
              <div class="logo-preview-box logo-preview-box--dark">
                <span class="logo-preview-label">Footer Bar Preview</span>
                <div class="logo-preview-render">${footerPreview}</div>
              </div>
            </div>
          </div>
          <div class="field">
            <label>Brand Name (Fallback &amp; Alt Text)</label>
            <input type="text" data-path="brand.name" value="${esc(b.name)}" />
          </div>
          <div class="field">
            <label>Foundation Subtitle</label>
            <input type="text" data-path="brand.subtitle" value="${esc(b.subtitle)}" />
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-head">
          <div>
            <h3>Header &amp; Footer Navigation Links</h3>
            <p>Edit, reorder, or add navigation links across the site (/about, /research, /careers, #programmes, etc.).</p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="add-nav-btn">+ Add Link</button>
        </div>
        ${b.navLinks
        .map(
          (nav, i) => `
          <div class="item-card">
            <div class="item-card-head">
              <span class="item-card-title">Nav Link ${i + 1}</span>
              <div class="item-card-actions">
                <button type="button" class="btn btn-secondary btn-sm" data-move="brand.navLinks:${i}:-1">↑</button>
                <button type="button" class="btn btn-secondary btn-sm" data-move="brand.navLinks:${i}:1">↓</button>
                <button type="button" class="btn btn-danger btn-sm" data-delete="brand.navLinks:${i}">Remove</button>
              </div>
            </div>
            <div class="field-grid">
              <div class="field">
                <label>Label</label>
                <input type="text" data-path="brand.navLinks.${i}.label" value="${esc(nav.label)}" />
              </div>
              <div class="field">
                <label>Page Route / Anchor URL</label>
                <input type="text" data-path="brand.navLinks.${i}.href" value="${esc(nav.href)}" />
              </div>
            </div>
          </div>`
        )
        .join('')}
      </div>`;

    document.getElementById('brand-logo-height-range')?.addEventListener('input', (e) => {
      state.brand.logoHeight = Number(e.target.value) || 48;
      markDirty();
      renderTab();
    });

    document.getElementById('brand-show-text-cb')?.addEventListener('change', (e) => {
      state.brand.showTextWithLogo = Boolean(e.target.checked);
      markDirty();
      renderTab();
    });

    document.getElementById('add-nav-btn')?.addEventListener('click', () => {
      state.brand.navLinks.push({ label: 'New Link', href: '/about' });
      markDirty();
      renderTab();
    });
  }

  function renderHeroTab() {
    const slides = state.hero.slides;
    workspace.innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <div>
            <h3>Hero Banner Slides (${slides.length})</h3>
            <p>Each slide supports its own full-bleed banner photograph, serif headline, green accent text, and subtitle.</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="add-slide-btn">+ Add Banner Slide</button>
        </div>
        ${slides
        .map(
          (s, i) => `
          <div class="item-card">
            <div class="item-card-head">
              <span class="item-card-title">Slide ${i + 1}</span>
              <div class="item-card-actions">
                <button type="button" class="btn btn-secondary btn-sm" data-move="hero.slides:${i}:-1">↑</button>
                <button type="button" class="btn btn-secondary btn-sm" data-move="hero.slides:${i}:1">↓</button>
                <button type="button" class="btn btn-danger btn-sm" data-delete="hero.slides:${i}">Delete</button>
              </div>
            </div>
            <div class="field-grid">
              <div class="field">
                <label>Headline Start (White)</label>
                <input type="text" data-path="hero.slides.${i}.headlineStart" value="${esc(s.headlineStart)}" />
              </div>
              <div class="field">
                <label>Headline Accent (#D9E5C3)</label>
                <input type="text" data-path="hero.slides.${i}.headlineAccent" value="${esc(s.headlineAccent)}" />
              </div>
              <div class="field field--full">
                <label>Subtitle</label>
                <textarea data-path="hero.slides.${i}.subtitle">${esc(s.subtitle)}</textarea>
              </div>
              <div class="field field--full">
                <label>Banner Image</label>
                ${imageUploaderHtml(s.image, `data-path="hero.slides.${i}.image"`)}
              </div>
            </div>
          </div>`
        )
        .join('')}
      </div>`;

    document.getElementById('add-slide-btn')?.addEventListener('click', () => {
      state.hero.slides.push({
        id: `slide-${Date.now()}`,
        image: 'assets/hero-1.jpg',
        alt: 'Rytm community outreach banner',
        headlineStart: 'Transforming',
        headlineAccent: 'Lives through Rythm',
        subtitle: 'Compassionate, rights-based mental health care for every community.',
      });
      markDirty();
      renderTab();
    });
  }

  function ensureAboutPageState() {
    if (!state.aboutPage) {
      state.aboutPage = {
        eyebrow: 'About Us',
        title: 'Compassion, Dignity & Community Mental Health',
        subtitle: 'Initiated by IQRAA International Hospital and Research Centre.',
        storyEyebrow: 'Who We Are',
        storyTitle: 'Rooted in Community, Guided by Clinical Excellence',
        storyParagraph1: state.about?.description || '',
        storyParagraph2: '',
        storyImage: 'assets/community-outreach.jpg',
        visionTitle: 'Our Vision',
        visionText: '',
        missionTitle: 'Our Mission',
        missionText: '',
        coreTeamEyebrow: 'Leadership & Governance',
        coreTeamTitle: 'Core Team',
        executiveDirector: {
          badge: 'Executive Director',
          name: 'Dr. P. C. Anwer',
          role: 'Executive Director',
          institution: 'IQRAA International Hospital & Research Centre · Rytm Health Foundation',
          photo: 'assets/team-1.jpg',
          quote: '',
          bio: '',
        },
        panelEyebrow: 'Core & Advisory Panel',
        panelTitle: 'Panel Members',
        panelSubtitle: '',
        panelMembers: [],
      };
    }
    if (!state.aboutPage.executiveDirector) {
      state.aboutPage.executiveDirector = {
        badge: 'Executive Director',
        name: 'Dr. P. C. Anwer',
        role: 'Executive Director',
        institution: '',
        photo: 'assets/team-1.jpg',
        quote: '',
        bio: '',
      };
    }
    if (!Array.isArray(state.aboutPage.panelMembers)) state.aboutPage.panelMembers = [];
    return state.aboutPage;
  }

  function renderAboutPageTab() {
    const a = ensureAboutPageState();
    const ed = a.executiveDirector;

    workspace.innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <div>
            <h3>About Us Page Banner &amp; Story</h3>
            <p>Controls the /about page introduction, narrative, Vision, and Mission.</p>
          </div>
        </div>
        <div class="field-grid">
          <div class="field">
            <label>Banner Eyebrow</label>
            <input type="text" data-path="aboutPage.eyebrow" value="${esc(a.eyebrow)}" />
          </div>
          <div class="field">
            <label>Banner Heading</label>
            <input type="text" data-path="aboutPage.title" value="${esc(a.title)}" />
          </div>
          <div class="field field--full">
            <label>Banner Subtitle</label>
            <textarea rows="2" data-path="aboutPage.subtitle">${esc(a.subtitle)}</textarea>
          </div>
          <div class="field">
            <label>Story Eyebrow</label>
            <input type="text" data-path="aboutPage.storyEyebrow" value="${esc(a.storyEyebrow)}" />
          </div>
          <div class="field">
            <label>Story Heading</label>
            <input type="text" data-path="aboutPage.storyTitle" value="${esc(a.storyTitle)}" />
          </div>
          <div class="field field--full">
            <label>Story Paragraph 1</label>
            <textarea rows="3" data-path="aboutPage.storyParagraph1">${esc(a.storyParagraph1)}</textarea>
          </div>
          <div class="field field--full">
            <label>Story Paragraph 2</label>
            <textarea rows="3" data-path="aboutPage.storyParagraph2">${esc(a.storyParagraph2)}</textarea>
          </div>
          <div class="field field--full">
            <label>About Feature Photograph</label>
            ${imageUploaderHtml(a.storyImage || '', 'data-path="aboutPage.storyImage"')}
          </div>
          <div class="field">
            <label>Vision Title</label>
            <input type="text" data-path="aboutPage.visionTitle" value="${esc(a.visionTitle)}" />
          </div>
          <div class="field">
            <label>Mission Title</label>
            <input type="text" data-path="aboutPage.missionTitle" value="${esc(a.missionTitle)}" />
          </div>
          <div class="field">
            <label>Vision Text</label>
            <textarea rows="3" data-path="aboutPage.visionText">${esc(a.visionText)}</textarea>
          </div>
          <div class="field">
            <label>Mission Text</label>
            <textarea rows="3" data-path="aboutPage.missionText">${esc(a.missionText)}</textarea>
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-head">
          <div>
            <h3>Core Team — Executive Director Spotlight</h3>
            <p>Featured prominently at the top of the Core Team section (Dr. P. C. Anwer).</p>
          </div>
        </div>
        <div class="field-grid">
          <div class="field">
            <label>Core Team Eyebrow</label>
            <input type="text" data-path="aboutPage.coreTeamEyebrow" value="${esc(a.coreTeamEyebrow)}" />
          </div>
          <div class="field">
            <label>Core Team Heading</label>
            <input type="text" data-path="aboutPage.coreTeamTitle" value="${esc(a.coreTeamTitle)}" />
          </div>
          <div class="field">
            <label>Badge Label</label>
            <input type="text" data-path="aboutPage.executiveDirector.badge" value="${esc(ed.badge)}" />
          </div>
          <div class="field">
            <label>Full Name</label>
            <input type="text" data-path="aboutPage.executiveDirector.name" value="${esc(ed.name)}" />
          </div>
          <div class="field">
            <label>Role / Designation</label>
            <input type="text" data-path="aboutPage.executiveDirector.role" value="${esc(ed.role)}" />
          </div>
          <div class="field">
            <label>Institution / Affiliation</label>
            <input type="text" data-path="aboutPage.executiveDirector.institution" value="${esc(ed.institution)}" />
          </div>
          <div class="field field--full">
            <label>Leadership Quote (Optional)</label>
            <textarea rows="2" data-path="aboutPage.executiveDirector.quote">${esc(ed.quote)}</textarea>
          </div>
          <div class="field field--full">
            <label>Executive Director Biography</label>
            <textarea rows="3" data-path="aboutPage.executiveDirector.bio">${esc(ed.bio)}</textarea>
          </div>
          <div class="field field--full">
            <label>Executive Director Portrait Photo</label>
            ${imageUploaderHtml(ed.photo || '', 'data-path="aboutPage.executiveDirector.photo"')}
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-head">
          <div>
            <h3>Panel Members (${a.panelMembers.length})</h3>
            <p>Add, edit, reorder, or remove Core &amp; Advisory Panel Members displayed below the Executive Director.</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="add-panel-member-btn">+ Add Panel Member</button>
        </div>
        <div class="field-grid" style="margin-bottom:1.25rem;">
          <div class="field">
            <label>Panel Section Eyebrow</label>
            <input type="text" data-path="aboutPage.panelEyebrow" value="${esc(a.panelEyebrow)}" />
          </div>
          <div class="field">
            <label>Panel Section Heading</label>
            <input type="text" data-path="aboutPage.panelTitle" value="${esc(a.panelTitle)}" />
          </div>
          <div class="field field--full">
            <label>Panel Section Subtitle</label>
            <input type="text" data-path="aboutPage.panelSubtitle" value="${esc(a.panelSubtitle)}" />
          </div>
        </div>
        ${
          a.panelMembers.length === 0
            ? '<p style="color:#4B5563;font-size:0.88rem;">No panel members added yet. Click "+ Add Panel Member" to add one.</p>'
            : a.panelMembers
                .map(
                  (m, i) => `
          <div class="item-card">
            <div class="item-card-head">
              <span class="item-card-title">Panel Member ${i + 1}: ${esc(m.name)}</span>
              <div class="item-card-actions">
                <button type="button" class="btn btn-secondary btn-sm" data-move="aboutPage.panelMembers:${i}:-1">↑</button>
                <button type="button" class="btn btn-secondary btn-sm" data-move="aboutPage.panelMembers:${i}:1">↓</button>
                <button type="button" class="btn btn-danger btn-sm" data-delete="aboutPage.panelMembers:${i}">Delete</button>
              </div>
            </div>
            <div class="field-grid">
              <div class="field">
                <label>Full Name</label>
                <input type="text" data-path="aboutPage.panelMembers.${i}.name" value="${esc(m.name)}" />
              </div>
              <div class="field">
                <label>Role / Position</label>
                <input type="text" data-path="aboutPage.panelMembers.${i}.role" value="${esc(m.role || '')}" />
              </div>
              <div class="field field--full">
                <label>Credentials / Affiliation</label>
                <input type="text" data-path="aboutPage.panelMembers.${i}.credentials" value="${esc(m.credentials || '')}" placeholder="e.g. MD Psychiatry · Advisory Board" />
              </div>
              <div class="field field--full">
                <label>Short Bio</label>
                <textarea rows="2" data-path="aboutPage.panelMembers.${i}.bio">${esc(m.bio || '')}</textarea>
              </div>
              <div class="field field--full">
                <label>Portrait Photo</label>
                ${imageUploaderHtml(m.photo || '', `data-path="aboutPage.panelMembers.${i}.photo"`)}
              </div>
            </div>
          </div>`
                )
                .join('')
        }
      </div>`;

    document.getElementById('add-panel-member-btn')?.addEventListener('click', () => {
      a.panelMembers.push({
        id: `panel-${Date.now()}`,
        name: 'New Panel Member',
        role: 'Advisory Panel Member',
        credentials: 'Rytm Health Foundation',
        bio: 'Brief overview of clinical, academic, or community leadership.',
        photo: 'assets/team-2.jpg',
      });
      markDirty();
      renderTab();
    });
  }

  function ensureResearchState() {
    if (!state.research) {
      state.research = {
        eyebrow: 'Evidence & Learning',
        title: 'Research & Publications',
        subtitle: 'Evidence-based insights, scientific conference presentations, and field reports from Rytm Health Foundation.',
        archiveEyebrow: 'Publications & Conferences',
        archiveTitle: 'Scientific Output & Field Learning',
        items: [],
      };
    }
    if (!Array.isArray(state.research.items)) state.research.items = [];
    return state.research;
  }

  function renderResearchTab() {
    const r = ensureResearchState();
    workspace.innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <div>
            <h3>Research &amp; Publications Page Header</h3>
            <p>Controls the dedicated /research page banner and archive headings.</p>
          </div>
        </div>
        <div class="field-grid">
          <div class="field">
            <label>Banner Eyebrow</label>
            <input type="text" data-path="research.eyebrow" value="${esc(r.eyebrow)}" />
          </div>
          <div class="field">
            <label>Banner Title</label>
            <input type="text" data-path="research.title" value="${esc(r.title)}" />
          </div>
          <div class="field field--full">
            <label>Banner Subtitle</label>
            <textarea rows="2" data-path="research.subtitle">${esc(r.subtitle)}</textarea>
          </div>
          <div class="field">
            <label>Archive Eyebrow</label>
            <input type="text" data-path="research.archiveEyebrow" value="${esc(r.archiveEyebrow)}" />
          </div>
          <div class="field">
            <label>Archive Heading</label>
            <input type="text" data-path="research.archiveTitle" value="${esc(r.archiveTitle)}" />
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-head">
          <div>
            <h3>Publications, Posters &amp; Reports (${r.items.length})</h3>
            <p>Add journal articles, conference posters, field reports, DOI links, or upload full PDF papers.</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="add-pub-btn">+ Add Publication</button>
        </div>
        ${
          r.items.length === 0
            ? '<p style="color:#4B5563;font-size:0.88rem;">No publications yet. Click "+ Add Publication" to publish your first entry.</p>'
            : r.items
                .map(
                  (p, i) => `
          <div class="item-card">
            <div class="item-card-head">
              <span class="item-card-title">
                Publication ${i + 1}: ${esc(p.title)}
                ${p.featured ? '<span class="badge-pill badge-pill--green" style="margin-left:0.5rem;">Featured</span>' : ''}
              </span>
              <div class="item-card-actions">
                <button type="button" class="btn btn-secondary btn-sm" data-move="research.items:${i}:-1">↑</button>
                <button type="button" class="btn btn-secondary btn-sm" data-move="research.items:${i}:1">↓</button>
                <button type="button" class="btn btn-danger btn-sm" data-delete="research.items:${i}">Delete</button>
              </div>
            </div>
            <div class="field-grid">
              <div class="field field--full">
                <label>Publication / Paper Title</label>
                <input type="text" data-path="research.items.${i}.title" value="${esc(p.title)}" />
              </div>
              <div class="field">
                <label>Type / Category (e.g. Conference Poster, Journal Article, Field Report)</label>
                <input type="text" data-path="research.items.${i}.type" value="${esc(p.type || '')}" />
              </div>
              <div class="field">
                <label>Year</label>
                <input type="text" data-path="research.items.${i}.year" value="${esc(p.year || '')}" placeholder="2025" />
              </div>
              <div class="field">
                <label>Status Badge (e.g. Published, In Press)</label>
                <input type="text" data-path="research.items.${i}.status" value="${esc(p.status || '')}" />
              </div>
              <div class="field" style="justify-content:center;">
                <label class="checkbox-row" style="margin-top:1rem;">
                  <input type="checkbox" data-featured-pub="${i}" ${p.featured ? 'checked' : ''} />
                  <span>Highlight as Featured Research at top of /research</span>
                </label>
              </div>
              <div class="field">
                <label>Authors</label>
                <input type="text" data-path="research.items.${i}.authors" value="${esc(p.authors || '')}" />
              </div>
              <div class="field">
                <label>Journal / Conference Venue</label>
                <input type="text" data-path="research.items.${i}.venue" value="${esc(p.venue || '')}" />
              </div>
              <div class="field field--full">
                <label>Abstract / Summary</label>
                <textarea rows="3" data-path="research.items.${i}.abstract">${esc(p.abstract || '')}</textarea>
              </div>
              <div class="field field--full">
                <label>DOI or External Link URL</label>
                <input type="url" data-path="research.items.${i}.doiUrl" value="${esc(p.doiUrl || '')}" placeholder="https://doi.org/..." />
              </div>
              <div class="field field--full">
                <label>Optional Full Paper PDF Upload</label>
                ${fileUploaderHtml(p.pdfUrl || '', `data-path="research.items.${i}.pdfUrl"`, 'application/pdf', 'Upload PDF', true)}
              </div>
            </div>
          </div>`
                )
                .join('')
        }
      </div>`;

    document.getElementById('add-pub-btn')?.addEventListener('click', () => {
      r.items.unshift({
        id: `pub-${Date.now()}`,
        title: 'New Research Publication Title',
        type: 'Journal Article',
        year: String(new Date().getFullYear()),
        status: 'Published',
        featured: false,
        authors: 'Rytm Research Team',
        venue: 'Community Mental Health Journal / Conference',
        abstract: 'Summarize the study objectives, methodology, and key findings.',
        doiUrl: '',
        pdfUrl: '',
      });
      markDirty();
      renderTab();
    });

    workspace.querySelectorAll('[data-featured-pub]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const idx = Number(cb.dataset.featuredPub);
        r.items.forEach((item, i) => {
          item.featured = i === idx ? cb.checked : false;
        });
        markDirty();
        renderTab();
      });
    });
  }

  function renderAboutTab() {
    const a = state.about;
    workspace.innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <div>
            <h3>About Rythm Section</h3>
            <p>Two-column editorial introduction on Warm Cream (#F8F6F0).</p>
          </div>
        </div>
        <div class="field-grid">
          <div class="field">
            <label>Eyebrow Label</label>
            <input type="text" data-path="about.eyebrow" value="${esc(a.eyebrow)}" />
          </div>
          <div class="field">
            <label>Heading</label>
            <input type="text" data-path="about.title" value="${esc(a.title)}" />
          </div>
          <div class="field field--full">
            <label>Description Paragraph</label>
            <textarea rows="4" data-path="about.description">${esc(a.description)}</textarea>
          </div>
        </div>
      </div>`;
  }

  function renderCommunityTab() {
    const c = state.community;
    workspace.innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <div>
            <h3>Care Closer to Community</h3>
            <p>Overlapping editorial photograph and sage content block with expandable approach details.</p>
          </div>
        </div>
        <div class="field-grid">
          <div class="field">
            <label>Eyebrow Label</label>
            <input type="text" data-path="community.eyebrow" value="${esc(c.eyebrow)}" />
          </div>
          <div class="field">
            <label>Section Heading</label>
            <input type="text" data-path="community.title" value="${esc(c.title)}" />
          </div>
          <div class="field field--full">
            <label>Main Description</label>
            <textarea rows="4" data-path="community.description">${esc(c.description)}</textarea>
          </div>
          <div class="field">
            <label>Accordion Row Title</label>
            <input type="text" data-path="community.accordionTitle" value="${esc(c.accordionTitle)}" />
          </div>
          <div class="field">
            <label>Image Alt Text</label>
            <input type="text" data-path="community.imageAlt" value="${esc(c.imageAlt || '')}" />
          </div>
          <div class="field field--full">
            <label>Accordion Expanded Content</label>
            <textarea rows="4" data-path="community.accordionBody">${esc(c.accordionBody)}</textarea>
          </div>
          <div class="field field--full">
            <label>Community Feature Photograph</label>
            ${imageUploaderHtml(c.image, 'data-path="community.image"')}
          </div>
        </div>
      </div>`;
  }

  function renderServicesTab() {
    const srv = state.services;
    workspace.innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <div>
            <h3>Services Section Heading</h3>
          </div>
        </div>
        <div class="field">
          <label>Uppercase Heading</label>
          <input type="text" data-path="services.heading" value="${esc(srv.heading)}" />
        </div>
      </div>

      <div class="panel">
        <div class="panel-head">
          <div>
            <h3>Service Cards (${srv.items.length})</h3>
            <p>Cards auto-scroll smoothly in the dark-emerald botanical showcase. Choose a built-in icon or upload a custom icon.</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="add-service-btn">+ Add Service Card</button>
        </div>
        ${srv.items
        .map(
          (item, i) => `
          <div class="item-card">
            <div class="item-card-head">
              <span class="item-card-title">Card ${i + 1}: ${esc(item.title)}</span>
              <div class="item-card-actions">
                <button type="button" class="btn btn-secondary btn-sm" data-move="services.items:${i}:-1">↑</button>
                <button type="button" class="btn btn-secondary btn-sm" data-move="services.items:${i}:1">↓</button>
                <button type="button" class="btn btn-danger btn-sm" data-delete="services.items:${i}">Delete</button>
              </div>
            </div>
            <div class="field-grid">
              <div class="field">
                <label>Card Title</label>
                <input type="text" data-path="services.items.${i}.title" value="${esc(item.title)}" />
              </div>
              <div class="field">
                <label>Link Destination</label>
                <input type="text" data-path="services.items.${i}.link" value="${esc(item.link)}" />
              </div>
              <div class="field field--full">
                <label>Subtitle / Description</label>
                <input type="text" data-path="services.items.${i}.description" value="${esc(item.description)}" />
              </div>
              <div class="field">
                <label>Built-in Line Icon</label>
                <div class="icon-preview-row">
                  <span class="icon-preview-badge">
                    ${item.customIconUrl ? `<img src="${esc(item.customIconUrl)}" alt="" />` : (ICON_SVGS[item.icon] || ICON_SVGS['heart-care'])}
                  </span>
                  <select data-path="services.items.${i}.icon" data-rerender="1">
                    ${ICON_OPTIONS.map((opt) => `<option value="${opt.key}" ${item.icon === opt.key ? 'selected' : ''}>${opt.label}</option>`).join('')}
                  </select>
                </div>
              </div>
              <div class="field">
                <label>Custom Icon Upload (Overrides Built-in)</label>
                ${imageUploaderHtml(item.customIconUrl || '', `data-path="services.items.${i}.customIconUrl"`, true)}
              </div>
            </div>
          </div>`
        )
        .join('')}
      </div>`;

    document.getElementById('add-service-btn')?.addEventListener('click', () => {
      state.services.items.push({
        id: `srv-${Date.now()}`,
        title: 'New Service',
        description: 'Brief description of the service',
        icon: 'sparkles',
        customIconUrl: '',
        link: '#programmes',
      });
      markDirty();
      renderTab();
    });
  }

  function renderAcrossSettingsTab() {
    const as = state.acrossSettings;
    workspace.innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <div>
            <h3>Section Header</h3>
          </div>
        </div>
        <div class="field-grid">
          <div class="field">
            <label>Eyebrow</label>
            <input type="text" data-path="acrossSettings.eyebrow" value="${esc(as.eyebrow)}" />
          </div>
          <div class="field">
            <label>Heading</label>
            <input type="text" data-path="acrossSettings.title" value="${esc(as.title)}" />
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-head">
          <div>
            <h3>Programmes (${as.items.length})</h3>
            <p>Displayed in the numbered auto-scrolling showcase between Services and Milestones.</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="add-prog-btn">+ Add Programme</button>
        </div>
        ${as.items
        .map(
          (p, i) => `
          <div class="item-card">
            <div class="item-card-head">
              <span class="item-card-title">Programme ${i + 1}: ${esc(p.title)}</span>
              <div class="item-card-actions">
                <button type="button" class="btn btn-secondary btn-sm" data-move="acrossSettings.items:${i}:-1">↑</button>
                <button type="button" class="btn btn-secondary btn-sm" data-move="acrossSettings.items:${i}:1">↓</button>
                <button type="button" class="btn btn-danger btn-sm" data-delete="acrossSettings.items:${i}">Delete</button>
              </div>
            </div>
            <div class="field-grid">
              <div class="field">
                <label>Programme Title</label>
                <input type="text" data-path="acrossSettings.items.${i}.title" value="${esc(p.title)}" />
              </div>
              <div class="field">
                <label>Read More Link URL</label>
                <input type="text" data-path="acrossSettings.items.${i}.linkUrl" value="${esc(p.linkUrl)}" />
              </div>
              <div class="field field--full">
                <label>Description</label>
                <textarea rows="3" data-path="acrossSettings.items.${i}.description">${esc(p.description)}</textarea>
              </div>
              <div class="field field--full">
                <label>Programme Photo</label>
                ${imageUploaderHtml(p.image, `data-path="acrossSettings.items.${i}.image"`)}
              </div>
            </div>
          </div>`
        )
        .join('')}
      </div>`;

    document.getElementById('add-prog-btn')?.addEventListener('click', () => {
      state.acrossSettings.items.push({
        id: `prog-${Date.now()}`,
        title: 'New Programme',
        description: 'Describe how this integrated care programme supports communities.',
        image: 'assets/hero-2.jpg',
        linkText: 'Read more',
        linkUrl: '#milestones',
      });
      markDirty();
      renderTab();
    });
  }

  function renderMilestonesTab() {
    const m = state.milestones;
    workspace.innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <div>
            <h3>Programme Milestones Header</h3>
          </div>
        </div>
        <div class="field-grid">
          <div class="field">
            <label>Eyebrow</label>
            <input type="text" data-path="milestones.eyebrow" value="${esc(m.eyebrow)}" />
          </div>
          <div class="field">
            <label>Heading</label>
            <input type="text" data-path="milestones.title" value="${esc(m.title)}" />
          </div>
          <div class="field field--full">
            <label>Intro Description</label>
            <textarea rows="3" data-path="milestones.description">${esc(m.description)}</textarea>
          </div>
          <div class="field field--full">
            <label>Stats Strip Background Image</label>
            ${imageUploaderHtml(m.statsBackgroundImage || '', 'data-path="milestones.statsBackgroundImage"')}
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-head">
          <div>
            <h3>Impact Numbers (${m.stats.length})</h3>
            <p>Animated count-up metrics shown on the full-width forest green banner strip.</p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="add-stat-btn">+ Add Metric</button>
        </div>
        ${m.stats
        .map(
          (st, i) => `
          <div class="item-card">
            <div class="item-card-head">
              <span class="item-card-title">Metric ${i + 1}</span>
              <div class="item-card-actions">
                <button type="button" class="btn btn-danger btn-sm" data-delete="milestones.stats:${i}">Delete</button>
              </div>
            </div>
            <div class="field-grid">
              <div class="field">
                <label>Number / Value (e.g. 630 +)</label>
                <input type="text" data-path="milestones.stats.${i}.value" value="${esc(st.value)}" />
              </div>
              <div class="field">
                <label>Label</label>
                <input type="text" data-path="milestones.stats.${i}.label" value="${esc(st.label)}" />
              </div>
            </div>
          </div>`
        )
        .join('')}
      </div>

      <div class="panel">
        <div class="panel-head">
          <div>
            <h3>Milestone Cards (${m.cards.length})</h3>
            <p>Overlapping photo + dark-green highlight cards (Conference, Clinics growth, Home visits, etc.).</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="add-mile-card-btn">+ Add Milestone Card</button>
        </div>
        ${m.cards
        .map(
          (c, i) => `
          <div class="item-card">
            <div class="item-card-head">
              <span class="item-card-title">Card ${i + 1}: ${esc(c.title)}</span>
              <div class="item-card-actions">
                <button type="button" class="btn btn-secondary btn-sm" data-move="milestones.cards:${i}:-1">↑</button>
                <button type="button" class="btn btn-secondary btn-sm" data-move="milestones.cards:${i}:1">↓</button>
                <button type="button" class="btn btn-danger btn-sm" data-delete="milestones.cards:${i}">Delete</button>
              </div>
            </div>
            <div class="field-grid">
              <div class="field">
                <label>Title</label>
                <input type="text" data-path="milestones.cards.${i}.title" value="${esc(c.title)}" />
              </div>
              <div class="field">
                <label>Badge Tag (e.g. In press)</label>
                <input type="text" data-path="milestones.cards.${i}.badge" value="${esc(c.badge || '')}" />
              </div>
              <div class="field">
                <label>Link Button Label</label>
                <input type="text" data-path="milestones.cards.${i}.linkText" value="${esc(c.linkText || '')}" />
              </div>
              <div class="field">
                <label>Link / DOI URL</label>
                <input type="text" data-path="milestones.cards.${i}.linkUrl" value="${esc(c.linkUrl || '')}" />
              </div>
              <div class="field field--full">
                <label>Description</label>
                <textarea rows="3" data-path="milestones.cards.${i}.description">${esc(c.description)}</textarea>
              </div>
              <div class="field field--full">
                <label>Card Photo</label>
                ${imageUploaderHtml(c.image, `data-path="milestones.cards.${i}.image"`)}
              </div>
            </div>
          </div>`
        )
        .join('')}
      </div>`;

    document.getElementById('add-stat-btn')?.addEventListener('click', () => {
      state.milestones.stats.push({ id: `stat-${Date.now()}`, value: '100+', label: 'New milestone metric' });
      markDirty();
      renderTab();
    });

    document.getElementById('add-mile-card-btn')?.addEventListener('click', () => {
      state.milestones.cards.push({
        id: `mile-${Date.now()}`,
        title: 'New Achievement',
        description: 'Share details of this programme milestone or publication.',
        badge: 'Milestone',
        linkText: 'See Detail',
        linkUrl: '#about',
        image: 'assets/hero-1.jpg',
      });
      markDirty();
      renderTab();
    });
  }

  function renderTeamTab() {
    const t = state.team;
    workspace.innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <div>
            <h3>Team Section Header</h3>
          </div>
        </div>
        <div class="field-grid">
          <div class="field">
            <label>Eyebrow</label>
            <input type="text" data-path="team.eyebrow" value="${esc(t.eyebrow)}" />
          </div>
          <div class="field">
            <label>Heading</label>
            <input type="text" data-path="team.title" value="${esc(t.title)}" />
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-head">
          <div>
            <h3>Team Members (${t.members.length})</h3>
            <p>Displays 3 aligned portrait cards at a time on desktop with automatic scrolling.</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="add-member-btn">+ Add Team Member</button>
        </div>
        ${t.members
        .map(
          (m, i) => `
          <div class="item-card">
            <div class="item-card-head">
              <span class="item-card-title">Member ${i + 1}: ${esc(m.name)}</span>
              <div class="item-card-actions">
                <button type="button" class="btn btn-secondary btn-sm" data-move="team.members:${i}:-1">↑</button>
                <button type="button" class="btn btn-secondary btn-sm" data-move="team.members:${i}:1">↓</button>
                <button type="button" class="btn btn-danger btn-sm" data-delete="team.members:${i}">Delete</button>
              </div>
            </div>
            <div class="field-grid">
              <div class="field">
                <label>Full Name</label>
                <input type="text" data-path="team.members.${i}.name" value="${esc(m.name)}" />
              </div>
              <div class="field">
                <label>Role / Designation</label>
                <input type="text" data-path="team.members.${i}.role" value="${esc(m.role)}" />
              </div>
              <div class="field field--full">
                <label>Portrait Photo</label>
                ${imageUploaderHtml(m.photo, `data-path="team.members.${i}.photo"`)}
              </div>
            </div>
          </div>`
        )
        .join('')}
      </div>`;

    document.getElementById('add-member-btn')?.addEventListener('click', () => {
      state.team.members.push({
        id: `team-${Date.now()}`,
        name: 'New Team Member',
        role: 'Mental Health Specialist',
        photo: 'assets/team-1.jpg',
      });
      markDirty();
      renderTab();
    });
  }

  function renderGalleryTab() {
    const g = state.gallery;
    workspace.innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <div>
            <h3>Gallery Header</h3>
          </div>
        </div>
        <div class="field-grid">
          <div class="field">
            <label>Eyebrow</label>
            <input type="text" data-path="gallery.eyebrow" value="${esc(g.eyebrow)}" />
          </div>
          <div class="field">
            <label>Heading</label>
            <input type="text" data-path="gallery.title" value="${esc(g.title)}" />
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-head">
          <div>
            <h3>Gallery Photos (${g.images.length})</h3>
            <p>Continuously auto-scrolls in a smooth horizontal marquee right above the footer.</p>
          </div>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
            <label class="file-label" style="margin:0;">
              + Upload Multiple Photos
              <input type="file" accept="image/*" multiple id="bulk-gallery-upload" />
            </label>
            <button type="button" class="btn btn-primary btn-sm" id="add-gallery-btn">+ Add Empty Slot</button>
          </div>
        </div>
        ${g.images
        .map(
          (img, i) => `
          <div class="item-card">
            <div class="item-card-head">
              <span class="item-card-title">Photo ${i + 1}</span>
              <div class="item-card-actions">
                <button type="button" class="btn btn-secondary btn-sm" data-move="gallery.images:${i}:-1">↑</button>
                <button type="button" class="btn btn-secondary btn-sm" data-move="gallery.images:${i}:1">↓</button>
                <button type="button" class="btn btn-danger btn-sm" data-delete="gallery.images:${i}">Delete</button>
              </div>
            </div>
            <div class="field-grid">
              <div class="field field--full">
                <label>Caption (Shown on Hover)</label>
                <input type="text" data-path="gallery.images.${i}.caption" value="${esc(img.caption || '')}" />
              </div>
              <div class="field field--full">
                <label>Gallery Image</label>
                ${imageUploaderHtml(img.src, `data-path="gallery.images.${i}.src"`)}
              </div>
            </div>
          </div>`
        )
        .join('')}
      </div>`;

    document.getElementById('add-gallery-btn')?.addEventListener('click', () => {
      state.gallery.images.push({
        id: `gal-${Date.now()}`,
        src: 'assets/hero-1.jpg',
        caption: 'Community Care Moment',
      });
      markDirty();
      renderTab();
    });

    document.getElementById('bulk-gallery-upload')?.addEventListener('change', async (e) => {
      const files = Array.from(e.target.files || []);
      if (!files.length) return;
      showToast(`Uploading ${files.length} image(s)...`);
      try {
        for (const file of files) {
          const url = await uploadImageFile(file);
          const cleanCaption = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
          state.gallery.images.push({ id: `gal-${Date.now()}-${Math.random()}`, src: url, caption: cleanCaption });
        }
        markDirty();
        renderTab();
        showToast(`Added ${files.length} gallery photo(s). Click "Save & Publish" to update live site.`);
      } catch (err) {
        showToast(err.message, true);
      }
    });
  }

  function ensureCareersState() {
    if (!state.careers) {
      state.careers = {
        eyebrow: 'Join Our Mission',
        title: 'Careers at Rytm',
        subtitle: 'Build a meaningful career advancing rights-based community mental health.',
        openingsEyebrow: 'Current Openings',
        openingsTitle: 'Explore Available Opportunities',
        formEyebrow: 'Apply Now',
        formTitle: 'Submit Your Application',
        formDescription: 'Select a current opening above or submit a general application with your resume.',
        recipientEmail: state.footer?.email || 'care@rytmhealth.org',
        openings: [],
      };
    }
    if (!Array.isArray(state.careers.openings)) state.careers.openings = [];
    return state.careers;
  }

  function renderCareersTab() {
    const c = ensureCareersState();
    workspace.innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <div>
            <h3>Careers Page Header &amp; Copy</h3>
            <p>Controls the dedicated /careers page banner and both section headings. Click "Save &amp; Publish" to apply changes.</p>
          </div>
        </div>
        <div class="field-grid">
          <div class="field">
            <label>Banner Eyebrow</label>
            <input type="text" data-path="careers.eyebrow" value="${esc(c.eyebrow)}" />
          </div>
          <div class="field">
            <label>Banner Title</label>
            <input type="text" data-path="careers.title" value="${esc(c.title)}" />
          </div>
          <div class="field field--full">
            <label>Banner Subtitle</label>
            <textarea rows="2" data-path="careers.subtitle">${esc(c.subtitle)}</textarea>
          </div>
          <div class="field">
            <label>Openings Section Eyebrow</label>
            <input type="text" data-path="careers.openingsEyebrow" value="${esc(c.openingsEyebrow)}" />
          </div>
          <div class="field">
            <label>Openings Section Heading</label>
            <input type="text" data-path="careers.openingsTitle" value="${esc(c.openingsTitle)}" />
          </div>
          <div class="field">
            <label>Application Form Eyebrow</label>
            <input type="text" data-path="careers.formEyebrow" value="${esc(c.formEyebrow)}" />
          </div>
          <div class="field">
            <label>Application Form Heading</label>
            <input type="text" data-path="careers.formTitle" value="${esc(c.formTitle)}" />
          </div>
          <div class="field field--full">
            <label>Application Form Intro Text</label>
            <textarea rows="2" data-path="careers.formDescription">${esc(c.formDescription)}</textarea>
          </div>
          <div class="field field--full">
            <label>Recruitment Recipient Email (Displayed on Page &amp; Default Email Target)</label>
            <input type="email" data-path="careers.recipientEmail" value="${esc(c.recipientEmail || '')}" placeholder="hr@rytmhealth.org" />
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-head">
          <div>
            <h3>Job Openings &amp; Opportunities (${c.openings.length})</h3>
            <p>Post jobs, fellowships, internships, or volunteer roles. Set Status to "Closed" to hide an opening without deleting it.</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="add-job-btn">+ Post New Opening</button>
        </div>
        ${
          c.openings.length === 0
            ? '<p style="color:#4B5563;font-size:0.88rem;">No openings posted yet. Click "+ Post New Opening" to add a job or fellowship.</p>'
            : c.openings
                .map(
                  (job, i) => `
          <div class="item-card">
            <div class="item-card-head">
              <span class="item-card-title">
                Opening ${i + 1}: ${esc(job.title)}
                <span class="badge-pill ${String(job.status || 'Open').toLowerCase() === 'closed' ? 'badge-pill--red' : 'badge-pill--green'}" style="margin-left:0.5rem;">${esc(job.status || 'Open')}</span>
              </span>
              <div class="item-card-actions">
                <button type="button" class="btn btn-secondary btn-sm" data-move="careers.openings:${i}:-1">↑</button>
                <button type="button" class="btn btn-secondary btn-sm" data-move="careers.openings:${i}:1">↓</button>
                <button type="button" class="btn btn-danger btn-sm" data-delete="careers.openings:${i}">Delete</button>
              </div>
            </div>
            <div class="field-grid">
              <div class="field">
                <label>Job / Opportunity Title</label>
                <input type="text" data-path="careers.openings.${i}.title" value="${esc(job.title)}" />
              </div>
              <div class="field">
                <label>Category (e.g. Clinical, Community Outreach, Internship, Volunteer)</label>
                <input type="text" data-path="careers.openings.${i}.category" value="${esc(job.category || '')}" />
              </div>
              <div class="field">
                <label>Employment Type (e.g. Full-Time, Part-Time, Fellowship)</label>
                <input type="text" data-path="careers.openings.${i}.type" value="${esc(job.type || '')}" />
              </div>
              <div class="field">
                <label>Location</label>
                <input type="text" data-path="careers.openings.${i}.location" value="${esc(job.location || '')}" />
              </div>
              <div class="field">
                <label>Experience Required</label>
                <input type="text" data-path="careers.openings.${i}.experience" value="${esc(job.experience || '')}" />
              </div>
              <div class="field">
                <label>Closing Date / Label</label>
                <input type="text" data-path="careers.openings.${i}.closingDate" value="${esc(job.closingDate || '')}" placeholder="Open Until Filled" />
              </div>
              <div class="field">
                <label>Visibility Status</label>
                <select data-path="careers.openings.${i}.status" data-rerender="1">
                  <option value="Open" ${String(job.status || 'Open') !== 'Closed' ? 'selected' : ''}>Open (Visible on Careers Page)</option>
                  <option value="Closed" ${String(job.status) === 'Closed' ? 'selected' : ''}>Closed (Hidden from Careers Page)</option>
                </select>
              </div>
              <div class="field field--full">
                <label>Role Summary</label>
                <textarea rows="3" data-path="careers.openings.${i}.summary">${esc(job.summary || '')}</textarea>
              </div>
              <div class="field field--full">
                <label>Qualifications &amp; Requirements</label>
                <textarea rows="3" data-path="careers.openings.${i}.requirements">${esc(job.requirements || '')}</textarea>
              </div>
            </div>
          </div>`
                )
                .join('')
        }
      </div>

      <div class="panel">
        <div class="panel-head">
          <div>
            <h3>Application Email Delivery (SMTP Settings)</h3>
            <p>Configure SMTP (e.g. Gmail with App Password, Outlook, or Hospital Mail Server) so every resume submission is emailed straight to your inbox.</p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="smtp-test-btn">Send Test Email</button>
        </div>
        <form id="smtp-form" class="field-grid">
          <div class="field">
            <label>SMTP Host</label>
            <input type="text" id="smtp-host" placeholder="e.g. smtp.gmail.com" />
          </div>
          <div class="field">
            <label>SMTP Port</label>
            <input type="text" id="smtp-port" value="587" placeholder="587 (STARTTLS) or 465 (SSL)" />
          </div>
          <div class="field">
            <label>SMTP Username / Email</label>
            <input type="text" id="smtp-user" placeholder="careers@rytmhealth.org" />
          </div>
          <div class="field">
            <label>SMTP Password / App Password <span id="smtp-pass-hint" style="font-weight:400;color:#4B5563;"></span></label>
            <input type="password" id="smtp-pass" placeholder="Leave blank to keep saved password" autocomplete="new-password" />
          </div>
          <div class="field">
            <label>Sender Display Name</label>
            <input type="text" id="smtp-from-name" placeholder="Rytm Health Foundation Careers" />
          </div>
          <div class="field">
            <label>Deliver Applications To (Email Address)</label>
            <input type="email" id="smtp-recipient" placeholder="hr@rytmhealth.org" />
          </div>
          <div class="field field--full">
            <label class="checkbox-row">
              <input type="checkbox" id="smtp-secure" />
              <span>Use implicit SSL/TLS (check this for Port 465; leave unchecked for Port 587 STARTTLS)</span>
            </label>
          </div>
          <div class="field field--full">
            <button type="submit" class="btn btn-primary" style="align-self:flex-start;">Save Email Settings</button>
          </div>
        </form>
      </div>`;

    document.getElementById('add-job-btn')?.addEventListener('click', () => {
      c.openings.unshift({
        id: `job-${Date.now()}`,
        title: 'New Position Title',
        category: 'Clinical',
        type: 'Full-Time',
        location: 'Kozhikode, Kerala',
        experience: '1+ Year',
        closingDate: 'Open Until Filled',
        status: 'Open',
        summary: 'Describe the role responsibilities and community impact.',
        requirements: 'List required qualifications, certifications, and language skills.',
      });
      markDirty();
      renderTab();
    });

    // Hydrate current SMTP settings
    api('/api/smtp', { method: 'GET' })
      .then((cfg) => {
        const hostEl = document.getElementById('smtp-host');
        if (!hostEl) return;
        hostEl.value = cfg.host || '';
        document.getElementById('smtp-port').value = cfg.port || 587;
        document.getElementById('smtp-user').value = cfg.user || '';
        document.getElementById('smtp-from-name').value = cfg.fromName || 'Rytm Health Foundation Careers';
        document.getElementById('smtp-recipient').value = cfg.recipientEmail || c.recipientEmail || '';
        document.getElementById('smtp-secure').checked = Boolean(cfg.secure);
        const hint = document.getElementById('smtp-pass-hint');
        if (hint) hint.textContent = cfg.hasPassword ? '(Password saved)' : '(Not set yet)';
      })
      .catch(() => {});

    document.getElementById('smtp-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        await api('/api/smtp', {
          method: 'PUT',
          body: JSON.stringify({
            host: document.getElementById('smtp-host').value,
            port: Number(document.getElementById('smtp-port').value) || 587,
            secure: document.getElementById('smtp-secure').checked,
            user: document.getElementById('smtp-user').value,
            pass: document.getElementById('smtp-pass').value,
            fromName: document.getElementById('smtp-from-name').value,
            fromEmail: document.getElementById('smtp-user').value,
            recipientEmail: document.getElementById('smtp-recipient').value,
          }),
        });
        document.getElementById('smtp-pass').value = '';
        const hint = document.getElementById('smtp-pass-hint');
        if (hint) hint.textContent = '(Password saved)';
        showToast('Email / SMTP settings saved!');
      } catch (err) {
        showToast(err.message, true);
      }
    });

    document.getElementById('smtp-test-btn')?.addEventListener('click', async () => {
      const btn = document.getElementById('smtp-test-btn');
      btn.disabled = true;
      btn.textContent = 'Sending...';
      try {
        const res = await api('/api/smtp/test', { method: 'POST' });
        showToast(`Test email sent successfully to ${res.sentTo}!`);
      } catch (err) {
        showToast(err.message, true);
      } finally {
        btn.disabled = false;
        btn.textContent = 'Send Test Email';
      }
    });
  }

  async function renderApplicationsTab() {
    workspace.innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <div>
            <h3>Submitted Career Applications</h3>
            <p>Loading applications...</p>
          </div>
        </div>
      </div>`;

    try {
      const { applications = [] } = await api('/api/applications', { method: 'GET' });
      workspace.innerHTML = `
        <div class="panel">
          <div class="panel-head">
            <div>
              <h3>Submitted Career Applications (${applications.length})</h3>
              <p>Every submission from /careers is stored securely here and automatically emailed when SMTP is configured.</p>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" id="refresh-apps-btn">Refresh</button>
          </div>
          ${
            applications.length === 0
              ? '<p style="color:#4B5563;font-size:0.88rem;">No applications received yet.</p>'
              : applications
                  .map((app) => {
                    const dateStr = app.submittedAt ? new Date(app.submittedAt).toLocaleString() : '';
                    let badgeHtml = '<span class="badge-pill badge-pill--amber">Saved locally (SMTP not configured)</span>';
                    if (app.emailStatus === 'sent') {
                      badgeHtml = `<span class="badge-pill badge-pill--green">Emailed to ${esc(app.recipientEmail)}</span>`;
                    } else if (app.emailStatus === 'failed') {
                      badgeHtml = `<span class="badge-pill badge-pill--red" title="${esc(app.emailError || '')}">Email failed (Saved locally)</span>`;
                    }
                    return `
                <div class="item-card">
                  <div class="item-card-head">
                    <div>
                      <span class="item-card-title">${esc(app.fullName)}</span>
                      <span class="badge-pill badge-pill--sage" style="margin-left:0.5rem;">${esc(app.positionTitle)}</span>
                      <span style="margin-left:0.4rem;">${badgeHtml}</span>
                    </div>
                    <div class="item-card-actions">
                      ${
                        app.resumeStoredName
                          ? `<a href="/api/applications/${encodeURIComponent(app.id)}/resume" class="btn btn-primary btn-sm">Download Resume</a>`
                          : ''
                      }
                      <a href="mailto:${esc(app.email)}?subject=${encodeURIComponent('Regarding your application for ' + app.positionTitle)}" class="btn btn-secondary btn-sm">Reply</a>
                      <button type="button" class="btn btn-danger btn-sm" data-delete-app="${esc(app.id)}">Delete</button>
                    </div>
                  </div>
                  <div class="app-meta-grid">
                    <div><strong>Email:</strong> ${esc(app.email)}</div>
                    <div><strong>Phone:</strong> ${esc(app.phone)}</div>
                    ${app.location ? `<div><strong>Location:</strong> ${esc(app.location)}</div>` : ''}
                    ${app.experience ? `<div><strong>Qualification / Exp.:</strong> ${esc(app.experience)}</div>` : ''}
                    <div><strong>Resume File:</strong> ${esc(app.resumeFilename || '—')}</div>
                    <div><strong>Submitted:</strong> ${esc(dateStr)}</div>
                  </div>
                  ${app.coverNote ? `<div class="app-cover-box">${esc(app.coverNote)}</div>` : ''}
                </div>`;
                  })
                  .join('')
          }
        </div>`;

      document.getElementById('refresh-apps-btn')?.addEventListener('click', () => renderApplicationsTab());
      workspace.querySelectorAll('[data-delete-app]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          if (!window.confirm('Delete this application and its uploaded resume?')) return;
          try {
            await api(`/api/applications/${encodeURIComponent(btn.dataset.deleteApp)}`, { method: 'DELETE' });
            showToast('Application deleted.');
            renderApplicationsTab();
          } catch (err) {
            showToast(err.message, true);
          }
        });
      });
    } catch (err) {
      workspace.innerHTML = `<div class="panel"><p class="form-error">${esc(err.message)}</p></div>`;
    }
  }

  function renderFooterTab() {
    const f = state.footer;
    workspace.innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <div>
            <h3>Contact &amp; Copyright Information</h3>
          </div>
        </div>
        <div class="field-grid">
          <div class="field">
            <label>Phone Number</label>
            <input type="text" data-path="footer.phone" value="${esc(f.phone)}" />
          </div>
          <div class="field">
            <label>Email Address</label>
            <input type="email" data-path="footer.email" value="${esc(f.email)}" />
          </div>
          <div class="field field--full">
            <label>Footer Tagline</label>
            <textarea rows="3" data-path="footer.tagline">${esc(f.tagline)}</textarea>
          </div>
          <div class="field">
            <label>Copyright Left Text</label>
            <input type="text" data-path="footer.copyrightLeft" value="${esc(f.copyrightLeft)}" />
          </div>
          <div class="field">
            <label>Copyright Right Text</label>
            <input type="text" data-path="footer.copyrightRight" value="${esc(f.copyrightRight)}" />
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-head">
          <div>
            <h3>Social Media Links (${f.socials.length})</h3>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="add-social-btn">+ Add Social Link</button>
        </div>
        ${f.socials
        .map(
          (s, i) => `
          <div class="item-card">
            <div class="item-card-head">
              <span class="item-card-title">Social ${i + 1}</span>
              <button type="button" class="btn btn-danger btn-sm" data-delete="footer.socials:${i}">Remove</button>
            </div>
            <div class="field-grid">
              <div class="field">
                <label>Platform Name (LinkedIn, Instagram, Facebook, YouTube)</label>
                <input type="text" data-path="footer.socials.${i}.name" value="${esc(s.name)}" />
              </div>
              <div class="field">
                <label>Profile URL</label>
                <input type="url" data-path="footer.socials.${i}.url" value="${esc(s.url)}" />
              </div>
            </div>
          </div>`
        )
        .join('')}
      </div>`;

    document.getElementById('add-social-btn')?.addEventListener('click', () => {
      state.footer.socials.push({ name: 'Instagram', url: 'https://instagram.com' });
      markDirty();
      renderTab();
    });
  }

  function renderSecurityTab() {
    workspace.innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <div>
            <h3>Update Admin Credentials</h3>
            <p>Change the username and password used to sign in to this CMS.</p>
          </div>
        </div>
        <form id="password-form" class="field-grid">
          <div class="field">
            <label>New Username</label>
            <input type="text" id="sec-username" value="admin" required />
          </div>
          <div class="field">
            <label>Current Password</label>
            <input type="password" id="sec-current" required />
          </div>
          <div class="field field--full">
            <label>New Password (min 6 characters)</label>
            <input type="password" id="sec-new" minlength="6" required />
          </div>
          <div class="field field--full">
            <button type="submit" class="btn btn-primary" style="align-self:flex-start;">Update Admin Credentials</button>
          </div>
        </form>
      </div>`;

    document.getElementById('password-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        await api('/api/auth/change-password', {
          method: 'POST',
          body: JSON.stringify({
            newUsername: document.getElementById('sec-username').value,
            currentPassword: document.getElementById('sec-current').value,
            newPassword: document.getElementById('sec-new').value,
          }),
        });
        document.getElementById('sec-current').value = '';
        document.getElementById('sec-new').value = '';
        showToast('Admin credentials updated successfully.');
      } catch (err) {
        showToast(err.message, true);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Deep Path Setter & Common Event Binding
     ------------------------------------------------------------------------ */
  function setByPath(obj, pathStr, value) {
    const parts = pathStr.split('.');
    let cursor = obj;
    for (let i = 0; i < parts.length - 1; i++) {
      const key = /^\d+$/.test(parts[i]) ? Number(parts[i]) : parts[i];
      cursor = cursor[key];
    }
    const last = /^\d+$/.test(parts[parts.length - 1]) ? Number(parts[parts.length - 1]) : parts[parts.length - 1];
    cursor[last] = value;
  }

  function getByPath(obj, pathStr) {
    return pathStr.split('.').reduce((acc, part) => acc[/^\d+$/.test(part) ? Number(part) : part], obj);
  }

  function bindCommonEvents() {
    workspace.querySelectorAll('[data-path]').forEach((input) => {
      const eventName = input.tagName === 'SELECT' ? 'change' : 'input';
      input.addEventListener(eventName, () => {
        setByPath(state, input.dataset.path, input.value);
        markDirty();
        if (input.dataset.rerender === '1') renderTab();
      });
    });

    workspace.querySelectorAll('[data-move]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [arrPath, idxStr, dirStr] = btn.dataset.move.split(':');
        const arr = getByPath(state, arrPath);
        if (Array.isArray(arr)) moveItem(arr, Number(idxStr), Number(dirStr));
      });
    });

    workspace.querySelectorAll('[data-delete]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [arrPath, idxStr] = btn.dataset.delete.split(':');
        const arr = getByPath(state, arrPath);
        if (Array.isArray(arr)) {
          arr.splice(Number(idxStr), 1);
          markDirty();
          renderTab();
        }
      });
    });

    workspace.querySelectorAll('[data-upload-for]').forEach((fileInput) => {
      fileInput.addEventListener('change', async () => {
        const file = fileInput.files?.[0];
        if (!file) return;
        const bindAttr = fileInput.dataset.uploadFor;
        const match = bindAttr.match(/data-path="([^"]+)"/);
        if (!match) return;
        showToast('Uploading image...');
        try {
          const url = await uploadImageFile(file);
          setByPath(state, match[1], url);
          markDirty();
          renderTab();
          showToast('Image uploaded! Click "Save & Publish" to apply.');
        } catch (err) {
          showToast(err.message, true);
        }
      });
    });

    workspace.querySelectorAll('[data-clear-for]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const match = btn.dataset.clearFor.match(/data-path="([^"]+)"/);
        if (!match) return;
        setByPath(state, match[1], '');
        markDirty();
        renderTab();
      });
    });
  }

  /* ------------------------------------------------------------------------
     Auth & Lifecycle
     ------------------------------------------------------------------------ */
  async function loadDashboard() {
    state = await api('/api/content', { method: 'GET' });
    loginScreen.hidden = true;
    cmsShell.hidden = false;
    clearDirty();
    renderTab();
  }

  document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const errEl = document.getElementById('login-error');
    const submitBtn = document.getElementById('login-submit');
    errEl.hidden = true;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Signing in...';

    try {
      await api('/api/login', {
        method: 'POST',
        body: JSON.stringify({
          username: document.getElementById('login-username').value,
          password: document.getElementById('login-password').value,
        }),
      });
      await loadDashboard();
      showToast('Signed in to Rytm CMS');
    } catch (err) {
      errEl.textContent = err.message;
      errEl.hidden = false;
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Sign In to CMS';
    }
  });

  document.getElementById('sidebar-nav').addEventListener('click', (e) => {
    const tabBtn = e.target.closest('.side-tab');
    if (!tabBtn) return;
    activeTab = tabBtn.dataset.tab;
    renderTab();
  });

  document.getElementById('save-btn').addEventListener('click', async () => {
    const saveBtn = document.getElementById('save-btn');
    saveBtn.disabled = true;
    saveBtn.textContent = 'Publishing...';
    try {
      await api('/api/content', {
        method: 'PUT',
        body: JSON.stringify(state),
      });
      clearDirty();
      showToast('All changes saved and published live!');
    } catch (err) {
      showToast(err.message, true);
    } finally {
      saveBtn.disabled = false;
      saveBtn.textContent = 'Save & Publish';
    }
  });

  document.getElementById('reload-btn').addEventListener('click', async () => {
    if (isDirty && !window.confirm('Discard all unsaved edits and reload published content?')) return;
    await loadDashboard();
    showToast('Reloaded published content.');
  });

  document.getElementById('logout-btn').addEventListener('click', async () => {
    await api('/api/logout', { method: 'POST' });
    cmsShell.hidden = true;
    loginScreen.hidden = false;
    document.getElementById('login-password').value = '';
    showToast('Signed out');
  });

  window.addEventListener('beforeunload', (e) => {
    if (isDirty) {
      e.preventDefault();
      e.returnValue = '';
    }
  });

  // Check existing session on load
  (async () => {
    try {
      const auth = await api('/api/auth/status', { method: 'GET' });
      if (auth.authenticated) {
        await loadDashboard();
      }
    } catch {
      // Remain on login screen
    }
  })();
})();
