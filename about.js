(() => {
  'use strict';

  const { escapeHtml, setTextByPath, hydrateHeaderAndFooter, initSubpageChrome } = window.RytmCommon;

  const DEFAULT_ABOUT_PAGE = {
    eyebrow: 'About Us',
    title: 'Compassion, Dignity & Community Mental Health',
    subtitle:
      'Initiated by IQRAA International Hospital and Research Centre, Rytm Health Foundation brings rights-based mental health care closer to every individual, family, and community.',
    storyEyebrow: 'Who We Are',
    storyTitle: 'Rooted in Community, Guided by Clinical Excellence',
    storyParagraph1:
      'Rythm is a comprehensive mental health programme initiated by IQRAA International Hospital and Research Centre. It brings together community mental health, campus mental health, liaison psychiatry, and orphanage mental health programmes to support vulnerable populations.',
    storyParagraph2:
      'Through 18 community psychiatry clinics, over 630 home visits, tele-mental health consultations, and trained local volunteer networks, Rytm bridges the gap between hospital psychiatry and everyday community life.',
    storyImage: 'assets/community-outreach.jpg',
    visionTitle: 'Our Vision',
    visionText:
      'Equitable, stigma-free, rights-based mental health care accessible to every individual and family.',
    missionTitle: 'Our Mission',
    missionText:
      'Deliver integrated clinical, community, campus, and home-based psychiatric care while advancing psychosocial rehabilitation and evidence-led research.',
    coreTeamEyebrow: 'Leadership & Governance',
    coreTeamTitle: 'Core Team',
    executiveDirector: {
      badge: 'Executive Director',
      name: 'Dr. P. C. Anwer',
      role: 'Executive Director',
      institution: 'IQRAA International Hospital & Research Centre · Rytm Health Foundation',
      photo: 'assets/team-1.jpg',
      quote:
        'True healing begins when clinical excellence meets human dignity right at the doorstep of every community.',
      bio: 'Dr. P. C. Anwer provides visionary leadership for Rytm Health Foundation and IQRAA International Hospital and Research Centre, championing accessible, compassionate, and sustainable community healthcare initiatives.',
    },
    panelEyebrow: 'Core & Advisory Panel',
    panelTitle: 'Panel Members',
    panelSubtitle:
      "Multidisciplinary clinicians, educators, and healthcare leaders guiding Rytm's programmes, ethics, and research.",
    panelMembers: [],
  };

  function renderAboutPage(about) {
    const a = { ...DEFAULT_ABOUT_PAGE, ...(about || {}) };
    const ed = { ...DEFAULT_ABOUT_PAGE.executiveDirector, ...(a.executiveDirector || {}) };

    setTextByPath('[data-cms="aboutPage.eyebrow"]', a.eyebrow);
    setTextByPath('[data-cms="aboutPage.title"]', a.title);
    setTextByPath('[data-cms="aboutPage.subtitle"]', a.subtitle);
    setTextByPath('[data-cms="aboutPage.storyEyebrow"]', a.storyEyebrow);
    setTextByPath('[data-cms="aboutPage.storyTitle"]', a.storyTitle);
    setTextByPath('[data-cms="aboutPage.storyParagraph1"]', a.storyParagraph1);
    setTextByPath('[data-cms="aboutPage.storyParagraph2"]', a.storyParagraph2);
    setTextByPath('[data-cms="aboutPage.visionTitle"]', a.visionTitle);
    setTextByPath('[data-cms="aboutPage.visionText"]', a.visionText);
    setTextByPath('[data-cms="aboutPage.missionTitle"]', a.missionTitle);
    setTextByPath('[data-cms="aboutPage.missionText"]', a.missionText);
    setTextByPath('[data-cms="aboutPage.coreTeamEyebrow"]', a.coreTeamEyebrow);
    setTextByPath('[data-cms="aboutPage.coreTeamTitle"]', a.coreTeamTitle);

    const storyImg = document.getElementById('about-story-img');
    if (storyImg && a.storyImage) storyImg.src = a.storyImage;

    // Executive Director
    setTextByPath('[data-cms="aboutPage.executiveDirector.badge"]', ed.badge || 'Executive Director');
    setTextByPath('[data-cms="aboutPage.executiveDirector.name"]', ed.name);
    setTextByPath('[data-cms="aboutPage.executiveDirector.role"]', ed.role);
    setTextByPath('[data-cms="aboutPage.executiveDirector.institution"]', ed.institution);
    setTextByPath('[data-cms="aboutPage.executiveDirector.quote"]', ed.quote);
    setTextByPath('[data-cms="aboutPage.executiveDirector.bio"]', ed.bio);

    const quoteWrap = document.getElementById('director-quote-wrap');
    if (quoteWrap) quoteWrap.hidden = !String(ed.quote || '').trim();

    const edPhoto = document.getElementById('director-photo');
    if (edPhoto && ed.photo) {
      edPhoto.src = ed.photo;
      edPhoto.alt = `${ed.name} — ${ed.role || 'Executive Director'}`;
    }

    // Panel Members
    setTextByPath('[data-cms="aboutPage.panelEyebrow"]', a.panelEyebrow);
    setTextByPath('[data-cms="aboutPage.panelTitle"]', a.panelTitle);
    setTextByPath('[data-cms="aboutPage.panelSubtitle"]', a.panelSubtitle);

    const panelGrid = document.getElementById('about-panel-grid');
    const members = Array.isArray(a.panelMembers) ? a.panelMembers : [];
    const panelSection = document.getElementById('panel-members');

    if (panelGrid) {
      if (!members.length) {
        if (panelSection) panelSection.hidden = true;
      } else {
        if (panelSection) panelSection.hidden = false;
        panelGrid.innerHTML = members
          .map(
            (m, idx) => `
            <article class="panel-card reveal" data-reveal="fade-up" data-delay="${Math.min(240, idx * 80)}">
              <div class="panel-photo-wrap">
                <img src="${escapeHtml(m.photo || 'assets/team-1.jpg')}" alt="${escapeHtml(m.name)}" loading="lazy" />
              </div>
              <div class="panel-card-body">
                <h3 class="panel-card-name">${escapeHtml(m.name)}</h3>
                ${m.role ? `<p class="panel-card-role">${escapeHtml(m.role)}</p>` : ''}
                ${m.credentials ? `<p class="panel-card-creds">${escapeHtml(m.credentials)}</p>` : ''}
                ${m.bio ? `<p class="panel-card-bio">${escapeHtml(m.bio)}</p>` : ''}
              </div>
            </article>`
          )
          .join('');
      }
    }
  }

  async function boot() {
    let data = {};
    try {
      const res = await fetch('/api/content', { cache: 'no-store' });
      if (res.ok) data = await res.json();
    } catch {
      // use defaults
    }

    hydrateHeaderAndFooter(data, { isSubpage: true, currentPath: '/about' });
    renderAboutPage(data.aboutPage);
    initSubpageChrome();
  }

  boot();
})();
