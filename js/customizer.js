/* ==========================================================================
   Drink Customization Modal (Persistent role="radio" Pills + Add/Edit Modes)
   ========================================================================== */

import { state, MAX_ITEM_QTY } from './state.js';
import { byId, $$, escapeHtml, formatPrice, syncBodyOverlayState, showToast } from './dom.js';

let onCloseMobileNav = () => {};
let onCloseBag = () => {};
let onReopenBag = () => {};
let onSaveEntry = () => {};

export function configureCustomizerCallbacks({ closeMobileNav, closeBag, reopenBag, saveEntry }) {
  if (closeMobileNav) onCloseMobileNav = closeMobileNav;
  if (closeBag) onCloseBag = closeBag;
  if (reopenBag) onReopenBag = reopenBag;
  if (saveEntry) onSaveEntry = saveEntry;
}

export function computeUnitPriceForSelections(item, selections, opts) {
  if (!item || !opts) return 0;
  let total = Number(item.price || 0);

  if (item.hasMilk && selections.milk) {
    const m = opts.milks.find((o) => o.id === selections.milk);
    if (m) total += m.priceDelta;
  }
  const s = opts.sweetness.find((o) => o.id === selections.sweetness);
  if (s) total += s.priceDelta;

  if (item.allowCultivarUpgrade && selections.cultivarUpgrade) {
    const c = opts.cultivarUpgrades.find((o) => o.id === selections.cultivarUpgrade);
    if (c) total += c.priceDelta;
  }
  return total;
}

export function buildModLabels(item, selections, opts) {
  const labels = [];
  const tempObj = opts.temperatures.find((t) => t.id === selections.temp);
  if (tempObj) labels.push(tempObj.label);

  if (item.hasMilk && selections.milk) {
    const milkObj = opts.milks.find((m) => m.id === selections.milk);
    if (milkObj) labels.push(milkObj.label);
  }

  const sweetObj = opts.sweetness.find((s) => s.id === selections.sweetness);
  if (sweetObj) labels.push(sweetObj.label);

  if (item.allowCultivarUpgrade && selections.cultivarUpgrade && selections.cultivarUpgrade !== 'house-samidori') {
    const cultObj = opts.cultivarUpgrades.find((c) => c.id === selections.cultivarUpgrade);
    if (cultObj) labels.push(cultObj.label);
  }
  return labels;
}

function buildRadioPills(containerId, options, selectedId, groupName, disabledIds = []) {
  const container = byId(containerId);
  if (!container) return;

  container.innerHTML = options
    .map((opt) => {
      const isSelected = opt.id === selectedId;
      const isDisabled = disabledIds.includes(opt.id);
      const deltaText = opt.priceDelta > 0 ? ` (+${formatPrice(opt.priceDelta)})` : '';
      return `
        <button
          type="button"
          role="radio"
          class="option-pill ${isSelected ? 'is-selected' : ''}"
          data-opt-group="${escapeHtml(groupName)}"
          data-opt-id="${escapeHtml(opt.id)}"
          aria-checked="${isSelected ? 'true' : 'false'}"
          tabindex="${isSelected && !isDisabled ? '0' : '-1'}"
          ${isDisabled ? 'disabled' : ''}
        >
          ${escapeHtml(opt.label)}${escapeHtml(deltaText)}
        </button>`;
    })
    .join('');
}

/**
 * Updates radio selection attributes IN-PLACE without replacing innerHTML,
 * preserving keyboard focus across clicks and ArrowLeft/ArrowRight navigation.
 */
function syncRadioGroupInPlace(containerId, selectedId) {
  const container = byId(containerId);
  if (!container) return;
  $$('[role="radio"]', container).forEach((btn) => {
    const isSelected = btn.dataset.optId === selectedId && !btn.disabled;
    btn.classList.toggle('is-selected', isSelected);
    btn.setAttribute('aria-checked', isSelected ? 'true' : 'false');
    btn.tabIndex = isSelected ? 0 : -1;
  });
}

function syncCustomizerSummary() {
  const { item, qty, editingSignature } = state.customizer;
  if (!item || !state.menu) return;

  const qtyEl = byId('customizer-qty-value');
  const decBtn = byId('customizer-qty-dec');
  const incBtn = byId('customizer-qty-inc');
  const addLabel = byId('customizer-add-label');
  const livePrice = byId('customizer-live-price');

  if (qtyEl) qtyEl.textContent = String(qty);
  if (decBtn) decBtn.disabled = qty <= 1;
  if (incBtn) incBtn.disabled = qty >= MAX_ITEM_QTY;
  if (addLabel) addLabel.textContent = editingSignature ? 'Update Tasting Bag' : 'Add to Tasting Bag';

  const unitPrice = computeUnitPriceForSelections(
    item,
    state.customizer,
    state.menu.customizationOptions
  );
  if (livePrice) livePrice.textContent = formatPrice(unitPrice * qty);
}

function populateCustomizerForItem() {
  const { item, temp, milk, sweetness, cultivarUpgrade } = state.customizer;
  if (!item || !state.menu) return;
  const opts = state.menu.customizationOptions;

  const jpEl = byId('customizer-jp');
  const titleEl = byId('customizer-title');
  const descEl = byId('customizer-description');
  if (jpEl) jpEl.textContent = item.japanese || '';
  if (titleEl) titleEl.textContent = item.name;
  if (descEl) descEl.textContent = item.description;

  const canHot = item.allowHot !== false;
  const canIced = item.allowIced !== false;
  const disabledTemps = [];
  if (!canIced) disabledTemps.push('iced');
  if (!canHot) disabledTemps.push('hot');
  buildRadioPills('opt-temp-pills', opts.temperatures, temp, 'temp', disabledTemps);

  const tempNote = byId('opt-temp-note');
  if (tempNote) {
    if (!canIced) {
      tempNote.textContent = 'Prepared warm to honor the traditional texture and aroma of this pour.';
      tempNote.hidden = false;
    } else if (!canHot) {
      tempNote.textContent = 'Prepared chilled over ice to preserve the bright, delicate character of this pour.';
      tempNote.hidden = false;
    } else {
      tempNote.hidden = true;
    }
  }

  const milkGroup = byId('opt-group-milk');
  if (milkGroup) {
    if (item.hasMilk) {
      milkGroup.hidden = false;
      buildRadioPills('opt-milk-pills', opts.milks, milk, 'milk');
    } else {
      milkGroup.hidden = true;
    }
  }

  buildRadioPills('opt-sweetness-pills', opts.sweetness, sweetness, 'sweetness');

  const cultivarGroup = byId('opt-group-cultivar');
  if (cultivarGroup) {
    if (item.allowCultivarUpgrade) {
      cultivarGroup.hidden = false;
      const cultivarOptions = opts.cultivarUpgrades.map((opt) =>
        opt.id === 'house-samidori' && item.cultivar === 'okumidori'
          ? { ...opt, label: 'House Wazuka Okumidori' }
          : opt
      );
      buildRadioPills('opt-cultivar-pills', cultivarOptions, cultivarUpgrade, 'cultivarUpgrade');
    } else {
      cultivarGroup.hidden = true;
    }
  }

  syncCustomizerSummary();
}

export function isCustomizerOpen() {
  const backdrop = byId('customizer-backdrop');
  return Boolean(backdrop && backdrop.classList.contains('is-open'));
}

export function openCustomizer(itemId, triggerEl, existingEntry = null) {
  if (!state.menu) return;
  const item = state.menu.items.find((entry) => entry.id === itemId);
  if (!item) return;

  onCloseMobileNav();

  const openedFromBag = Boolean(existingEntry);
  if (openedFromBag) {
    onCloseBag({ restoreFocus: false });
  } else {
    onCloseBag({ restoreFocus: false });
  }

  const canHot = item.allowHot !== false;
  const canIced = item.allowIced !== false;
  const defaultTemp = !canHot ? 'iced' : !canIced ? 'hot' : item.defaultTemp === 'iced' ? 'iced' : 'hot';

  const prevSel = existingEntry?.selections || {};
  const chosenTemp =
    prevSel.temp && ((prevSel.temp === 'hot' && canHot) || (prevSel.temp === 'iced' && canIced))
      ? prevSel.temp
      : defaultTemp;

  state.lastModalFocus = triggerEl || document.activeElement;
  state.customizer = {
    item,
    editingSignature: existingEntry ? existingEntry.signature : null,
    openedFromBag,
    temp: chosenTemp,
    milk: item.hasMilk ? prevSel.milk || 'oat' : null,
    sweetness: prevSel.sweetness || 'unsweetened',
    cultivarUpgrade: item.allowCultivarUpgrade ? prevSel.cultivarUpgrade || 'house-samidori' : null,
    qty: existingEntry ? Math.min(MAX_ITEM_QTY, Math.max(1, existingEntry.qty)) : 1
  };

  populateCustomizerForItem();

  const backdrop = byId('customizer-backdrop');
  const modal = byId('customizer-modal');
  if (!backdrop || !modal) return;

  backdrop.inert = false;
  backdrop.classList.add('is-open');
  backdrop.setAttribute('aria-hidden', 'false');
  syncBodyOverlayState();
  modal.focus();
}

export function closeCustomizer({ restoreFocus = true, returnToBag = false } = {}) {
  const backdrop = byId('customizer-backdrop');
  if (!backdrop || !backdrop.classList.contains('is-open')) return;

  const shouldReopenBag = returnToBag && state.customizer.openedFromBag;
  backdrop.classList.remove('is-open');
  backdrop.setAttribute('aria-hidden', 'true');
  backdrop.inert = true;
  state.customizer.editingSignature = null;
  state.customizer.openedFromBag = false;
  syncBodyOverlayState();

  if (shouldReopenBag) {
    onReopenBag();
    return;
  }

  if (restoreFocus && state.lastModalFocus && typeof state.lastModalFocus.focus === 'function' && state.lastModalFocus.isConnected) {
    state.lastModalFocus.focus();
  }
}

function commitCustomizerSelection() {
  const { item, editingSignature, openedFromBag, temp, milk, sweetness, cultivarUpgrade, qty } = state.customizer;
  if (!item || !state.menu) return;

  const opts = state.menu.customizationOptions;
  const selections = {
    temp,
    milk: item.hasMilk ? milk : null,
    sweetness,
    cultivarUpgrade: item.allowCultivarUpgrade ? cultivarUpgrade : null
  };

  const modLabels = buildModLabels(item, selections, opts);
  const unitPrice = computeUnitPriceForSelections(item, selections, opts);
  const signature = `${item.id}::${selections.temp}|${selections.milk || ''}|${selections.sweetness}|${selections.cultivarUpgrade || ''}`;

  onSaveEntry(
    {
      signature,
      itemId: item.id,
      name: item.name,
      category: item.category,
      pairing: item.pairing,
      unitPrice,
      qty,
      mods: modLabels,
      selections
    },
    editingSignature
  );

  closeCustomizer({ restoreFocus: !openedFromBag, returnToBag: openedFromBag });
  showToast(editingSignature ? `Updated ${item.name} in Tasting Bag` : `Added ${item.name} to Tasting Bag`);
}

export function bindCustomizerEvents() {
  const closeBtn = byId('close-customizer-btn');
  const backdrop = byId('customizer-backdrop');
  const bodyEl = byId('customizer-body');
  const decBtn = byId('customizer-qty-dec');
  const incBtn = byId('customizer-qty-inc');
  const addBtn = byId('customizer-add-btn');

  if (closeBtn) {
    closeBtn.addEventListener('click', () =>
      closeCustomizer({ restoreFocus: !state.customizer.openedFromBag, returnToBag: state.customizer.openedFromBag })
    );
  }

  if (backdrop) {
    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop) {
        closeCustomizer({ restoreFocus: !state.customizer.openedFromBag, returnToBag: state.customizer.openedFromBag });
      }
    });
  }

  if (bodyEl) {
    bodyEl.addEventListener('click', (event) => {
      const pill = event.target.closest('[data-opt-group]');
      if (!pill || pill.disabled) return;
      const { optGroup, optId } = pill.dataset;
      state.customizer[optGroup] = optId;

      const groupToContainer = {
        temp: 'opt-temp-pills',
        milk: 'opt-milk-pills',
        sweetness: 'opt-sweetness-pills',
        cultivarUpgrade: 'opt-cultivar-pills'
      };
      syncRadioGroupInPlace(groupToContainer[optGroup], optId);
      syncCustomizerSummary();
    });
  }

  if (decBtn) {
    decBtn.addEventListener('click', () => {
      state.customizer.qty = Math.max(1, state.customizer.qty - 1);
      syncCustomizerSummary();
    });
  }

  if (incBtn) {
    incBtn.addEventListener('click', () => {
      state.customizer.qty = Math.min(MAX_ITEM_QTY, state.customizer.qty + 1);
      syncCustomizerSummary();
    });
  }

  if (addBtn) {
    addBtn.addEventListener('click', commitCustomizerSelection);
  }
}
