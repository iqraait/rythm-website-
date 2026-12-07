(() => {
  'use strict';

  const { escapeHtml, safeHref, setTextByPath, hydrateHeaderAndFooter, initSubpageChrome } = window.RytmCommon;

  let allPublications = [];
  let activeType = 'All';
  let searchQuery = '';

  function renderFeatured(items) {
    const section = document.getElementById('featured-pub-section');
    const container = document.getElementById('featured-pub-container');
    if (!section || !container) return;

    const featured = items.find((p) => p.featured) || items[0];
    if (!featured) {
      section.hidden = true;
      return;
    }

    section.hidden = false;
    const hasDoi = Boolean(featured.doiUrl && String(featured.doiUrl).trim());
    const hasPdf = Boolean(featured.pdfUrl && String(featured.pdfUrl).trim());

    container.innerHTML = `
      <article class="featured-pub-card reveal" data-reveal="scale-in">
        <div class="featured-pub-top">
          <span class="featured-pill featured-pill--highlight">Featured Research</span>
          ${featured.type ? `<span class="featured-pill featured-pill--outline">${escapeHtml(featured.type)}</span>` : ''}
          ${featured.year ? `<span class="featured-pill featured-pill--outline">${escapeHtml(featured.year)}</span>` : ''}
          ${featured.status ? `<span class="featured-pill featured-pill--outline">${escapeHtml(featured.status)}</span>` : ''}
        </div>
        <h2 class="featured-pub-title">${escapeHtml(featured.title)}</h2>
        <p class="featured-pub-meta">
          ${featured.authors ? `<strong>${escapeHtml(featured.authors)}</strong>` : ''}
          ${featured.authors && featured.venue ? ' · ' : ''}
          ${featured.venue ? `<span>${escapeHtml(featured.venue)}</span>` : ''}
        </p>
        ${featured.abstract ? `<p class="featured-pub-abstract">${escapeHtml(featured.abstract)}</p>` : ''}
        <div class="featured-pub-actions">
          ${
            hasDoi
              ? `<a href="${escapeHtml(safeHref(featured.doiUrl))}" target="_blank" rel="noopener noreferrer" class="pub-btn pub-btn--light">
                  <span>View Publication / DOI</span>
                  <span aria-hidden="true">↗</span>
                </a>`
              : ''
          }
          ${
            hasPdf
              ? `<a href="${escapeHtml(safeHref(featured.pdfUrl))}" target="_blank" rel="noopener noreferrer" class="pub-btn pub-btn--ghost-light">
                  <span>Download Full Paper (PDF)</span>
                  <span aria-hidden="true">↓</span>
                </a>`
              : ''
          }
        </div>
      </article>`;
  }

  function renderTypeFilters() {
    const el = document.getElementById('pub-filters');
    if (!el) return;

    const types = ['All', ...Array.from(new Set(allPublications.map((p) => p.type).filter(Boolean)))];
    if (types.length <= 2) {
      el.innerHTML = '';
      return;
    }

    el.innerHTML = types
      .map(
        (t) => `
        <button type="button" class="pub-filter-pill ${t === activeType ? 'is-active' : ''}" data-pub-type="${escapeHtml(t)}" role="tab" aria-selected="${t === activeType}">
          ${escapeHtml(t)}
        </button>`
      )
      .join('');

    el.querySelectorAll('[data-pub-type]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeType = btn.dataset.pubType;
        renderTypeFilters();
        renderArchiveGrid();
      });
    });
  }

  function renderArchiveGrid() {
    const grid = document.getElementById('pub-grid');
    if (!grid) return;

    const q = searchQuery.trim().toLowerCase();
    const filtered = allPublications.filter((p) => {
      const matchesType = activeType === 'All' || p.type === activeType;
      if (!matchesType) return false;
      if (!q) return true;
      const haystack = `${p.title || ''} ${p.authors || ''} ${p.venue || ''} ${p.abstract || ''} ${p.type || ''} ${p.year || ''}`.toLowerCase();
      return haystack.includes(q);
    });

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="pub-empty">
          <h3>No matching publications found</h3>
          <p>Try clearing the search filter or selecting "All" categories.</p>
        </div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((p) => {
        const hasDoi = Boolean(p.doiUrl && String(p.doiUrl).trim());
        const hasPdf = Boolean(p.pdfUrl && String(p.pdfUrl).trim());
        return `
          <article class="pub-card">
            <div class="pub-card-badges">
              ${p.type ? `<span class="pub-badge pub-badge--type">${escapeHtml(p.type)}</span>` : ''}
              ${p.year ? `<span class="pub-badge pub-badge--year">${escapeHtml(p.year)}</span>` : ''}
              ${p.status ? `<span class="pub-badge pub-badge--status">${escapeHtml(p.status)}</span>` : ''}
            </div>
            <h3 class="pub-card-title">${escapeHtml(p.title)}</h3>
            ${p.authors ? `<p class="pub-card-authors">${escapeHtml(p.authors)}</p>` : ''}
            ${p.venue ? `<p class="pub-card-venue">${escapeHtml(p.venue)}</p>` : ''}
            ${p.abstract ? `<p class="pub-card-abstract">${escapeHtml(p.abstract)}</p>` : ''}
            ${
              hasDoi || hasPdf
                ? `<div class="pub-card-actions">
                    ${
                      hasDoi
                        ? `<a href="${escapeHtml(safeHref(p.doiUrl))}" target="_blank" rel="noopener noreferrer" class="pub-btn pub-btn--forest">
                            <span>View DOI / Link</span>
                            <span aria-hidden="true">↗</span>
                          </a>`
                        : ''
                    }
                    ${
                      hasPdf
                        ? `<a href="${escapeHtml(safeHref(p.pdfUrl))}" target="_blank" rel="noopener noreferrer" class="pub-btn pub-btn--outline">
                            <span>Download PDF</span>
                            <span aria-hidden="true">↓</span>
                          </a>`
                        : ''
                    }
                  </div>`
                : ''
            }
          </article>`;
      })
      .join('');
  }

  async function boot() {
    let data = {};
    try {
      const res = await fetch('/api/content', { cache: 'no-store' });
      if (res.ok) data = await res.json();
    } catch {
      // keep defaults
    }

    hydrateHeaderAndFooter(data, { isSubpage: true, currentPath: '/research' });

    const r = data.research || {};
    setTextByPath('[data-cms="research.eyebrow"]', r.eyebrow || 'Evidence & Learning');
    setTextByPath('[data-cms="research.title"]', r.title || 'Research & Publications');
    setTextByPath('[data-cms="research.subtitle"]', r.subtitle || '');
    setTextByPath('[data-cms="research.archiveEyebrow"]', r.archiveEyebrow || 'Publications & Conferences');
    setTextByPath('[data-cms="research.archiveTitle"]', r.archiveTitle || 'Scientific Output & Field Learning');

    allPublications = Array.isArray(r.items) ? r.items : [];
    renderFeatured(allPublications);
    renderTypeFilters();
    renderArchiveGrid();

    document.getElementById('pub-search')?.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderArchiveGrid();
    });

    initSubpageChrome();
  }

  boot();
})();
