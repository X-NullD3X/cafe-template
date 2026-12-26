/* ==========================================================================
   Brand, Hero, Craft Pillars & Interactive Menu (Persistent Tabs + Thumbnails)
   ========================================================================== */

import { state } from './state.js';
import { byId, $$, escapeHtml, formatPrice, capitalize, scrollToSection } from './dom.js';

let categoryTabsBuilt = false;

export function renderBrandAndHero() {
  if (!state.cafe) return;
  const { brand, assets } = state.cafe;

  const announcementEl = byId('announcement-text');
  if (announcementEl && brand.announcement) announcementEl.textContent = brand.announcement;

  const eyebrowEl = byId('hero-eyebrow');
  if (eyebrowEl && brand.heroEyebrow) eyebrowEl.textContent = brand.heroEyebrow;

  const descEl = byId('hero-description');
  if (descEl && brand.heroDescription) descEl.textContent = brand.heroDescription;

  const heroImg = byId('hero-image');
  if (heroImg && assets && assets.hero) heroImg.src = assets.hero;

  if (brand.featuredPour) {
    const labelEl = byId('pour-label');
    const titleEl = byId('pour-title');
    const notesEl = byId('pour-notes');
    if (labelEl) labelEl.textContent = brand.featuredPour.label;
    if (titleEl) titleEl.textContent = brand.featuredPour.title;
    if (notesEl) notesEl.textContent = brand.featuredPour.notes;
  }

  const statsEl = byId('hero-stats');
  if (statsEl && Array.isArray(brand.heroStats)) {
    statsEl.innerHTML = brand.heroStats
      .map(
        (stat) => `
        <div class="hero-stat">
          <dt>${escapeHtml(stat.label)}</dt>
          <dd class="tabular">${escapeHtml(stat.value)}</dd>
        </div>`
      )
      .join('');
  }

  const footerTagline = byId('footer-tagline');
  if (footerTagline && brand.tagline) footerTagline.textContent = brand.tagline;

  const footerYear = byId('footer-year');
  if (footerYear) footerYear.textContent = String(new Date().getFullYear());
}

export function renderPillars() {
  const grid = byId('pillars-grid');
  if (!grid || !state.cafe || !Array.isArray(state.cafe.pillars)) return;

  grid.innerHTML = state.cafe.pillars
    .map((pillar) => {
      const href = pillar.filterCategory
        ? `./menu.html?category=${encodeURIComponent(pillar.filterCategory)}`
        : pillar.targetPage || './visit.html';
      return `
      <article class="pillar-card">
        <div class="pillar-media">
          <img
            src="${escapeHtml(pillar.image)}"
            alt="${escapeHtml(pillar.imageAlt)}"
            width="800"
            height="600"
            loading="lazy"
            decoding="async"
          >
        </div>
        <div class="pillar-body">
          <span class="pillar-subtitle">${escapeHtml(pillar.subtitle)}</span>
          <h3 class="pillar-title">${escapeHtml(pillar.title)}</h3>
          <p class="pillar-desc">${escapeHtml(pillar.description)}</p>
          <a class="pillar-link" href="${escapeHtml(href)}">
            <span>${escapeHtml(pillar.actionLabel)}</span>
            <span class="pillar-link-arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </article>`;
    })
    .join('');
}

export function applyMenuQueryParams() {
  if (!state.menu) return;
  const params = new URLSearchParams(window.location.search);
  const categoryParam = params.get('category');
  const cultivarParam = params.get('cultivar');

  if (categoryParam && state.menu.categories.some((c) => c.id === categoryParam)) {
    state.activeCategory = categoryParam;
    clearDietaryTags();
  }
  if (cultivarParam && state.cafe?.cultivars?.some((c) => c.id === cultivarParam)) {
    state.activeCategory = 'all';
    clearDietaryTags();
    state.activeCultivarFilter = cultivarParam;
  }
}

/* Build category tab DOM once, then update attributes in-place so focus is never lost */
export function buildMenuCategoriesOnce() {
  const container = byId('menu-category-tabs');
  if (!container || !state.menu || categoryTabsBuilt) return;

  container.innerHTML = state.menu.categories
    .map((cat) => {
      const isActive = cat.id === state.activeCategory;
      return `
        <button
          type="button"
          id="menu-tab-${escapeHtml(cat.id)}"
          class="category-tab ${isActive ? 'is-active' : ''}"
          role="tab"
          aria-selected="${isActive ? 'true' : 'false'}"
          tabindex="${isActive ? '0' : '-1'}"
          aria-controls="menu-grid"
          data-category="${escapeHtml(cat.id)}"
        >
          ${escapeHtml(cat.label)}
        </button>`;
    })
    .join('');

  categoryTabsBuilt = true;
  syncCategoryScrollFade();
}

export function syncMenuCategoryTabs() {
  const container = byId('menu-category-tabs');
  const grid = byId('menu-grid');
  if (!container) return;

  if (!categoryTabsBuilt) {
    buildMenuCategoriesOnce();
  }

  $$('[data-category]', container).forEach((btn) => {
    const isActive = btn.dataset.category === state.activeCategory;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    btn.tabIndex = isActive ? 0 : -1;
  });

  if (grid) {
    grid.setAttribute('aria-labelledby', `menu-tab-${state.activeCategory}`);
  }
}

export function syncCategoryScrollFade() {
  const wrap = byId('category-tabs-wrap');
  if (!wrap) return;
  const maxScroll = wrap.scrollWidth - wrap.clientWidth;
  if (maxScroll <= 2) {
    wrap.classList.remove('can-scroll-left', 'can-scroll-right');
    return;
  }
  wrap.classList.toggle('can-scroll-left', wrap.scrollLeft > 4);
  wrap.classList.toggle('can-scroll-right', wrap.scrollLeft < maxScroll - 4);
}

export function getFilteredMenuItems() {
  if (!state.menu) return [];
  return state.menu.items.filter((item) => {
    if (state.activeCategory !== 'all' && item.category !== state.activeCategory) {
      return false;
    }
    if (state.activeCultivarFilter && item.cultivar !== state.activeCultivarFilter) {
      return false;
    }
    for (const tag of state.activeTags) {
      if (!Array.isArray(item.tags) || !item.tags.includes(tag)) {
        return false;
      }
    }
    return true;
  });
}

export function renderMenuGrid() {
  const grid = byId('menu-grid');
  const emptyEl = byId('menu-empty');
  const countEl = byId('menu-count');
  const cultivarChip = byId('active-cultivar-chip');
  const cultivarChipLabel = byId('active-cultivar-chip-label');
  if (!grid || !state.menu) return;

  if (cultivarChip && cultivarChipLabel) {
    if (state.activeCultivarFilter) {
      const matched = state.cafe?.cultivars?.find((c) => c.id === state.activeCultivarFilter);
      cultivarChipLabel.textContent = `Cultivar: ${matched ? matched.name : capitalize(state.activeCultivarFilter)}`;
      cultivarChip.hidden = false;
    } else {
      cultivarChip.hidden = true;
    }
  }

  const items = getFilteredMenuItems();

  if (countEl) {
    const noun = items.length === 1 ? 'offering' : 'offerings';
    countEl.textContent = `Showing ${items.length} ${noun}`;
  }

  if (items.length === 0) {
    grid.innerHTML = '';
    if (emptyEl) emptyEl.hidden = false;
    return;
  }

  if (emptyEl) emptyEl.hidden = true;

  grid.innerHTML = items
    .map((item) => {
      const badgeClass = `badge-${item.badgeToken || 'matcha'}`;
      const cultivarBadge =
        item.cultivar && item.cultivar !== 'none'
          ? `<span class="tasting-pill tasting-pill-cultivar">${escapeHtml(capitalize(item.cultivar))} Cultivar</span>`
          : '';
      const notesHtml = (item.tastingNotes || [])
        .map((note) => `<span class="tasting-pill">${escapeHtml(note)}</span>`)
        .join('');
      const actionLabel = item.customizable ? 'Customize' : '+ Add';
      const actionClass = item.customizable ? 'btn btn-soft btn-sm' : 'btn btn-secondary btn-sm';
      const thumbSrc = item.image || './assets/thumbs/ceremonial-usucha.svg';

      return `
        <article class="menu-card" data-item-id="${escapeHtml(item.id)}">
          <div class="menu-card-top-row">
            <div class="menu-card-thumb">
              <img
                src="${escapeHtml(thumbSrc)}"
                alt="${escapeHtml(item.name)}"
                width="160"
                height="120"
                loading="lazy"
                decoding="async"
              >
            </div>
            <div class="menu-card-head-col">
              <div class="menu-card-meta">
                <span class="pastel-badge ${escapeHtml(badgeClass)}">${escapeHtml(item.badge)}</span>
                <span class="serving-meta">${escapeHtml(item.servingNote)}</span>
              </div>
              <div class="menu-card-header">
                <div>
                  <h3 class="menu-card-title">${escapeHtml(item.name)}</h3>
                  <p class="menu-card-jp" lang="ja">${escapeHtml(item.japanese)}</p>
                </div>
                <span class="menu-card-price tabular">${formatPrice(item.price)}</span>
              </div>
            </div>
          </div>

          <p class="menu-card-desc">${escapeHtml(item.description)}</p>

          <div class="tasting-notes">
            ${cultivarBadge}
            ${notesHtml}
          </div>

          <div class="menu-card-footer">
            <p class="pairing-note">Pairs with: <strong>${escapeHtml(item.pairing)}</strong></p>
            <button
              type="button"
              class="${actionClass}"
              data-menu-action="${item.customizable ? 'customize' : 'quick-add'}"
              data-item-id="${escapeHtml(item.id)}"
            >
              ${actionLabel}
            </button>
          </div>
        </article>`;
    })
    .join('');
}

export function clearDietaryTags() {
  state.activeTags.clear();
  $$('[data-filter-tag]').forEach((btn) => {
    btn.setAttribute('aria-pressed', 'false');
  });
}

export function resetMenuFilters() {
  state.activeCategory = 'all';
  state.activeCultivarFilter = null;
  clearDietaryTags();
  syncMenuCategoryTabs();
  renderMenuGrid();
}

export function bindMenuEvents({ onCustomize, onQuickAdd }) {
  const pillarsGrid = byId('pillars-grid');
  if (pillarsGrid) {
    pillarsGrid.addEventListener('click', (event) => {
      const btn = event.target.closest('.pillar-link');
      if (!btn) return;
      const target = btn.dataset.target;
      const filterCat = btn.dataset.filterCategory;

      if (filterCat) {
        state.activeCategory = filterCat;
        state.activeCultivarFilter = null;
        // Clear active dietary tags so Craft Pillar links never hit an accidentally empty menu
        clearDietaryTags();
        syncMenuCategoryTabs();
        renderMenuGrid();
      }
      if (target) {
        scrollToSection(target);
      }
    });
  }

  const tabsEl = byId('menu-category-tabs');
  if (tabsEl) {
    tabsEl.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-category]');
      if (!btn) return;
      state.activeCategory = btn.dataset.category;
      syncMenuCategoryTabs();
      renderMenuGrid();
    });
  }

  const wrap = byId('category-tabs-wrap');
  if (wrap) {
    wrap.addEventListener('scroll', syncCategoryScrollFade, { passive: true });
    window.addEventListener('resize', syncCategoryScrollFade, { passive: true });
  }

  $$('[data-filter-tag]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tag = btn.dataset.filterTag;
      if (!tag) return;
      if (state.activeTags.has(tag)) {
        state.activeTags.delete(tag);
        btn.setAttribute('aria-pressed', 'false');
      } else {
        state.activeTags.add(tag);
        btn.setAttribute('aria-pressed', 'true');
      }
      renderMenuGrid();
    });
  });

  const cultivarChip = byId('active-cultivar-chip');
  if (cultivarChip) {
    cultivarChip.addEventListener('click', () => {
      state.activeCultivarFilter = null;
      renderMenuGrid();
    });
  }

  const resetBtn = byId('reset-menu-filters-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', resetMenuFilters);
  }

  const menuGrid = byId('menu-grid');
  if (menuGrid) {
    menuGrid.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-menu-action]');
      if (!btn) return;
      const { menuAction, itemId } = btn.dataset;
      if (menuAction === 'customize' && onCustomize) {
        onCustomize(itemId, btn);
      } else if (menuAction === 'quick-add' && onQuickAdd) {
        onQuickAdd(itemId);
      }
    });
  }
}
