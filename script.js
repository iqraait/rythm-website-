(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     Curated Built-in Line Icon Library (shared with Admin CMS)
     ------------------------------------------------------------------------ */
  const ICON_SVGS = {
    'heart-care': `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6.5-4.35-8.5-8.5A5.25 5.25 0 0 1 12 6.8a5.25 5.25 0 0 1 8.5 5.7C18.5 16.65 12 21 12 21z"/><path d="M9.5 12.5h5"/><path d="M12 10v5"/></svg>`,
    'globe': `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8"/><path d="M3.6 15h16.8"/><path d="M12 3a14.5 14.5 0 0 0 0 18"/><path d="M12 3a14.5 14.5 0 0 1 0 18"/></svg>`,
    'award': `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8.5" r="5"/><path d="M8.8 12.6L7.5 21l4.5-2.3L16.5 21l-1.3-8.4"/></svg>`,
    'book': `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H10a3 3 0 0 1 3 3v14a2 2 0 0 0-2-2H4.5A2.5 2.5 0 0 1 2 15.5v-10z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H14a3 3 0 0 0-3 3v14a2 2 0 0 1 2-2h6.5a2.5 2.5 0 0 0 2.5-2.5v-10z"/></svg>`,
    'document': `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><polyline points="14 3 14 8 19 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="13" y2="17"/></svg>`,
    'id-card': `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="11.5" r="2"/><path d="M6.5 16c.6-1.2 1.5-1.8 2.5-1.8s1.9.6 2.5 1.8"/><line x1="14" y1="10" x2="18" y2="10"/><line x1="14" y1="13.5" x2="17.5" y2="13.5"/></svg>`,
    'users': `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    'home': `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/><path d="M9 21v-6h6v6"/></svg>`,
    'stethoscope': `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg>`,
    'shield': `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
    'compass': `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    'sparkles': `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 3v4"/><path d="M21 5h-4"/></svg>`,
  };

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

  const safeHref = (url) => {
    const trimmed = String(url || '#').trim();
    if (/^(https?:\/\/|mailto:|tel:|#|\/)/i.test(trimmed)) return trimmed;
    return '#';
  };

  /* ------------------------------------------------------------------------
     Fallback Content (used if opened offline without Node API)
     ------------------------------------------------------------------------ */
  const FALLBACK_CONTENT = {
    brand: {
      name: 'RYTM',
      subtitle: 'Health Foundation',
      logoUrl: '',
      navLinks: [
        { label: 'About Rythm', href: '#about' },
        { label: 'Our Programmes', href: '#programmes' },
        { label: 'Team', href: '#team' },
        { label: 'Sharing Learning', href: '#milestones' },
        { label: 'Access to Support', href: '#services' },
        { label: 'Careers', href: '/careers' },
      ],
    },
    hero: {
      slides: [
        {
          image: 'assets/hero-1.jpg',
          alt: 'Community healthcare workers speaking warmly outdoors',
          headlineStart: 'Transforming',
          headlineAccent: 'Lives through Rythm',
          subtitle: 'Rytm: Where Compassion Meets Action for Integrated Care & Anti-Gravity Wellness!',
        },
        {
          image: 'assets/hero-3.jpg',
          alt: 'Outreach professionals walking along a green pathway',
          headlineStart: 'Care That Reaches',
          headlineAccent: 'Every Doorstep',
          subtitle: 'Delivering rights-based community mental health services across outpatient clinics, homes, and campuses.',
        },
        {
          image: 'assets/hero-2.jpg',
          alt: 'Supportive outdoor community wellness gathering',
          headlineStart: 'Building Resilient',
          headlineAccent: 'Communities Together',
          subtitle: 'An initiative of IQRAA International Hospital and Research Centre grounded in dignity, autonomy, and inclusion.',
        },
      ],
    },
    about: {
      eyebrow: 'The Programme',
      title: 'About Rythm',
      description:
        'Rythm is a comprehensive mental health programme initiated by IQRAA International Hospital and Research Centre. It brings together community mental health, campus mental health, liaison psychiatry and orphanage mental health programmes to support vulnerable populations.',
    },
    community: {
      eyebrow: 'Care Closer to Community',
      title: 'Rythm Community Mental Health Program',
      description:
        'The programme aims to deliver quality mental health services at community level through outpatient units, home visits, community volunteer participation and telehealth services. Its rights-based approach values autonomy, confidentiality and the active participation of people and their families in recovery.',
      accordionTitle: 'More about the approach',
      accordionBody:
        "Guided by community psychiatry principles, multidisciplinary teams partner with local volunteers, primary caregivers, and families to reduce barriers to care. Services integrate structured home follow-ups, confidential tele-consultations, psychosocial rehabilitation, and dignity-centered recovery plans tailored to each individual's social context.",
      image: 'assets/community-outreach.jpg',
      imageAlt: 'Community healthcare worker conducting a warm home visit',
    },
    services: {
      heading: 'Services (What We Do)',
      items: [
        { title: 'Connected Support', description: 'What we provide', icon: 'heart-care', customIconUrl: '', link: '#programmes' },
        { title: 'Across Settings', description: 'Programmes and integrated care', icon: 'globe', customIconUrl: '', link: '#across-settings' },
        { title: 'Programme Milestones', description: 'Achievements of the Rythm Project', icon: 'award', customIconUrl: '', link: '#milestones' },
        { title: 'Evidence and Learning', description: 'Publications & Conferences', icon: 'book', customIconUrl: '', link: '#milestones' },
        { title: 'Sharing Learning', description: 'Research & Publications', icon: 'document', customIconUrl: '', link: '#milestones' },
        { title: 'Access to Support', description: 'Disability card and Disability pension documentation', icon: 'id-card', customIconUrl: '', link: '#footer' },
      ],
    },
    acrossSettings: {
      eyebrow: 'Across Settings',
      title: 'Programmes and integrated care',
      items: [
        {
          title: 'Campus mental health program',
          description:
            'Educational initiatives and interactive workshops for college students offer practical coping strategies, encourage open discussion and work to reduce stigma around seeking help. Psychiatrists, psychologists and social workers lead the workshops.',
          image: 'assets/hero-2.jpg',
          linkText: 'Read more',
          linkUrl: '#milestones',
        },
        {
          title: 'Orphanage Mental Health Program',
          description:
            'Dedicated compassionate mental health care, emotional wellbeing support, regular psychiatric screenings, and caregiver guidance tailored for children and adolescents living in residential orphanages and care homes.',
          image: 'assets/hero-3.jpg',
          linkText: 'Read more',
          linkUrl: '#milestones',
        },
        {
          title: 'Liaison psychiatry',
          description:
            'Psychiatric care within general medical settings connects physical and mental health care. In collaboration with medical professionals, it supports assessment, diagnosis and management of mental health conditions alongside physical-health challenges.',
          image: 'assets/community-outreach.jpg',
          linkText: 'Read more',
          linkUrl: '#milestones',
        },
      ],
    },
    milestones: {
      eyebrow: 'Programme Milestones',
      title: 'Achievements of the Rythm Project',
      description:
        'Rythm regularly analyses its services and shares findings through research and publications. Its work includes expanding access to community care and contributing insights to the wider mental health community.',
      statsBackgroundImage: 'assets/hero-1.jpg',
      cards: [
        {
          title: 'Conference',
          description:
            'A poster presented at a global scientific conference: "Community Psychiatry Clinic\'s Impact on Dementia Care: Insight from the Rythm Community Mental Health Care Program".',
          badge: 'In press',
          linkText: 'View Publication',
          linkUrl: 'https://doi.org/10.13140/RG.2.2.28022.61762',
          image: 'assets/hero-2.jpg',
        },
        {
          title: 'Clinics growth',
          description:
            'Rythm operates 18 community psychiatry clinics across different geographical areas in Kerala and Tamil Nadu, providing comprehensive community-based mental health services, including counselling for patients and families, medication management, telemedicine, and psychosocial rehabilitation.',
          badge: '18 Clinics',
          linkText: 'Explore Clinics',
          linkUrl: '#programmes',
          image: 'assets/hero-1.jpg',
        },
        {
          title: 'Home visits',
          description:
            'The programme conducted 630 home visits in collaboration with community organisations. Its clinics serve geographical areas including Kozhikode, Wayanad and Gudalur.',
          badge: '630+ Visits',
          linkText: 'Community Reach',
          linkUrl: '#programmes',
          image: 'assets/community-outreach.jpg',
        },
      ],
      stats: [
        { value: '18', label: 'community mental health clinics in total' },
        { value: '630 +', label: 'home visits conducted' },
        { value: '1018', label: 'Total Beneficiaries' },
      ],
    },
    team: {
      eyebrow: 'Team Members',
      title: 'Meet our Team',
      members: [
        { name: 'Dr. Ashraf P. K.', role: 'Programme Director & Senior Psychiatrist', photo: 'assets/team-1.jpg' },
        { name: 'Dr. Fathima N.', role: 'Lead Clinical Psychologist', photo: 'assets/team-2.jpg' },
        { name: 'Dr. Arjun Menon', role: 'Liaison & Campus Psychiatry Lead', photo: 'assets/team-4.jpg' },
        { name: 'Ramees K.', role: 'Psychiatric Social Worker', photo: 'assets/team-5.jpg' },
        { name: 'Meera Nair', role: 'Community Mental Health Coordinator', photo: 'assets/team-3.jpg' },
      ],
    },
    gallery: {
      eyebrow: 'Moments in Care',
      title: 'Community Gallery',
      images: [
        { src: 'assets/hero-1.jpg', caption: 'Community Veranda Consultation — Kozhikode' },
        { src: 'assets/community-outreach.jpg', caption: 'Home-Based Continuity of Care Visit' },
        { src: 'assets/hero-3.jpg', caption: 'Outreach Team Field Visits — Wayanad' },
        { src: 'assets/hero-2.jpg', caption: 'Outdoor Wellness & Family Support Circle' },
      ],
    },
    footer: {
      tagline:
        'An initiative of IQRAA International Hospital and Research Centre dedicated to accessible, rights-based mental health care.',
      phone: '+91 495 237 9100',
      email: 'care@rytmhealth.org',
      copyrightLeft: '© 2026 Rytm Health Foundation. All rights reserved.',
      copyrightRight: 'IQRAA International Hospital & Research Centre',
      socials: [
        { name: 'LinkedIn', url: 'https://linkedin.com' },
        { name: 'Instagram', url: 'https://instagram.com' },
        { name: 'Facebook', url: 'https://facebook.com' },
        { name: 'YouTube', url: 'https://youtube.com' },
      ],
    },
  };

  /* ------------------------------------------------------------------------
     CMS Hydration
     ------------------------------------------------------------------------ */
  function setTextByPath(selector, text) {
    document.querySelectorAll(selector).forEach((el) => {
      el.textContent = text ?? '';
    });
  }

  function renderAllContent(data) {
    // 1. Brand & Navigation
    const brand = data.brand || FALLBACK_CONTENT.brand;
    setTextByPath('[data-cms="brand.name"]', brand.name);
    setTextByPath('[data-cms="brand.subtitleFlat"]', brand.subtitle);
    const headerSub = document.querySelector('[data-cms="brand.subtitle"]');
    if (headerSub) {
      const words = String(brand.subtitle || 'Health Foundation').trim().split(/\s+/);
      headerSub.innerHTML = words.length > 1
        ? `${escapeHtml(words[0])}<br />${escapeHtml(words.slice(1).join(' '))}`
        : escapeHtml(brand.subtitle);
    }

    if (brand.logoUrl) {
      document.querySelectorAll('[data-cms-logo-slot], [data-cms-footer-logo-slot]').forEach((slot) => {
        slot.innerHTML = `<img src="${escapeHtml(brand.logoUrl)}" alt="${escapeHtml(brand.name)} logo" />`;
      });
    }

    const navLinks = Array.isArray(brand.navLinks) && brand.navLinks.length ? brand.navLinks : FALLBACK_CONTENT.brand.navLinks;
    const navList = document.getElementById('cms-nav-list');
    const footerLinks = document.getElementById('cms-footer-links');
    if (navList) {
      navList.innerHTML = navLinks
        .map((n) => `<li><a href="${escapeHtml(safeHref(n.href))}" class="nav-link">${escapeHtml(n.label)}</a></li>`)
        .join('');
    }
    if (footerLinks) {
      footerLinks.innerHTML = navLinks
        .map((n) => `<li><a href="${escapeHtml(safeHref(n.href))}">${escapeHtml(n.label)}</a></li>`)
        .join('');
    }

    // 2. Hero Slides
    const slides = data.hero?.slides?.length ? data.hero.slides : FALLBACK_CONTENT.hero.slides;
    const heroSlidesEl = document.getElementById('cms-hero-slides');
    const heroDotsEl = document.getElementById('cms-hero-dots');
    if (heroSlidesEl) {
      heroSlidesEl.innerHTML = slides
        .map(
          (s, idx) => `
          <div class="hero-slide ${idx === 0 ? 'is-active' : ''}" data-slide="${idx}" aria-hidden="${idx !== 0}">
            <img src="${escapeHtml(s.image)}" alt="${escapeHtml(s.alt || s.headlineStart)}" class="hero-image" />
          </div>`
        )
        .join('');
    }
    if (heroDotsEl) {
      heroDotsEl.innerHTML = slides
        .map(
          (_, idx) => `
          <button type="button" class="hero-dot ${idx === 0 ? 'is-active' : ''}" data-hero-dot="${idx}" role="tab" aria-selected="${idx === 0}" aria-label="Slide ${idx + 1}"></button>`
        )
        .join('');
    }

    // 3. About
    const about = data.about || FALLBACK_CONTENT.about;
    setTextByPath('[data-cms="about.eyebrow"]', about.eyebrow);
    setTextByPath('[data-cms="about.title"]', about.title);
    setTextByPath('[data-cms="about.description"]', about.description);

    // 4. Community Feature (Attachment 2 UI)
    const comm = data.community || FALLBACK_CONTENT.community;
    setTextByPath('[data-cms="community.eyebrow"]', comm.eyebrow);
    setTextByPath('[data-cms="community.title"]', comm.title);
    setTextByPath('[data-cms="community.description"]', comm.description);
    setTextByPath('[data-cms="community.accordionTitle"]', comm.accordionTitle);
    setTextByPath('[data-cms="community.accordionBody"]', comm.accordionBody);
    const commImg = document.getElementById('cms-community-image');
    if (commImg && comm.image) {
      commImg.src = comm.image;
      commImg.alt = comm.imageAlt || comm.title;
    }

    // 5. Services (Attachment 1 UI — Scrollable + Auto-scroll)
    const services = data.services || FALLBACK_CONTENT.services;
    setTextByPath('[data-cms="services.heading"]', services.heading);
    const servicesTrack = document.getElementById('cms-services-track');
    const serviceItems = services.items?.length ? services.items : FALLBACK_CONTENT.services.items;
    if (servicesTrack) {
      servicesTrack.innerHTML = serviceItems
        .map((item) => {
          const iconHtml = item.customIconUrl
            ? `<img src="${escapeHtml(item.customIconUrl)}" alt="" />`
            : ICON_SVGS[item.icon] || ICON_SVGS['heart-care'];
          return `
            <article class="service-slide-card">
              <div class="service-circle-icon" aria-hidden="true">${iconHtml}</div>
              <h3 class="service-slide-title">${escapeHtml(item.title)}</h3>
              <p class="service-slide-desc">${escapeHtml(item.description)}</p>
              <a href="${escapeHtml(safeHref(item.link))}" class="service-slide-link">
                Learn More <span class="arrow-ne" aria-hidden="true">↗</span>
              </a>
            </article>`;
        })
        .join('');
    }

    // 6. Across Settings (Attachment 5 UI — Auto-scroll + Scrollable)
    const settings = data.acrossSettings || FALLBACK_CONTENT.acrossSettings;
    setTextByPath('[data-cms="acrossSettings.eyebrow"]', settings.eyebrow);
    setTextByPath('[data-cms="acrossSettings.title"]', settings.title);
    const settingsItems = settings.items?.length ? settings.items : FALLBACK_CONTENT.acrossSettings.items;
    const settingsTrack = document.getElementById('cms-settings-track');
    const settingsNumbers = document.getElementById('settings-numbers');
    if (settingsTrack) {
      settingsTrack.innerHTML = settingsItems
        .map(
          (p) => `
          <article class="settings-card">
            <div class="settings-card-media">
              <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" loading="lazy" />
            </div>
            <div class="settings-card-body">
              <h3 class="settings-card-badge">${escapeHtml(p.title)}</h3>
              <p class="settings-card-desc">${escapeHtml(p.description)}</p>
              <a href="${escapeHtml(safeHref(p.linkUrl))}" class="settings-card-link">
                ${escapeHtml(p.linkText || 'Read more')}
              </a>
            </div>
          </article>`
        )
        .join('');
    }
    if (settingsNumbers) {
      settingsNumbers.innerHTML = settingsItems
        .map(
          (_, idx) => `
          <button type="button" class="settings-num-btn ${idx === 0 ? 'is-active' : ''}" data-settings-index="${idx}" role="tab" aria-selected="${idx === 0}" aria-label="Programme ${idx + 1}">${idx + 1}</button>`
        )
        .join('');
    }

    // 7. Programme Milestones (Attachment 4 UI)
    const mile = data.milestones || FALLBACK_CONTENT.milestones;
    setTextByPath('[data-cms="milestones.eyebrow"]', mile.eyebrow);
    setTextByPath('[data-cms="milestones.title"]', mile.title);
    setTextByPath('[data-cms="milestones.description"]', mile.description);

    const mileCards = mile.cards?.length ? mile.cards : FALLBACK_CONTENT.milestones.cards;
    const mileCardsEl = document.getElementById('cms-milestones-cards');
    if (mileCardsEl) {
      mileCardsEl.innerHTML = mileCards
        .map((c, idx) => {
          const isExternal = /^https?:\/\//i.test(c.linkUrl || '');
          const linkAttrs = isExternal ? 'target="_blank" rel="noopener noreferrer"' : '';
          const linkLabel = c.linkText || (isExternal ? c.linkUrl : 'See Detail');
          return `
            <article class="milestone-card reveal" data-reveal="fade-up" data-delay="${idx * 100}">
              <div class="milestone-photo-box">
                <img src="${escapeHtml(c.image)}" alt="${escapeHtml(c.title)}" loading="lazy" />
              </div>
              <div class="milestone-float-panel">
                ${c.badge ? `<span class="milestone-badge">${escapeHtml(c.badge)}</span>` : ''}
                <h3 class="milestone-card-title">${escapeHtml(c.title)}</h3>
                <p class="milestone-card-desc">${escapeHtml(c.description)}</p>
                ${c.linkUrl
              ? `<a href="${escapeHtml(safeHref(c.linkUrl))}" class="milestone-card-link" ${linkAttrs}>
                        <span>${escapeHtml(linkLabel)}</span>
                        <span aria-hidden="true">${isExternal ? '↗' : '→'}</span>
                      </a>`
              : ''
            }
              </div>
            </article>`;
        })
        .join('');
    }

    const statsBg = document.getElementById('cms-stats-bg');
    if (statsBg && mile.statsBackgroundImage) {
      statsBg.style.backgroundImage = `url('${mile.statsBackgroundImage.replace(/'/g, "\\'")}')`;
    }

    const mileStats = mile.stats?.length ? mile.stats : FALLBACK_CONTENT.milestones.stats;
    const mileStatsEl = document.getElementById('cms-milestones-stats');
    if (mileStatsEl) {
      mileStatsEl.innerHTML = mileStats
        .map(
          (st) => `
          <div class="milestone-stat">
            <div class="milestone-stat-value" data-count-target="${escapeHtml(st.value)}">${escapeHtml(st.value)}</div>
            <p class="milestone-stat-label">${escapeHtml(st.label)}</p>
          </div>`
        )
        .join('');
    }

    // 8. Team Members (3 aligned cards at a time, auto-scroll)
    const team = data.team || FALLBACK_CONTENT.team;
    setTextByPath('[data-cms="team.eyebrow"]', team.eyebrow);
    setTextByPath('[data-cms="team.title"]', team.title);
    const members = team.members?.length ? team.members : FALLBACK_CONTENT.team.members;
    const teamTrack = document.getElementById('cms-team-track');
    if (teamTrack) {
      teamTrack.innerHTML = members
        .map(
          (m) => `
          <article class="team-card">
            <div class="team-photo-wrap">
              <img src="${escapeHtml(m.photo)}" alt="${escapeHtml(m.name)}" class="team-photo" loading="lazy" />
            </div>
            <div class="team-meta">
              <h3 class="team-name">${escapeHtml(m.name)}</h3>
              <p class="team-role">${escapeHtml(m.role)}</p>
            </div>
          </article>`
        )
        .join('');
    }

    // 9. Image Gallery (Auto-scrolling seamless marquee before footer)
    const gallery = data.gallery || FALLBACK_CONTENT.gallery;
    setTextByPath('[data-cms="gallery.eyebrow"]', gallery.eyebrow);
    setTextByPath('[data-cms="gallery.title"]', gallery.title);
    const galleryImgs = gallery.images?.length ? gallery.images : FALLBACK_CONTENT.gallery.images;
    const galleryTrack = document.getElementById('cms-gallery-track');
    if (galleryTrack) {
      // Duplicate list cleanly so 0 -> -50% marquee loops seamlessly regardless of image count
      const minSet = galleryImgs.length < 4 ? [...galleryImgs, ...galleryImgs] : galleryImgs;
      const combined = [...minSet, ...minSet];
      galleryTrack.innerHTML = combined
        .map(
          (g) => `
          <figure class="gallery-item">
            <img src="${escapeHtml(g.src)}" alt="${escapeHtml(g.caption || 'Rytm Health Foundation community moment')}" loading="lazy" />
            ${g.caption ? `<figcaption class="gallery-caption">${escapeHtml(g.caption)}</figcaption>` : ''}
          </figure>`
        )
        .join('');
      const durationSec = Math.max(24, minSet.length * 7);
      galleryTrack.style.animationDuration = `${durationSec}s`;
    }

    // 10. Footer
    const footer = data.footer || FALLBACK_CONTENT.footer;
    setTextByPath('[data-cms="footer.tagline"]', footer.tagline);
    setTextByPath('[data-cms="footer.copyrightLeft"]', footer.copyrightLeft);
    setTextByPath('[data-cms="footer.copyrightRight"]', footer.copyrightRight);

    const phoneEl = document.getElementById('cms-footer-phone');
    if (phoneEl) {
      phoneEl.textContent = footer.phone || '';
      phoneEl.href = `tel:${String(footer.phone || '').replace(/[^+\d]/g, '')}`;
    }
    const emailEl = document.getElementById('cms-footer-email');
    if (emailEl) {
      emailEl.textContent = footer.email || '';
      emailEl.href = `mailto:${footer.email || ''}`;
    }

    const socialsEl = document.getElementById('cms-footer-socials');
    const socials = footer.socials?.length ? footer.socials : FALLBACK_CONTENT.footer.socials;
    if (socialsEl) {
      socialsEl.innerHTML = socials
        .map((s) => {
          const key = String(s.name || '').toLowerCase().trim();
          const icon = SOCIAL_SVGS[key] || SOCIAL_SVGS.default;
          return `
            <li>
              <a href="${escapeHtml(safeHref(s.url))}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(s.name)}">
                ${icon}
                <span>${escapeHtml(s.name)}</span>
              </a>
            </li>`;
        })
        .join('');
    }

    return { slides, serviceItems, settingsItems, members };
  }

  /* ------------------------------------------------------------------------
     Silky Eased Scrolling Utilities (Vertical Section & Horizontal Carousel)
     ------------------------------------------------------------------------ */
  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  function smoothScrollToY(targetY, duration = 820) {
    if (prefersReducedMotion) {
      window.scrollTo(0, targetY);
      return;
    }
    const startY = window.scrollY;
    const distance = targetY - startY;
    if (Math.abs(distance) < 2) return;

    const startTime = performance.now();
    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      window.scrollTo(0, startY + distance * easeInOutCubic(progress));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function smoothScrollLeft(el, targetLeft, duration = 680) {
    if (!el) return;
    if (prefersReducedMotion) {
      el.scrollLeft = targetLeft;
      return;
    }
    const startLeft = el.scrollLeft;
    const distance = targetLeft - startLeft;
    if (Math.abs(distance) < 2) return;

    const prevSnap = el.style.scrollSnapType;
    const prevBehavior = el.style.scrollBehavior;
    el.style.scrollSnapType = 'none';
    el.style.scrollBehavior = 'auto';

    const startTime = performance.now();
    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      el.scrollLeft = startLeft + distance * easeInOutCubic(progress);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.scrollLeft = targetLeft;
        el.style.scrollSnapType = prevSnap;
        el.style.scrollBehavior = prevBehavior;
      }
    };
    requestAnimationFrame(step);
  }

  function initSmoothSectionScrolling() {
    const header = document.querySelector('.site-header');
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      const headerOffset = header ? header.getBoundingClientRect().height : 78;
      const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset + 2);
      smoothScrollToY(top, 840);
      if (history.pushState) {
        history.pushState(null, '', href);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Interactive Controllers
     ------------------------------------------------------------------------ */
  function initHeaderAndScrollEffects() {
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
  }

  function initScrollReveals() {
    const revealEls = document.querySelectorAll('.reveal');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-inview'));
      return;
    }

    revealEls.forEach((el) => {
      const delay = el.getAttribute('data-delay');
      if (delay) el.style.transitionDelay = `${delay}ms`;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          if (entry.isIntersecting) {
            el.classList.add('is-inview');
            el.classList.remove('is-passed');
          } else {
            // Smooth fade-out effect as elements leave the viewport
            const rect = entry.boundingClientRect;
            if (rect.bottom < 80) {
              el.classList.remove('is-inview');
              el.classList.add('is-passed');
            } else {
              el.classList.remove('is-inview', 'is-passed');
            }
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  function initStatCounters() {
    const statEls = document.querySelectorAll('[data-count-target]');
    if (!statEls.length || prefersReducedMotion || !('IntersectionObserver' in window)) return;

    const animateValue = (el) => {
      const raw = el.getAttribute('data-count-target') || '';
      const match = raw.match(/(\d[\d,]*)/);
      if (!match) return;
      const numericTarget = parseInt(match[1].replace(/,/g, ''), 10);
      if (Number.isNaN(numericTarget)) return;
      const prefix = raw.slice(0, match.index);
      const suffix = raw.slice(match.index + match[1].length);

      const duration = 1200;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(numericTarget * eased);
        el.textContent = `${prefix}${current}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = raw;
      };
      requestAnimationFrame(tick);
    };

    const statsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !entry.target.dataset.counted) {
            entry.target.dataset.counted = '1';
            animateValue(entry.target);
          }
        });
      },
      { threshold: 0.45 }
    );

    statEls.forEach((el) => statsObserver.observe(el));
  }

  function initHeroCarousel(slideData) {
    const heroCarousel = document.querySelector('[data-hero-carousel]');
    if (!heroCarousel || !slideData.length) return;

    const slidesTrack = heroCarousel.querySelector('.hero-slides');
    const slides = Array.from(heroCarousel.querySelectorAll('.hero-slide'));
    const dots = Array.from(heroCarousel.querySelectorAll('[data-hero-dot]'));
    const prevBtn = heroCarousel.querySelector('[data-hero-prev]');
    const nextBtn = heroCarousel.querySelector('[data-hero-next]');
    const heroCopy = document.getElementById('hero-copy');
    const heroTitle = document.getElementById('hero-title');
    const heroSubtitle = document.getElementById('hero-subtitle');

    let currentIndex = 0;
    let autoplayTimer = null;

    const updateCopy = (idx, animate = true) => {
      const item = slideData[idx] || slideData[0];
      if (!heroTitle || !heroSubtitle || !item) return;

      const applyText = () => {
        heroTitle.innerHTML = `${escapeHtml(item.headlineStart || '')} <span class="hero-accent">${escapeHtml(item.headlineAccent || '')}</span>`;
        heroSubtitle.textContent = item.subtitle || '';
      };

      if (!animate || !heroCopy || prefersReducedMotion) {
        applyText();
        return;
      }

      heroCopy.classList.add('is-fading');
      setTimeout(() => {
        applyText();
        heroCopy.classList.remove('is-fading');
      }, 180);
    };

    const goToSlide = (nextIdx, animateCopy = true) => {
      const total = slides.length;
      currentIndex = (nextIdx + total) % total;

      if (slidesTrack) {
        slidesTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
      }

      slides.forEach((slide, idx) => {
        const active = idx === currentIndex;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', String(!active));
      });

      dots.forEach((dot, idx) => {
        const active = idx === currentIndex;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-selected', String(active));
      });

      updateCopy(currentIndex, animateCopy);
    };

    const stopAutoplay = () => {
      if (autoplayTimer) clearInterval(autoplayTimer);
      autoplayTimer = null;
    };

    const startAutoplay = () => {
      if (prefersReducedMotion || slides.length <= 1) return;
      stopAutoplay();
      autoplayTimer = setInterval(() => goToSlide(currentIndex + 1), 6200);
    };

    prevBtn?.addEventListener('click', () => {
      goToSlide(currentIndex - 1);
      startAutoplay();
    });

    nextBtn?.addEventListener('click', () => {
      goToSlide(currentIndex + 1);
      startAutoplay();
    });

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const target = Number(dot.getAttribute('data-hero-dot'));
        if (!Number.isNaN(target)) {
          goToSlide(target);
          startAutoplay();
        }
      });
    });

    heroCarousel.addEventListener('mouseenter', stopAutoplay);
    heroCarousel.addEventListener('mouseleave', startAutoplay);
    heroCarousel.addEventListener('focusin', stopAutoplay);
    heroCarousel.addEventListener('focusout', startAutoplay);

    let touchStartX = 0;
    heroCarousel.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    heroCarousel.addEventListener('touchend', (e) => {
      const delta = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(delta) > 45) {
        goToSlide(delta < 0 ? currentIndex + 1 : currentIndex - 1);
        startAutoplay();
      }
    }, { passive: true });

    updateCopy(0, false);
    startAutoplay();
  }

  function initAccordion() {
    const accordion = document.querySelector('[data-accordion]');
    if (!accordion) return;
    const trigger = accordion.querySelector('.accordion-trigger');
    const panel = accordion.querySelector('.accordion-panel');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        panel.style.maxHeight = `${panel.scrollHeight}px`;
        panel.style.opacity = '1';
        requestAnimationFrame(() => {
          panel.style.maxHeight = '0px';
          panel.style.opacity = '0';
        });
        trigger.setAttribute('aria-expanded', 'false');
        const onEnd = () => {
          if (trigger.getAttribute('aria-expanded') === 'false') {
            panel.hidden = true;
            panel.style.maxHeight = '';
            panel.style.opacity = '';
          }
          panel.removeEventListener('transitionend', onEnd);
        };
        panel.addEventListener('transitionend', onEnd);
      } else {
        panel.hidden = false;
        panel.style.maxHeight = '0px';
        panel.style.opacity = '0';
        requestAnimationFrame(() => {
          panel.style.maxHeight = `${panel.scrollHeight}px`;
          panel.style.opacity = '1';
        });
        trigger.setAttribute('aria-expanded', 'true');
        const onEnd = () => {
          if (trigger.getAttribute('aria-expanded') === 'true') {
            panel.style.maxHeight = 'none';
          }
          panel.removeEventListener('transitionend', onEnd);
        };
        panel.addEventListener('transitionend', onEnd);
      }
    });
  }

  /* Auto-scrolling Horizontal Card Track Helper (Services & Team) */
  function initAutoScrollTrack({ viewport, track, prevBtn, nextBtn, dotsContainer, cardSelector, intervalMs = 4200 }) {
    if (!viewport || !track) return;

    let timer = null;
    let isPaused = false;

    const getStep = () => {
      const card = track.querySelector(cardSelector);
      if (!card) return 300;
      const gap = parseFloat(window.getComputedStyle(track).columnGap || window.getComputedStyle(track).gap || '16');
      return card.getBoundingClientRect().width + gap;
    };

    const getMaxScroll = () => Math.max(0, viewport.scrollWidth - viewport.clientWidth);

    const buildDots = () => {
      if (!dotsContainer) return;
      const step = getStep();
      const maxScroll = getMaxScroll();
      const pages = maxScroll <= 4 ? 1 : Math.min(12, Math.ceil(maxScroll / step) + 1);
      if (pages <= 1) {
        dotsContainer.innerHTML = '';
        return;
      }
      dotsContainer.innerHTML = Array.from({ length: pages })
        .map((_, idx) => `<button type="button" class="services-dot ${idx === 0 ? 'is-active' : ''}" data-dot-idx="${idx}" aria-label="Scroll position ${idx + 1}"></button>`)
        .join('');

      dotsContainer.querySelectorAll('[data-dot-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-dot-idx'));
          viewport.scrollTo({ left: Math.min(getMaxScroll(), idx * getStep()), behavior: 'smooth' });
        });
      });
    };

    const syncUI = () => {
      const maxScroll = getMaxScroll();
      if (prevBtn) prevBtn.disabled = false;
      if (nextBtn) nextBtn.disabled = false;

      if (dotsContainer) {
        const step = getStep();
        const dots = Array.from(dotsContainer.querySelectorAll('.services-dot'));
        if (dots.length) {
          const activeIdx = maxScroll <= 2
            ? 0
            : Math.min(dots.length - 1, Math.round(viewport.scrollLeft / step));
          dots.forEach((d, i) => d.classList.toggle('is-active', i === activeIdx));
        }
      }
    };

    const scrollForward = () => {
      const maxScroll = getMaxScroll();
      if (maxScroll <= 4) return;
      if (viewport.scrollLeft >= maxScroll - 8) {
        smoothScrollLeft(viewport, 0, 760);
      } else {
        smoothScrollLeft(viewport, Math.min(maxScroll, viewport.scrollLeft + getStep()), 680);
      }
    };

    const scrollBackward = () => {
      const maxScroll = getMaxScroll();
      if (maxScroll <= 4) return;
      if (viewport.scrollLeft <= 8) {
        smoothScrollLeft(viewport, maxScroll, 760);
      } else {
        smoothScrollLeft(viewport, Math.max(0, viewport.scrollLeft - getStep()), 680);
      }
    };

    const startAuto = () => {
      if (prefersReducedMotion) return;
      stopAuto();
      timer = setInterval(() => {
        if (!isPaused) scrollForward();
      }, intervalMs);
    };

    const stopAuto = () => {
      if (timer) clearInterval(timer);
      timer = null;
    };

    prevBtn?.addEventListener('click', () => {
      scrollBackward();
      startAuto();
    });

    nextBtn?.addEventListener('click', () => {
      scrollForward();
      startAuto();
    });

    viewport.addEventListener('scroll', syncUI, { passive: true });
    viewport.addEventListener('mouseenter', () => { isPaused = true; });
    viewport.addEventListener('mouseleave', () => { isPaused = false; });
    viewport.addEventListener('touchstart', () => { isPaused = true; }, { passive: true });
    viewport.addEventListener('touchend', () => { isPaused = false; }, { passive: true });

    window.addEventListener('resize', () => {
      buildDots();
      syncUI();
    });

    buildDots();
    syncUI();
    startAuto();
  }

  /* Across Settings (Attachment 5) Auto-Scroll & Numbered Pager */
  function initAcrossSettingsCarousel() {
    const viewport = document.querySelector('[data-settings-viewport]');
    const track = document.querySelector('[data-settings-track]');
    const prevBtn = document.querySelector('[data-settings-prev]');
    const nextBtn = document.querySelector('[data-settings-next]');
    const numButtons = () => Array.from(document.querySelectorAll('[data-settings-index]'));
    if (!viewport || !track) return;

    let currentIdx = 0;
    let timer = null;
    let isPaused = false;

    const getCardStep = () => viewport.clientWidth;

    const totalCards = () => track.querySelectorAll('.settings-card').length;

    const setActiveNumber = (idx) => {
      currentIdx = idx;
      numButtons().forEach((btn, i) => {
        const active = i === idx;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });
    };

    const goToCard = (idx, animate = true) => {
      const total = totalCards();
      if (!total) return;
      const target = (idx + total) % total;
      setActiveNumber(target);
      const targetLeft = target * getCardStep();
      if (animate) {
        smoothScrollLeft(viewport, targetLeft, 720);
      } else {
        viewport.scrollLeft = targetLeft;
      }
    };

    const startAuto = () => {
      if (prefersReducedMotion || totalCards() <= 1) return;
      if (timer) clearInterval(timer);
      timer = setInterval(() => {
        if (!isPaused) goToCard(currentIdx + 1, true);
      }, 4800);
    };

    prevBtn?.addEventListener('click', () => {
      goToCard(currentIdx - 1, true);
      startAuto();
    });

    nextBtn?.addEventListener('click', () => {
      goToCard(currentIdx + 1, true);
      startAuto();
    });

    numButtons().forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = Number(btn.getAttribute('data-settings-index'));
        if (!Number.isNaN(target)) {
          goToCard(target, true);
          startAuto();
        }
      });
    });

    let scrollSyncTimeout;
    viewport.addEventListener('scroll', () => {
      clearTimeout(scrollSyncTimeout);
      scrollSyncTimeout = setTimeout(() => {
        const step = getCardStep();
        if (step > 0) {
          const idx = Math.min(totalCards() - 1, Math.max(0, Math.round(viewport.scrollLeft / step)));
          setActiveNumber(idx);
        }
      }, 120);
    }, { passive: true });

    const sectionEl = document.getElementById('across-settings');
    sectionEl?.addEventListener('mouseenter', () => { isPaused = true; });
    sectionEl?.addEventListener('mouseleave', () => { isPaused = false; });

    // Always begin cleanly on Programme 1 (Campus mental health program)
    goToCard(0, false);
    startAuto();
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  async function boot() {
    let content = FALLBACK_CONTENT;
    try {
      const res = await fetch('/api/content', { cache: 'no-store' });
      if (res.ok) {
        content = await res.json();
      }
    } catch {
      // Fall back cleanly if opened without API server
    }

    const { slides } = renderAllContent(content);

    initSmoothSectionScrolling();
    initHeaderAndScrollEffects();
    initHeroCarousel(slides);
    initAccordion();

    initAutoScrollTrack({
      viewport: document.querySelector('[data-services-viewport]'),
      track: document.querySelector('[data-services-track]'),
      prevBtn: document.querySelector('[data-services-prev]'),
      nextBtn: document.querySelector('[data-services-next]'),
      dotsContainer: document.getElementById('services-dots'),
      cardSelector: '.service-slide-card',
      intervalMs: 4200,
    });

    initAcrossSettingsCarousel();

    initAutoScrollTrack({
      viewport: document.querySelector('[data-team-viewport]'),
      track: document.querySelector('[data-team-track]'),
      prevBtn: document.querySelector('[data-team-prev]'),
      nextBtn: document.querySelector('[data-team-next]'),
      dotsContainer: null,
      cardSelector: '.team-card',
      intervalMs: 4400,
    });

    initScrollReveals();
    initStatCounters();
  }

  boot();
})();
