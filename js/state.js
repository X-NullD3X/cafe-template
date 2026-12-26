/* ==========================================================================
   Central Application State, Storage Helpers & Lazy Data Loader
   ========================================================================== */

export const STORAGE_KEYS = {
  bag: 'cafe_template_order_bag_v1',
  reservation: 'cafe_template_reservation_v1',
  newsletter: 'cafe_template_newsletter_v1'
};

export const MAX_ITEM_QTY = 12;

export const state = {
  cafe: null,
  menu: null,
  activeCategory: 'all',
  activeTags: new Set(),
  activeOriginFilter: null,
  activeOriginTab: 'bukidnon-highland',
  activeCraft: 'pourover',
  bag: [],
  customizer: {
    item: null,
    editingSignature: null,
    openedFromBag: false,
    temp: 'hot',
    milk: 'fresh',
    sweetness: 'less-sweet',
    originUpgrade: 'bukidnon-highland',
    qty: 1
  },
  lastModalFocus: null,
  lastDrawerFocus: null
};

export function safeStorageGet(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function safeStorageSet(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore private-mode or quota restriction
  }
}

export function safeStorageRemove(key) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore restriction
  }
}

/**
 * Fetches ./data/cafe.json and ./data/menu.json over HTTP.
 * Lazily imports ../data/fallback-data.js ONLY if fetch fails (e.g. offline/file://).
 */
export async function loadSiteData() {
  try {
    const [cafeRes, menuRes] = await Promise.all([
      fetch('./data/cafe.json', { cache: 'no-cache' }),
      fetch('./data/menu.json', { cache: 'no-cache' })
    ]);
    if (!cafeRes.ok || !menuRes.ok) {
      throw new Error(`HTTP ${cafeRes.status}/${menuRes.status}`);
    }
    const [cafe, menu] = await Promise.all([cafeRes.json(), menuRes.json()]);
    if (!cafe || !menu || !Array.isArray(menu.items)) {
      throw new Error('Malformed cafe or menu payload');
    }
    return { cafe, menu };
  } catch (fetchErr) {
    try {
      const mod = await import('../data/fallback-data.js');
      const fallback = mod.CAFE_FALLBACK_DATA || mod.default;
      if (fallback && fallback.cafe && fallback.menu) {
        return { cafe: fallback.cafe, menu: fallback.menu };
      }
    } catch {
      // Fallback module unavailable
    }
    throw fetchErr;
  }
}
