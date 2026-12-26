/* ==========================================================================
   Central Application State, Storage Helpers & Lazy Data Loader
   ========================================================================== */

export const STORAGE_KEYS = {
  bag: 'asagiri_tasting_bag_v1',
  seatRequest: 'asagiri_seat_requests_v1',
  harvestEmail: 'asagiri_harvest_letter_v1'
};

export const MAX_ITEM_QTY = 12;

export const state = {
  cafe: null,
  menu: null,
  activeCategory: 'all',
  activeTags: new Set(),
  activeCultivarFilter: null,
  activeCultivarTab: 'samidori',
  activeRitual: 'usucha',
  bag: [],
  customizer: {
    item: null,
    editingSignature: null,
    openedFromBag: false,
    temp: 'hot',
    milk: 'oat',
    sweetness: 'unsweetened',
    cultivarUpgrade: 'house-samidori',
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
      const fallback = mod.ASAGIRI_FALLBACK_DATA || mod.default;
      if (fallback && fallback.cafe && fallback.menu) {
        return { cafe: fallback.cafe, menu: fallback.menu };
      }
    } catch {
      // Fallback module unavailable
    }
    throw fetchErr;
  }
}
