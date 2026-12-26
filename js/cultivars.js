/* ==========================================================================
   Uji Single-Cultivar Explorer (Persistent Tabs + GPU scaleX Bars + SVG Radar)
   ========================================================================== */

import { state } from './state.js';
import { byId, $$, escapeHtml, capitalize, scrollToSection, showToast } from './dom.js';
import { clearDietaryTags, syncMenuCategoryTabs, renderMenuGrid } from './menu.js';

let cultivarTabsBuilt = false;

export function buildCultivarTabsOnce() {
  const tabsEl = byId('cultivar-tabs');
  if (!tabsEl || !state.cafe || !Array.isArray(state.cafe.cultivars) || cultivarTabsBuilt) return;

  tabsEl.innerHTML = state.cafe.cultivars
    .map((cultivar) => {
      const isActive = cultivar.id === state.activeCultivarTab;
      return `
        <button
          type="button"
          id="cultivar-tab-${escapeHtml(cultivar.id)}"
          class="cultivar-tab ${isActive ? 'is-active' : ''}"
          role="tab"
          aria-selected="${isActive ? 'true' : 'false'}"
          tabindex="${isActive ? '0' : '-1'}"
          aria-controls="cultivar-panel"
          data-cultivar-tab="${escapeHtml(cultivar.id)}"
        >
          <span class="cultivar-tab-name">${escapeHtml(cultivar.name)}</span>
          <span class="cultivar-tab-jp" lang="ja">${escapeHtml(cultivar.japanese)} · ${escapeHtml(cultivar.translation)}</span>
        </button>`;
    })
    .join('');

  cultivarTabsBuilt = true;
}

function updateSensoryBar(key, value) {
  const scoreEl = byId(`sensory-score-${key}`);
  const trackEl = byId(`sensory-track-${key}`);
  const fillEl = byId(`sensory-fill-${key}`);
  const ratio = Math.max(0.08, Math.min(1, Number(value || 0) / 5));

  if (scoreEl) scoreEl.textContent = `${Number(value || 0).toFixed(1)} / 5.0`;
  if (trackEl) trackEl.setAttribute('aria-valuenow', String(value));
  if (fillEl) fillEl.style.transform = `scaleX(${ratio.toFixed(3)})`;
}

function updateRadarPolygon(ratings) {
  const poly = byId('cultivar-radar-polygon');
  if (!poly || !ratings) return;

  const cx = 90;
  const cy = 90;
  const maxR = 64;
  const clampR = (val) => Math.max(10, Math.min(maxR, (Number(val || 0) / 5) * maxR));

  // Axes: Top = Umami, Right = Sweetness, Bottom = Creaminess/Body, Left = Crispness (Astringency)
  const topY = (cy - clampR(ratings.umami)).toFixed(1);
  const rightX = (cx + clampR(ratings.sweetness)).toFixed(1);
  const bottomY = (cy + clampR(ratings.creaminess)).toFixed(1);
  const leftX = (cx - clampR(ratings.astringency)).toFixed(1);

  const pathD = `M ${cx} ${topY} L ${rightX} ${cy} L ${cx} ${bottomY} L ${leftX} ${cy} Z`;
  poly.setAttribute('d', pathD);
  poly.style.d = `path("${pathD}")`;
}

export function renderCultivars() {
  if (!state.cafe || !Array.isArray(state.cafe.cultivars)) return;
  if (!cultivarTabsBuilt) buildCultivarTabsOnce();

  const tabsEl = byId('cultivar-tabs');
  if (tabsEl) {
    $$('[data-cultivar-tab]', tabsEl).forEach((btn) => {
      const isActive = btn.dataset.cultivarTab === state.activeCultivarTab;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      btn.tabIndex = isActive ? 0 : -1;
    });
  }

  const active =
    state.cafe.cultivars.find((c) => c.id === state.activeCultivarTab) || state.cafe.cultivars[0];
  if (!active) return;

  const panelEl = byId('cultivar-panel');
  if (panelEl) panelEl.setAttribute('aria-labelledby', `cultivar-tab-${active.id}`);

  const badgeEl = byId('cultivar-prep-badge');
  if (badgeEl) {
    badgeEl.className = `pastel-badge badge-${active.badgeToken || 'matcha'}`;
    badgeEl.textContent = active.recommendedPrep;
  }

  const nameEl = byId('cultivar-name');
  if (nameEl) nameEl.textContent = active.name;

  const jpEl = byId('cultivar-jp');
  if (jpEl) jpEl.textContent = active.japanese;

  const meaningEl = byId('cultivar-meaning');
  if (meaningEl) meaningEl.textContent = `“${active.translation}”`;

  const originEl = byId('cultivar-origin');
  if (originEl) originEl.textContent = active.origin;

  const harvestEl = byId('cultivar-harvest');
  if (harvestEl) harvestEl.textContent = active.harvest;

  const shadingEl = byId('cultivar-shading');
  if (shadingEl) shadingEl.textContent = active.shading;

  const exprEl = byId('cultivar-expression');
  if (exprEl) exprEl.textContent = active.recommendedPrep;

  const summaryEl = byId('cultivar-summary');
  if (summaryEl) summaryEl.textContent = active.summary;

  const notesEl = byId('cultivar-notes');
  if (notesEl) {
    notesEl.innerHTML = (active.notes || [])
      .map((note) => `<span class="tasting-pill">${escapeHtml(note)}</span>`)
      .join('');
  }

  // Smoothly animate GPU scaleX bars & SVG radar polygon on persistent DOM nodes
  updateSensoryBar('umami', active.ratings.umami);
  updateSensoryBar('sweetness', active.ratings.sweetness);
  updateSensoryBar('creaminess', active.ratings.creaminess);
  updateSensoryBar('astringency', active.ratings.astringency);
  updateRadarPolygon(active.ratings);

  const matchingCount = state.menu
    ? state.menu.items.filter((item) => item.cultivar === active.id).length
    : 0;
  const filterBtn = byId('cultivar-filter-btn');
  if (filterBtn) {
    filterBtn.dataset.filterByCultivar = active.id;
    filterBtn.textContent = `Filter Menu by ${active.name} (${matchingCount})`;
  }
}

export function bindCultivarEvents() {
  const tabsEl = byId('cultivar-tabs');
  if (tabsEl) {
    tabsEl.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-cultivar-tab]');
      if (!btn) return;
      state.activeCultivarTab = btn.dataset.cultivarTab;
      renderCultivars();
    });
  }

  const filterBtn = byId('cultivar-filter-btn');
  if (filterBtn) {
    filterBtn.addEventListener('click', () => {
      const cultivarId = filterBtn.dataset.filterByCultivar;
      if (!cultivarId) return;
      if (byId('menu-grid')) {
        state.activeCategory = 'all';
        clearDietaryTags();
        state.activeCultivarFilter = cultivarId;
        syncMenuCategoryTabs();
        renderMenuGrid();
        scrollToSection('#menu');
        showToast(`Filtered menu to ${capitalize(cultivarId)} offerings`);
      } else {
        window.location.href = `./menu.html?cultivar=${encodeURIComponent(cultivarId)}`;
      }
    });
  }
}
