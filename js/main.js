/* ==========================================================================
   Asagiri Matcha House — Multi-Page Application Bootstrap, Nav & A11y
   Supports dedicated pages: index.html, menu.html, cultivars.html, ritual.html, visit.html
   ========================================================================== */

import { state, loadSiteData } from './state.js';
import {
  byId,
  $$,
  trapFocusInContainer,
  initToastControls,
  showDataErrorBanner,
  hideDataErrorBanner
} from './dom.js';
import { mountSharedOverlays } from './shell.js';
import {
  renderBrandAndHero,
  renderPillars,
  applyMenuQueryParams,
  buildMenuCategoriesOnce,
  syncMenuCategoryTabs,
  renderMenuGrid,
  bindMenuEvents
} from './menu.js';
import { buildCultivarTabsOnce, renderCultivars, bindCultivarEvents } from './cultivars.js';
import { renderRitual, bindRitualEvents } from './ritual.js';
import {
  configureCustomizerCallbacks,
  openCustomizer,
  closeCustomizer,
  isCustomizerOpen,
  bindCustomizerEvents
} from './customizer.js';
import {
  configureBagCallbacks,
  loadBagFromStorage,
  addOrUpdateBagEntry,
  quickAddItemToBag,
  openBagDrawer,
  closeBagDrawer,
  isBagOpen,
  bindBagEvents
} from './bag.js';
import { renderLocationAndStatus, initVisitForms } from './visit.js';

let eventsBound = false;

function setMobileNavOpen(open) {
  const mobileToggle = byId('mobile-menu-toggle');
  const mobileDrawer = byId('mobile-nav-drawer');
  if (!mobileToggle || !mobileDrawer) return;

  mobileToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  mobileToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  mobileDrawer.classList.toggle('is-open', open);
  mobileDrawer.setAttribute('aria-hidden', open ? 'false' : 'true');
  mobileDrawer.inert = !open;
}

function closeMobileNavIfOpen() {
  const mobileToggle = byId('mobile-menu-toggle');
  if (mobileToggle && mobileToggle.getAttribute('aria-expanded') === 'true') {
    setMobileNavOpen(false);
  }
}

function bindGlobalNavigationAndKeyboard() {
  const mobileToggle = byId('mobile-menu-toggle');
  const siteHeader = byId('site-header');

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileToggle.getAttribute('aria-expanded') === 'true';
      setMobileNavOpen(!isOpen);
    });
  }

  $$('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => setMobileNavOpen(false));
  });

  if (window.matchMedia) {
    const desktopMq = window.matchMedia('(min-width: 768px)');
    const handleDesktopChange = (e) => {
      if (e.matches) closeMobileNavIfOpen();
    };
    if (typeof desktopMq.addEventListener === 'function') {
      desktopMq.addEventListener('change', handleDesktopChange);
    } else if (typeof desktopMq.addListener === 'function') {
      desktopMq.addListener(handleDesktopChange);
    }
  }

  document.addEventListener('click', (event) => {
    if (!mobileToggle || mobileToggle.getAttribute('aria-expanded') !== 'true') return;
    if (siteHeader && !siteHeader.contains(event.target)) {
      setMobileNavOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    const modalOpen = isCustomizerOpen();
    const bagOpen = isBagOpen();

    if (event.key === 'Tab') {
      if (modalOpen) {
        trapFocusInContainer(byId('customizer-modal'), event);
        return;
      }
      if (bagOpen) {
        trapFocusInContainer(byId('bag-drawer'), event);
        return;
      }
    }

    if (event.key === 'Escape') {
      if (modalOpen) {
        closeCustomizer({
          restoreFocus: !state.customizer.openedFromBag,
          returnToBag: state.customizer.openedFromBag
        });
      } else if (bagOpen) {
        closeBagDrawer();
      } else if (mobileToggle && mobileToggle.getAttribute('aria-expanded') === 'true') {
        setMobileNavOpen(false);
        mobileToggle.focus();
      }
      return;
    }

    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft' || event.key === 'Home' || event.key === 'End') {
      const group = event.target.closest('[role="tablist"], [role="radiogroup"]');
      if (!group) return;
      const items = $$('[role="tab"], [role="radio"]', group).filter((el) => !el.disabled && !el.hidden);
      const currentIndex = items.indexOf(event.target);
      if (currentIndex === -1 || items.length < 2) return;

      event.preventDefault();
      let nextIndex = currentIndex;
      if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % items.length;
      else if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + items.length) % items.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = items.length - 1;

      const nextItem = items[nextIndex];
      nextItem.focus();
      nextItem.click();
    }
  });
}

async function bootstrap() {
  mountSharedOverlays();
  hideDataErrorBanner();
  initToastControls();

  configureCustomizerCallbacks({
    closeMobileNav: closeMobileNavIfOpen,
    closeBag: closeBagDrawer,
    reopenBag: () => openBagDrawer(),
    saveEntry: (entry, replacingSignature) => addOrUpdateBagEntry(entry, replacingSignature)
  });

  configureBagCallbacks({
    closeMobileNav: closeMobileNavIfOpen,
    closeCustomizer,
    editBagEntry: (entry, triggerBtn) => openCustomizer(entry.itemId, triggerBtn, entry)
  });

  try {
    const { cafe, menu } = await loadSiteData();
    state.cafe = cafe;
    state.menu = menu;

    // Shared brand metadata (announcement ribbon, footer year/tagline)
    renderBrandAndHero();

    // Page-specific renders (only run where elements exist on the current page)
    if (byId('pillars-grid')) {
      renderPillars();
    }
    if (byId('menu-grid')) {
      applyMenuQueryParams();
      buildMenuCategoriesOnce();
      syncMenuCategoryTabs();
      renderMenuGrid();
    }
    if (byId('cultivar-tabs')) {
      buildCultivarTabsOnce();
      renderCultivars();
    }
    if (byId('ritual-detail-panel')) {
      renderRitual();
    }
    if (byId('live-status-pill') || byId('visit-hours-list') || byId('footer-origin')) {
      renderLocationAndStatus();
    }

    // Shared Tasting Bag persistence across all pages
    loadBagFromStorage();

    if (!eventsBound) {
      eventsBound = true;
      if (byId('seat-request-form')) {
        initVisitForms();
      }
      if (byId('menu-grid') || byId('pillars-grid')) {
        bindMenuEvents({
          onCustomize: (itemId, btn) => openCustomizer(itemId, btn),
          onQuickAdd: (itemId) => quickAddItemToBag(itemId)
        });
      }
      if (byId('cultivar-tabs')) {
        bindCultivarEvents();
      }
      if (byId('ritual-detail-panel')) {
        bindRitualEvents();
      }
      bindCustomizerEvents();
      bindBagEvents();
      bindGlobalNavigationAndKeyboard();
    }
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Asagiri initialization error:', error);
    showDataErrorBanner('Could not load Asagiri cafe data. Please try again.');
  }
}

const retryBtn = byId('data-retry-btn');
if (retryBtn) {
  retryBtn.addEventListener('click', () => bootstrap());
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
