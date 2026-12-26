/* ==========================================================================
   Roasts & Tea Origins Explorer (Persistent Tabs + GPU scaleX + SVG Radar)
   ========================================================================== */

import { state } from './state.js';
import { byId, $$, escapeHtml } from './dom.js';

let originTabsBuilt = false;

export function buildOriginTabsOnce() {
  const tabsEl = byId('origin-tabs');
  if (!tabsEl || !state.cafe || !Array.isArray(state.cafe.origins) || originTabsBuilt) return;

  tabsEl.innerHTML = state.cafe.origins
    .map((origin) => {
      const isActive = origin.id === state.activeOriginTab;
      return `
        <button
          type="button"
          id="origin-tab-${escapeHtml(origin.id)}"
          class="cultivar-tab ${isActive ? 'is-active' : ''}"
          role="tab"
          aria-selected="${isActive ? 'true' : 'false'}"
          tabindex="${isActive ? '0' : '-1'}"
          aria-controls="origin-panel"
          data-origin-tab="${escapeHtml(origin.id)}"
        >
          <span class="cultivar-tab-name">${escapeHtml(origin.name)}</span>
          <span class="cultivar-tab-jp">${escapeHtml(origin.sublabel)} · ${escapeHtml(origin.tagline)}</span>
        </button>`;
    })
    .join('');

  originTabsBuilt = true;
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
  const poly = byId('origin-radar-polygon');
  if (!poly || !ratings) return;

  const cx = 90;
  const cy = 90;
  const maxR = 64;
  const clampR = (val) => Math.max(10, Math.min(maxR, (Number(val || 0) / 5) * maxR));

  const topY = (cy - clampR(ratings.body)).toFixed(1);
  const rightX = (cx + clampR(ratings.sweetness)).toFixed(1);
  const bottomY = (cy + clampR(ratings.aroma)).toFixed(1);
  const leftX = (cx - clampR(ratings.acidity)).toFixed(1);

  const pathD = `M ${cx} ${topY} L ${rightX} ${cy} L ${cx} ${bottomY} L ${leftX} ${cy} Z`;
  poly.setAttribute('d', pathD);
  poly.style.d = `path("${pathD}")`;
}

export function renderOrigins() {
  if (!state.cafe || !Array.isArray(state.cafe.origins)) return;
  if (!originTabsBuilt) buildOriginTabsOnce();

  const tabsEl = byId('origin-tabs');
  if (tabsEl) {
    $$('[data-origin-tab]', tabsEl).forEach((btn) => {
      const isActive = btn.dataset.originTab === state.activeOriginTab;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      btn.tabIndex = isActive ? 0 : -1;
    });
  }

  const active =
    state.cafe.origins.find((o) => o.id === state.activeOriginTab) || state.cafe.origins[0];
  if (!active) return;

  const panelEl = byId('origin-panel');
  if (panelEl) panelEl.setAttribute('aria-labelledby', `origin-tab-${active.id}`);

  const badgeEl = byId('origin-prep-badge');
  if (badgeEl) {
    badgeEl.className = `pastel-badge badge-${active.badgeToken || 'matcha'}`;
    badgeEl.textContent = active.recommendedPrep;
  }

  const nameEl = byId('origin-name');
  if (nameEl) nameEl.textContent = active.name;

  const subEl = byId('origin-sublabel');
  if (subEl) subEl.textContent = active.sublabel;

  const tagEl = byId('origin-tagline');
  if (tagEl) tagEl.textContent = `“${active.tagline}”`;

  const regionEl = byId('origin-region');
  if (regionEl) regionEl.textContent = active.origin;

  const harvestEl = byId('origin-harvest');
  if (harvestEl) harvestEl.textContent = active.harvest;

  const processEl = byId('origin-process');
  if (processEl) processEl.textContent = active.process;

  const exprEl = byId('origin-expression');
  if (exprEl) exprEl.textContent = active.recommendedPrep;

  const summaryEl = byId('origin-summary');
  if (summaryEl) summaryEl.textContent = active.summary;

  const notesEl = byId('origin-notes');
  if (notesEl) {
    notesEl.innerHTML = (active.notes || [])
      .map((note) => `<span class="tasting-pill">${escapeHtml(note)}</span>`)
      .join('');
  }

  updateSensoryBar('body', active.ratings.body);
  updateSensoryBar('sweetness', active.ratings.sweetness);
  updateSensoryBar('aroma', active.ratings.aroma);
  updateSensoryBar('acidity', active.ratings.acidity);
  updateRadarPolygon(active.ratings);

  const matchingCount = state.menu
    ? state.menu.items.filter((item) => item.origin === active.id).length
    : 0;
  const filterBtn = byId('origin-filter-btn');
  if (filterBtn) {
    filterBtn.dataset.filterByOrigin = active.id;
    filterBtn.textContent = `View Menu Items with ${active.name} (${matchingCount})`;
  }
}

export function bindOriginEvents() {
  const tabsEl = byId('origin-tabs');
  if (tabsEl) {
    tabsEl.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-origin-tab]');
      if (!btn) return;
      state.activeOriginTab = btn.dataset.originTab;
      renderOrigins();
    });
  }

  const filterBtn = byId('origin-filter-btn');
  if (filterBtn) {
    filterBtn.addEventListener('click', () => {
      const originId = filterBtn.dataset.filterByOrigin;
      if (!originId) return;
      window.location.href = `./menu.html?origin=${encodeURIComponent(originId)}`;
    });
  }
}
