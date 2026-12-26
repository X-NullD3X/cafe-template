/* ==========================================================================
   DOM Helpers, Focus Management, Inert Background & Dismissable Toast
   ========================================================================== */

export const $ = (selector, root = document) => (root ? root.querySelector(selector) : null);
export const $$ = (selector, root = document) => (root ? Array.from(root.querySelectorAll(selector)) : []);

const elementCache = new Map();

export function byId(id) {
  if (elementCache.has(id)) {
    const cached = elementCache.get(id);
    if (cached && cached.isConnected) return cached;
  }
  const el = document.getElementById(id);
  if (el) elementCache.set(id, el);
  return el;
}

export function setText(id, text) {
  const el = byId(id);
  if (el) el.textContent = text;
}

export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatPrice(amount) {
  const num = Number(amount || 0);
  const formatted = Number.isInteger(num) ? String(num) : num.toFixed(2);
  return `₱${formatted}`;
}

export function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function prefersReducedMotion() {
  return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

export function scrollToSection(target) {
  const section = typeof target === 'string' ? $(target) : target;
  if (!section) return;
  section.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
}

export function getFocusableElements(container) {
  if (!container) return [];
  const selector =
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  return $$(selector, container).filter((el) => {
    if (el.hidden || el.closest('[hidden]') || el.closest('[inert]')) return false;
    const style = window.getComputedStyle(el);
    return style.display !== 'none' && style.visibility !== 'hidden';
  });
}

/**
 * Traps Tab and Shift+Tab inside an open dialog and reclaims focus
 * cleanly if focus ever sits on or outside the container.
 */
export function trapFocusInContainer(container, event) {
  if (!container) return;
  const focusables = getFocusableElements(container);
  if (focusables.length === 0) {
    event.preventDefault();
    container.focus();
    return;
  }

  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const active = document.activeElement;
  const inside = container.contains(active);

  if (event.shiftKey) {
    if (!inside || active === first || active === container) {
      event.preventDefault();
      last.focus();
    }
  } else if (!inside || active === last || active === container) {
    event.preventDefault();
    first.focus();
  }
}

export function setBackgroundInert(isInert) {
  const landmarkIds = ['announcement-bar', 'site-header', 'main-content', 'site-footer'];
  for (const id of landmarkIds) {
    const el = byId(id);
    if (el) el.inert = Boolean(isInert);
  }
}

export function syncBodyOverlayState() {
  const modalBackdrop = byId('customizer-backdrop');
  const bagDrawer = byId('bag-drawer');
  const modalOpen = Boolean(modalBackdrop && modalBackdrop.classList.contains('is-open'));
  const bagOpen = Boolean(bagDrawer && bagDrawer.classList.contains('is-open'));
  const anyOpen = modalOpen || bagOpen;

  document.body.classList.toggle('is-locked', anyOpen);
  setBackgroundInert(anyOpen);
}

/* --------------------------------------------------------------------------
   Toast Controller (4200ms auto-dismiss, hover/focus pause, close button)
   -------------------------------------------------------------------------- */
const TOAST_DURATION_MS = 4200;
let toastTimer = null;
let toastRemaining = TOAST_DURATION_MS;
let toastStartedAt = 0;
let toastBound = false;

function scheduleToastHide(delayMs) {
  if (toastTimer) window.clearTimeout(toastTimer);
  toastStartedAt = Date.now();
  toastRemaining = delayMs;
  toastTimer = window.setTimeout(() => {
    hideToast();
  }, delayMs);
}

export function hideToast() {
  const toast = byId('site-toast');
  if (toastTimer) {
    window.clearTimeout(toastTimer);
    toastTimer = null;
  }
  if (!toast) return;
  toast.classList.remove('is-open');
  toast.setAttribute('aria-hidden', 'true');
}

function pauseToastTimer() {
  if (!toastTimer) return;
  window.clearTimeout(toastTimer);
  toastTimer = null;
  const elapsed = Date.now() - toastStartedAt;
  toastRemaining = Math.max(800, toastRemaining - elapsed);
}

function resumeToastTimer() {
  const toast = byId('site-toast');
  if (!toast || !toast.classList.contains('is-open') || toastTimer) return;
  scheduleToastHide(toastRemaining);
}

export function initToastControls() {
  if (toastBound) return;
  toastBound = true;
  const toast = byId('site-toast');
  const closeBtn = byId('toast-close-btn');
  if (closeBtn) {
    closeBtn.addEventListener('click', hideToast);
  }
  if (toast) {
    toast.addEventListener('mouseenter', pauseToastTimer);
    toast.addEventListener('mouseleave', resumeToastTimer);
    toast.addEventListener('focusin', pauseToastTimer);
    toast.addEventListener('focusout', resumeToastTimer);
  }
}

export function showToast(message) {
  const toast = byId('site-toast');
  const msgEl = byId('toast-message');
  if (!toast || !msgEl) return;

  initToastControls();
  msgEl.textContent = message;
  toast.classList.add('is-open');
  toast.setAttribute('aria-hidden', 'false');
  scheduleToastHide(TOAST_DURATION_MS);
}

export function showDataErrorBanner(message) {
  const banner = byId('data-error-banner');
  const copy = byId('data-error-copy');
  if (!banner) return;
  if (copy && message) copy.textContent = message;
  banner.hidden = false;
}

export function hideDataErrorBanner() {
  const banner = byId('data-error-banner');
  if (banner) banner.hidden = true;
}
