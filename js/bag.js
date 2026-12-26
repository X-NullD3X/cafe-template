/* ==========================================================================
   Tasting Bag Drawer (Keyed In-Place Updates, Edit Action, Max Cap & Catalog Sync)
   ========================================================================== */

import { state, STORAGE_KEYS, MAX_ITEM_QTY, safeStorageGet, safeStorageSet } from './state.js';
import { byId, escapeHtml, formatPrice, syncBodyOverlayState, scrollToSection, showToast } from './dom.js';
import { computeUnitPriceForSelections, buildModLabels } from './customizer.js';

let onCloseMobileNav = () => {};
let onCloseCustomizer = () => {};
let onEditBagEntry = () => {};

export function configureBagCallbacks({ closeMobileNav, closeCustomizer, editBagEntry }) {
  if (closeMobileNav) onCloseMobileNav = closeMobileNav;
  if (closeCustomizer) onCloseCustomizer = closeCustomizer;
  if (editBagEntry) onEditBagEntry = editBagEntry;
}

function persistBag() {
  safeStorageSet(STORAGE_KEYS.bag, state.bag);
}

/**
 * Reconciles persisted localStorage items against current menu.json catalog
 * so item names, prices, options, and max qty (12) are always authoritative.
 */
export function loadBagFromStorage() {
  const saved = safeStorageGet(STORAGE_KEYS.bag, []);
  if (!Array.isArray(saved) || !state.menu) {
    state.bag = [];
    renderBag();
    return;
  }

  const opts = state.menu.customizationOptions;
  const reconciled = [];

  for (const row of saved) {
    if (!row || typeof row !== 'object' || typeof row.itemId !== 'string') continue;
    const qty = Math.min(MAX_ITEM_QTY, Math.max(0, Math.floor(Number(row.qty))));
    if (!Number.isFinite(qty) || qty <= 0) continue;

    const catalogItem = state.menu.items.find((it) => it.id === row.itemId);
    if (!catalogItem) continue;

    if (catalogItem.customizable) {
      const canHot = catalogItem.allowHot !== false;
      const canIced = catalogItem.allowIced !== false;
      const defaultTemp = !canHot ? 'iced' : !canIced ? 'hot' : catalogItem.defaultTemp === 'iced' ? 'iced' : 'hot';
      const rawSel = row.selections && typeof row.selections === 'object' ? row.selections : {};

      const temp =
        rawSel.temp === 'hot' && canHot
          ? 'hot'
          : rawSel.temp === 'iced' && canIced
            ? 'iced'
            : defaultTemp;
      const milk =
        catalogItem.hasMilk
          ? opts.milks.some((m) => m.id === rawSel.milk)
            ? rawSel.milk
            : 'oat'
          : null;
      const sweetness = opts.sweetness.some((s) => s.id === rawSel.sweetness)
        ? rawSel.sweetness
        : 'unsweetened';
      const cultivarUpgrade = catalogItem.allowCultivarUpgrade
        ? opts.cultivarUpgrades.some((c) => c.id === rawSel.cultivarUpgrade)
          ? rawSel.cultivarUpgrade
          : 'house-samidori'
        : null;

      const selections = { temp, milk, sweetness, cultivarUpgrade };
      const unitPrice = computeUnitPriceForSelections(catalogItem, selections, opts);
      const mods = buildModLabels(catalogItem, selections, opts);
      const signature = `${catalogItem.id}::${temp}|${milk || ''}|${sweetness}|${cultivarUpgrade || ''}`;

      const existing = reconciled.find((r) => r.signature === signature);
      if (existing) {
        existing.qty = Math.min(MAX_ITEM_QTY, existing.qty + qty);
      } else {
        reconciled.push({
          signature,
          itemId: catalogItem.id,
          name: catalogItem.name,
          category: catalogItem.category,
          pairing: catalogItem.pairing,
          unitPrice,
          qty,
          mods,
          selections
        });
      }
    } else {
      const signature = `${catalogItem.id}::standard`;
      const existing = reconciled.find((r) => r.signature === signature);
      if (existing) {
        existing.qty = Math.min(MAX_ITEM_QTY, existing.qty + qty);
      } else {
        reconciled.push({
          signature,
          itemId: catalogItem.id,
          name: catalogItem.name,
          category: catalogItem.category,
          pairing: catalogItem.pairing,
          unitPrice: Number(catalogItem.price),
          qty,
          mods: [catalogItem.servingNote],
          selections: null
        });
      }
    }
  }

  state.bag = reconciled;
  persistBag();
  renderBag();
}

function resetReceiptViewIfShowing() {
  const receiptView = byId('bag-receipt-view');
  const activeView = byId('bag-active-view');
  if (receiptView && activeView && !receiptView.hidden) {
    receiptView.hidden = true;
    activeView.hidden = false;
  }
}

export function addOrUpdateBagEntry(entry, replacingSignature = null) {
  resetReceiptViewIfShowing();

  if (replacingSignature) {
    const oldIdx = state.bag.findIndex((row) => row.signature === replacingSignature);
    if (oldIdx !== -1) {
      if (replacingSignature === entry.signature) {
        state.bag[oldIdx] = { ...entry, qty: Math.min(MAX_ITEM_QTY, entry.qty) };
      } else {
        state.bag.splice(oldIdx, 1);
        const dup = state.bag.find((row) => row.signature === entry.signature);
        if (dup) {
          dup.qty = Math.min(MAX_ITEM_QTY, dup.qty + entry.qty);
        } else {
          state.bag.splice(oldIdx, 0, { ...entry, qty: Math.min(MAX_ITEM_QTY, entry.qty) });
        }
      }
      persistBag();
      renderBag();
      return;
    }
  }

  const existing = state.bag.find((row) => row.signature === entry.signature);
  if (existing) {
    const nextQty = Math.min(MAX_ITEM_QTY, existing.qty + entry.qty);
    const capped = existing.qty + entry.qty > MAX_ITEM_QTY;
    existing.qty = nextQty;
    if (capped) {
      showToast(`Maximum ${MAX_ITEM_QTY} per offering reached`);
    }
  } else {
    state.bag.push({ ...entry, qty: Math.min(MAX_ITEM_QTY, Math.max(1, entry.qty)) });
  }
  persistBag();
  renderBag();
}

export function quickAddItemToBag(itemId) {
  if (!state.menu) return;
  const item = state.menu.items.find((entry) => entry.id === itemId);
  if (!item) return;

  addOrUpdateBagEntry({
    signature: `${item.id}::standard`,
    itemId: item.id,
    name: item.name,
    category: item.category,
    pairing: item.pairing,
    unitPrice: Number(item.price),
    qty: 1,
    mods: [item.servingNote],
    selections: null
  });

  showToast(`Added ${item.name} to Tasting Bag`);
}

function updateBagQty(signature, delta) {
  const idx = state.bag.findIndex((row) => row.signature === signature);
  if (idx === -1) return;

  const nextQty = state.bag[idx].qty + delta;
  if (nextQty <= 0) {
    removeBagItem(signature);
    return;
  }
  if (nextQty > MAX_ITEM_QTY) {
    showToast(`Maximum ${MAX_ITEM_QTY} per offering reached`);
    return;
  }

  state.bag[idx].qty = nextQty;
  persistBag();
  renderBag();
}

function removeBagItem(signature) {
  const idx = state.bag.findIndex((row) => row.signature === signature);
  if (idx === -1) return;
  state.bag.splice(idx, 1);
  persistBag();
  renderBag();

  // Move focus cleanly to the next bag item or browse/close button
  const listEl = byId('bag-items-list');
  const remainingItems = listEl ? Array.from(listEl.children) : [];
  if (remainingItems.length > 0) {
    const targetLi = remainingItems[Math.min(idx, remainingItems.length - 1)];
    const focusTarget = targetLi.querySelector('button');
    if (focusTarget) focusTarget.focus();
  } else {
    const browseBtn = byId('bag-browse-btn') || byId('close-bag-btn');
    if (browseBtn) browseBtn.focus();
  }
}

function getSmartWagashiRecommendation() {
  if (!state.menu || state.bag.length === 0) return null;
  if (state.bag.some((entry) => entry.category === 'wagashi')) return null;

  const wagashiItems = state.menu.items.filter((item) => item.category === 'wagashi');
  if (wagashiItems.length === 0) return null;

  const latestDrink = [...state.bag].reverse().find((entry) => entry.category !== 'wagashi');
  if (latestDrink && latestDrink.pairing) {
    const pairingLower = latestDrink.pairing.toLowerCase();
    const matched = wagashiItems.find(
      (w) =>
        w.name.toLowerCase().includes(pairingLower) ||
        pairingLower.includes(w.name.toLowerCase().split(' ')[0])
    );
    if (matched) {
      return { item: matched, reason: `Pairs naturally with your ${latestDrink.name}.` };
    }
  }

  const fallbackPastry = wagashiItems.find((w) => w.id === 'yuzu-shortbread') || wagashiItems[0];
  return {
    item: fallbackPastry,
    reason: 'A gentle sweet contrast to round out ceremonial umami.'
  };
}

function computeBagTotals() {
  let totalItems = 0;
  let subtotal = 0;
  let drinkCount = 0;

  for (const row of state.bag) {
    totalItems += row.qty;
    subtotal += row.unitPrice * row.qty;
    if (row.category !== 'wagashi') drinkCount += row.qty;
  }

  const prepMins = Math.min(18, Math.max(4, 4 + drinkCount * 2));
  return { totalItems, subtotal, prepMins };
}

function createBagItemElement(row) {
  const catalogItem = state.menu?.items?.find((it) => it.id === row.itemId);
  const canEdit = Boolean(catalogItem && catalogItem.customizable);

  const li = document.createElement('li');
  li.className = 'bag-item';
  li.dataset.bagSignature = row.signature;

  li.innerHTML = `
    <div class="bag-item-top">
      <h3 class="bag-item-name">${escapeHtml(row.name)}</h3>
      <span class="bag-item-price tabular">${formatPrice(row.unitPrice * row.qty)}</span>
    </div>
    <p class="bag-item-mods" ${row.mods && row.mods.length ? '' : 'hidden'}>${escapeHtml((row.mods || []).join(' · '))}</p>
    <div class="bag-item-controls">
      <div class="bag-qty-group">
        <button type="button" class="bag-qty-btn" data-bag-dec="${escapeHtml(row.signature)}" aria-label="Decrease quantity of ${escapeHtml(row.name)}">−</button>
        <span class="qty-value tabular">${row.qty}</span>
        <button type="button" class="bag-qty-btn" data-bag-inc="${escapeHtml(row.signature)}" aria-label="Increase quantity of ${escapeHtml(row.name)}" ${row.qty >= MAX_ITEM_QTY ? 'disabled' : ''}>+</button>
      </div>
      <div class="bag-item-actions">
        ${canEdit ? `<button type="button" class="bag-edit-btn" data-bag-edit="${escapeHtml(row.signature)}">Edit</button>` : ''}
        <button type="button" class="bag-remove-btn" data-bag-remove="${escapeHtml(row.signature)}">Remove</button>
      </div>
    </div>`;
  return li;
}

function updateBagItemElementInPlace(li, row) {
  const priceEl = li.querySelector('.bag-item-price');
  const modsEl = li.querySelector('.bag-item-mods');
  const qtyEl = li.querySelector('.qty-value');
  const incBtn = li.querySelector('[data-bag-inc]');

  if (priceEl) priceEl.textContent = formatPrice(row.unitPrice * row.qty);
  if (modsEl) {
    const modsText = (row.mods || []).join(' · ');
    modsEl.textContent = modsText;
    modsEl.hidden = !modsText;
  }
  if (qtyEl) qtyEl.textContent = String(row.qty);
  if (incBtn) incBtn.disabled = row.qty >= MAX_ITEM_QTY;
}

/**
 * Reconciles bag items by signature in-place so clicking + / - with keyboard
 * never tears down the focused button.
 */
function syncBagListInPlace(listEl) {
  const existingMap = new Map();
  Array.from(listEl.children).forEach((li) => {
    if (li.dataset.bagSignature) existingMap.set(li.dataset.bagSignature, li);
  });

  const desiredSignatures = new Set(state.bag.map((row) => row.signature));
  for (const [sig, li] of existingMap.entries()) {
    if (!desiredSignatures.has(sig)) {
      li.remove();
      existingMap.delete(sig);
    }
  }

  state.bag.forEach((row, index) => {
    let li = existingMap.get(row.signature);
    if (li) {
      updateBagItemElementInPlace(li, row);
    } else {
      li = createBagItemElement(row);
    }
    const currentAtIndex = listEl.children[index];
    if (currentAtIndex !== li) {
      listEl.insertBefore(li, currentAtIndex || null);
    }
  });
}

export function renderBag() {
  const countBadge = byId('bag-count-badge');
  const emptyState = byId('bag-empty-state');
  const listEl = byId('bag-items-list');
  const footerEl = byId('bag-footer');
  const nudgeEl = byId('bag-pairing-nudge');
  const activeView = byId('bag-active-view');
  const receiptView = byId('bag-receipt-view');

  const { totalItems, subtotal, prepMins } = computeBagTotals();

  if (countBadge) {
    countBadge.textContent = String(totalItems);
    countBadge.classList.toggle('has-items', totalItems > 0);
  }

  if (totalItems === 0 && receiptView && !receiptView.hidden && activeView) {
    receiptView.hidden = true;
    activeView.hidden = false;
  }

  if (totalItems === 0) {
    if (emptyState) emptyState.hidden = false;
    if (listEl) listEl.innerHTML = '';
    if (footerEl) footerEl.hidden = true;
    if (nudgeEl) nudgeEl.hidden = true;
    return;
  }

  if (emptyState) emptyState.hidden = true;
  if (footerEl && receiptView) footerEl.hidden = !receiptView.hidden;
  if (listEl) syncBagListInPlace(listEl);

  const prepEl = byId('bag-prep-time');
  const subEl = byId('bag-subtotal');
  if (prepEl) prepEl.textContent = `~${prepMins} mins`;
  if (subEl) subEl.textContent = formatPrice(subtotal);

  const suggestion = getSmartWagashiRecommendation();
  if (suggestion && suggestion.item && nudgeEl) {
    const titleEl = byId('pairing-nudge-title');
    const copyEl = byId('pairing-nudge-copy');
    const addBtn = byId('pairing-nudge-add-btn');
    if (titleEl) titleEl.textContent = suggestion.item.name;
    if (copyEl) copyEl.textContent = suggestion.reason;
    if (addBtn) {
      addBtn.textContent = `+ Add · ${formatPrice(suggestion.item.price)}`;
      addBtn.dataset.itemId = suggestion.item.id;
    }
    nudgeEl.hidden = false;
  } else if (nudgeEl) {
    nudgeEl.hidden = true;
  }
}

export function isBagOpen() {
  const drawer = byId('bag-drawer');
  return Boolean(drawer && drawer.classList.contains('is-open'));
}

export function openBagDrawer(triggerEl) {
  onCloseMobileNav();
  onCloseCustomizer({ restoreFocus: false });

  if (triggerEl !== undefined) {
    state.lastDrawerFocus = triggerEl || document.activeElement;
  }
  const drawer = byId('bag-drawer');
  const backdrop = byId('bag-backdrop');
  const openBtn = byId('open-bag-btn');
  if (!drawer || !backdrop) return;

  backdrop.classList.add('is-open');
  backdrop.setAttribute('aria-hidden', 'false');
  drawer.inert = false;
  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden', 'false');
  if (openBtn) openBtn.setAttribute('aria-expanded', 'true');

  syncBodyOverlayState();
  drawer.focus();
}

export function closeBagDrawer({ restoreFocus = true } = {}) {
  const drawer = byId('bag-drawer');
  const backdrop = byId('bag-backdrop');
  const openBtn = byId('open-bag-btn');
  if (!drawer || !drawer.classList.contains('is-open')) return;

  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  drawer.inert = true;
  if (backdrop) {
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
  }
  if (openBtn) openBtn.setAttribute('aria-expanded', 'false');

  syncBodyOverlayState();

  if (restoreFocus && state.lastDrawerFocus && typeof state.lastDrawerFocus.focus === 'function' && state.lastDrawerFocus.isConnected) {
    state.lastDrawerFocus.focus();
  }
}

function showPickupSlip() {
  if (state.bag.length === 0) return;

  const { subtotal, prepMins } = computeBagTotals();
  const orderNumber = Math.floor(200 + Math.random() * 790);

  const codeEl = byId('receipt-order-code');
  const metaEl = byId('receipt-prep-meta');
  const subEl = byId('receipt-subtotal');
  const listEl = byId('receipt-items-list');

  if (codeEl) codeEl.textContent = `Slip #ASG-${orderNumber}`;
  if (metaEl) metaEl.textContent = `Estimated ready in ~${prepMins} mins at ${state.cafe?.location?.addressLine1 || '418 NW 11th Ave'}`;
  if (subEl) subEl.textContent = formatPrice(subtotal);

  if (listEl) {
    listEl.innerHTML = state.bag
      .map(
        (row) => `
        <li class="receipt-item">
          <div>
            <strong>${row.qty} × ${escapeHtml(row.name)}</strong>
            ${row.mods && row.mods.length ? `<span class="receipt-item-sub">${escapeHtml(row.mods.join(' · '))}</span>` : ''}
          </div>
          <span class="tabular">${formatPrice(row.unitPrice * row.qty)}</span>
        </li>`
      )
      .join('');
  }

  const activeView = byId('bag-active-view');
  const footer = byId('bag-footer');
  const receiptView = byId('bag-receipt-view');
  if (activeView) activeView.hidden = true;
  if (footer) footer.hidden = true;
  if (receiptView) receiptView.hidden = false;
}

export function bindBagEvents() {
  const openBtn = byId('open-bag-btn');
  const closeBtn = byId('close-bag-btn');
  const backdrop = byId('bag-backdrop');
  const browseBtn = byId('bag-browse-btn');
  const listEl = byId('bag-items-list');
  const nudgeAddBtn = byId('pairing-nudge-add-btn');
  const pickupBtn = byId('preview-pickup-btn');
  const receiptBackBtn = byId('receipt-back-btn');
  const receiptNewBtn = byId('receipt-new-order-btn');

  if (openBtn) openBtn.addEventListener('click', (event) => openBagDrawer(event.currentTarget));
  if (closeBtn) closeBtn.addEventListener('click', () => closeBagDrawer());
  if (backdrop) backdrop.addEventListener('click', () => closeBagDrawer());

  if (browseBtn) {
    browseBtn.addEventListener('click', (event) => {
      if (byId('menu-grid')) {
        event.preventDefault();
        closeBagDrawer({ restoreFocus: false });
        scrollToSection('#menu');
      }
    });
  }

  if (listEl) {
    listEl.addEventListener('click', (event) => {
      const decBtn = event.target.closest('[data-bag-dec]');
      if (decBtn) {
        updateBagQty(decBtn.dataset.bagDec, -1);
        return;
      }
      const incBtn = event.target.closest('[data-bag-inc]');
      if (incBtn) {
        updateBagQty(incBtn.dataset.bagInc, 1);
        return;
      }
      const editBtn = event.target.closest('[data-bag-edit]');
      if (editBtn) {
        const entry = state.bag.find((row) => row.signature === editBtn.dataset.bagEdit);
        if (entry) onEditBagEntry(entry, editBtn);
        return;
      }
      const remBtn = event.target.closest('[data-bag-remove]');
      if (remBtn) {
        removeBagItem(remBtn.dataset.bagRemove);
      }
    });
  }

  if (nudgeAddBtn) {
    nudgeAddBtn.addEventListener('click', (event) => {
      const itemId = event.currentTarget.dataset.itemId;
      if (itemId) quickAddItemToBag(itemId);
    });
  }

  if (pickupBtn) pickupBtn.addEventListener('click', showPickupSlip);

  if (receiptBackBtn) {
    receiptBackBtn.addEventListener('click', () => {
      const receiptView = byId('bag-receipt-view');
      const activeView = byId('bag-active-view');
      const footer = byId('bag-footer');
      if (receiptView) receiptView.hidden = true;
      if (activeView) activeView.hidden = false;
      if (footer) footer.hidden = state.bag.length === 0;
    });
  }

  if (receiptNewBtn) {
    receiptNewBtn.addEventListener('click', () => {
      state.bag = [];
      persistBag();
      resetReceiptViewIfShowing();
      renderBag();
      showToast('Started a fresh Tasting Bag');
    });
  }
}
