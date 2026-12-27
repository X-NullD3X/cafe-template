/* ==========================================================================
   Brand, Hero, Craft Pillars & Interactive Menu (Persistent Tabs + Thumbnails)
   ========================================================================== */

import { state } from './state.js';
import { byId, $$, escapeHtml, formatPrice, capitalize } from './dom.js';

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

export function renderFavorites() {
  const grid = byId('favorites-grid');
  if (!grid || !state.cafe || !state.menu) return;

  grid.innerHTML = (state.cafe.favorites || [])
    .map((id) => state.menu.items.find((item) => item.id === id))
    .filter(Boolean)
    .map(
      (item) => `
      <a class="favorite-card" href="./menu.html?category=${encodeURIComponent(item.category)}">
        <span class="favorite-media">
          <img
            src="${escapeHtml(item.image)}"
            alt=""
            width="960"
            height="720"
            loading="lazy"
            decoding="async"
          >
        </span>
        <span class="favorite-row">
          <span class="favorite-name">${escapeHtml(item.name)}</span>
          <span class="favorite-price tabular">${formatPrice(item.price)}</span>
        </span>
        <span class="favorite-note">${escapeHtml(item.subtitle || '')}</span>
      </a>`
    )
    .join('');
}

export function clearDietaryTags() {
  state.activeTags.clear();
  $$('[data-filter-tag]').forEach((btn) => {
    btn.setAttribute('aria-pressed', 'false');
  });
}

export function applyMenuQueryParams() {
  if (!state.menu) return;
  const params = new URLSearchParams(window.location.search);
  const categoryParam = params.get('category');
  const originParam = params.get('origin');

  if (categoryParam && state.menu.categories.some((c) => c.id === categoryParam)) {
    state.activeCategory = categoryParam;
    clearDietaryTags();
  }
  if (originParam && state.cafe?.origins?.some((o) => o.id === originParam)) {
    state.activeCategory = 'all';
    clearDietaryTags();
    state.activeOriginFilter = originParam;
  }
}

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
    if (state.activeOriginFilter && item.origin !== state.activeOriginFilter) {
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

function getOriginDisplayName(originId) {
  if (!originId || originId === 'none') return '';
  const match = state.cafe?.origins?.find((o) => o.id === originId);
  return match ? match.name : capitalize(originId.replace(/-/g, ' '));
}

export function renderMenuGrid() {
  const grid = byId('menu-grid');
  const emptyEl = byId('menu-empty');
  const countEl = byId('menu-count');
  const originChip = byId('active-origin-chip');
  const originChipLabel = byId('active-origin-chip-label');
  if (!grid || !state.menu) return;

  if (originChip && originChipLabel) {
    if (state.activeOriginFilter) {
      originChipLabel.textContent = `Origin: ${getOriginDisplayName(state.activeOriginFilter)}`;
      originChip.hidden = false;
    } else {
      originChip.hidden = true;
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
      const originLabel = getOriginDisplayName(item.origin);
      const originBadge = originLabel
        ? `<span class="tasting-pill tasting-pill-cultivar">${escapeHtml(originLabel)}</span>`
        : '';
      // Keep the card to two pills: origin + one note, or two notes
      const notesHtml = (item.tastingNotes || [])
        .slice(0, originBadge ? 1 : 2)
        .map((note) => `<span class="tasting-pill">${escapeHtml(note)}</span>`)
        .join('');
      const actionLabel = item.customizable ? 'Customize' : '+ Add';
      const actionClass = item.customizable ? 'btn btn-soft btn-sm' : 'btn btn-secondary btn-sm';
      const thumbSrc = item.image || './assets/menu/spanish-latte.webp';

      return `
        <article class="menu-card" data-item-id="${escapeHtml(item.id)}">
          <div class="menu-card-media">
            <img
              src="${escapeHtml(thumbSrc)}"
              alt="${escapeHtml(item.name)}"
              width="960"
              height="720"
              loading="lazy"
              decoding="async"
            >
            <span class="pastel-badge menu-card-badge ${escapeHtml(badgeClass)}">${escapeHtml(item.badge)}</span>
          </div>

          <div class="menu-card-body">
            <div class="menu-card-header">
              <h3 class="menu-card-title">${escapeHtml(item.name)}</h3>
              <span class="menu-card-price tabular">${formatPrice(item.price)}</span>
            </div>
            <p class="serving-meta">${escapeHtml(item.servingNote)}</p>

            <p class="menu-card-desc">${escapeHtml(item.description)}</p>

            <div class="tasting-notes">
              ${originBadge}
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
          </div>
        </article>`;
    })
    .join('');
}

export function resetMenuFilters() {
  state.activeCategory = 'all';
  state.activeOriginFilter = null;
  clearDietaryTags();
  syncMenuCategoryTabs();
  renderMenuGrid();
}

export function bindMenuEvents({ onCustomize, onQuickAdd }) {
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

  const originChip = byId('active-origin-chip');
  if (originChip) {
    originChip.addEventListener('click', () => {
      state.activeOriginFilter = null;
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
