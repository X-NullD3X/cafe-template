/* ==========================================================================
   Shared Interactive Overlays (Customizer Modal, Tasting Bag Drawer, Toast)
   Mounted once per page so bag & drink editing work seamlessly across all 5 pages
   ========================================================================== */

export function mountSharedOverlays() {
  if (document.getElementById('bag-drawer')) return;

  const wrapper = document.createElement('div');
  wrapper.id = 'shared-overlays-root';
  wrapper.innerHTML = `
  <!-- Interactive Drink Customization Modal -->
  <div class="modal-backdrop" id="customizer-backdrop" aria-hidden="true" inert>
    <div
      class="customizer-modal"
      id="customizer-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customizer-title"
      tabindex="-1"
    >
      <div class="modal-header">
        <div>
          <p class="modal-jp" id="customizer-jp" lang="ja"></p>
          <h2 class="modal-title" id="customizer-title">Customize Offering</h2>
        </div>
        <button type="button" class="icon-btn" id="close-customizer-btn" aria-label="Close customization modal">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">
            <line x1="6" y1="6" x2="18" y2="18"/>
            <line x1="18" y1="6" x2="6" y2="18"/>
          </svg>
        </button>
      </div>

      <div class="modal-body" id="customizer-body">
        <p class="modal-description" id="customizer-description"></p>

        <fieldset class="option-group" id="opt-group-temp">
          <legend class="option-legend" id="opt-legend-temp">Serving Style</legend>
          <div class="option-pills" id="opt-temp-pills" role="radiogroup" aria-labelledby="opt-legend-temp"></div>
          <p class="option-note" id="opt-temp-note" hidden></p>
        </fieldset>

        <fieldset class="option-group" id="opt-group-milk" hidden>
          <legend class="option-legend" id="opt-legend-milk">Milk Base</legend>
          <div class="option-pills" id="opt-milk-pills" role="radiogroup" aria-labelledby="opt-legend-milk"></div>
        </fieldset>

        <fieldset class="option-group" id="opt-group-sweetness">
          <legend class="option-legend" id="opt-legend-sweetness">Sweetness</legend>
          <div class="option-pills" id="opt-sweetness-pills" role="radiogroup" aria-labelledby="opt-legend-sweetness"></div>
        </fieldset>

        <fieldset class="option-group" id="opt-group-cultivar" hidden>
          <legend class="option-legend" id="opt-legend-cultivar">Ceremonial Cultivar</legend>
          <div class="option-pills" id="opt-cultivar-pills" role="radiogroup" aria-labelledby="opt-legend-cultivar"></div>
        </fieldset>
      </div>

      <div class="modal-footer">
        <div class="qty-stepper" aria-label="Quantity">
          <button type="button" class="qty-btn" id="customizer-qty-dec" aria-label="Decrease quantity">−</button>
          <span class="qty-value tabular" id="customizer-qty-value">1</span>
          <button type="button" class="qty-btn" id="customizer-qty-inc" aria-label="Increase quantity">+</button>
        </div>

        <button type="button" class="btn btn-primary modal-add-btn" id="customizer-add-btn">
          <span id="customizer-add-label">Add to Tasting Bag</span>
          <span class="tabular" id="customizer-live-price">$7.50</span>
        </button>
      </div>
    </div>
  </div>

  <!-- Slide-Over Tasting Bag Drawer -->
  <div class="drawer-backdrop" id="bag-backdrop" aria-hidden="true"></div>
  <aside
    class="bag-drawer"
    id="bag-drawer"
    role="dialog"
    aria-modal="true"
    aria-labelledby="bag-drawer-title"
    aria-hidden="true"
    inert
    tabindex="-1"
  >
    <div class="drawer-header">
      <div>
        <p class="eyebrow drawer-eyebrow">HINOKI COUNTER PICKUP</p>
        <h2 class="drawer-title" id="bag-drawer-title">Tasting Bag</h2>
      </div>
      <button type="button" class="icon-btn" id="close-bag-btn" aria-label="Close Tasting Bag">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">
          <line x1="6" y1="6" x2="18" y2="18"/>
          <line x1="18" y1="6" x2="6" y2="18"/>
        </svg>
      </button>
    </div>

    <div class="drawer-content" id="bag-active-view">
      <div class="bag-empty" id="bag-empty-state">
        <p class="bag-empty-title">Your tasting bag is quiet.</p>
        <p class="bag-empty-copy">
          Select a whisked ceremonial bowl, velvet oat latte, or seasonal wagashi from the menu to prepare your counter pickup order.
        </p>
        <a class="btn btn-secondary" id="bag-browse-btn" href="./menu.html">Browse Seasonal Menu</a>
      </div>

      <ul class="bag-items-list" id="bag-items-list" aria-label="Selected offerings"></ul>

      <div class="pairing-nudge" id="bag-pairing-nudge" hidden>
        <p class="pairing-nudge-kicker">Thoughtful Pairing</p>
        <div class="pairing-nudge-body">
          <div>
            <p class="pairing-nudge-title" id="pairing-nudge-title">Yuzu Butter Shortbread (2 pcs)</p>
            <p class="pairing-nudge-copy" id="pairing-nudge-copy">Softens umami between sips of whisked Uji matcha.</p>
          </div>
          <button type="button" class="btn btn-soft btn-sm" id="pairing-nudge-add-btn">+ Add · $4.50</button>
        </div>
      </div>
    </div>

    <div class="drawer-footer" id="bag-footer" hidden>
      <div class="bag-summary-rows">
        <div class="bag-summary-row">
          <span>Estimated Whisking Time</span>
          <span class="tabular" id="bag-prep-time">~7 mins</span>
        </div>
        <div class="bag-summary-row bag-summary-total">
          <span>Subtotal</span>
          <span class="tabular" id="bag-subtotal">$0.00</span>
        </div>
      </div>
      <button type="button" class="btn btn-primary btn-full" id="preview-pickup-btn">
        Prepare Pickup Slip
      </button>
      <p class="drawer-footnote">Pay in person at the hinoki counter upon pickup.</p>
    </div>

    <div class="drawer-receipt" id="bag-receipt-view" hidden aria-live="polite">
      <div class="receipt-card">
        <span class="confirmation-badge">Counter Pickup Slip</span>
        <h3 class="receipt-code tabular" id="receipt-order-code">Slip #ASG-412</h3>
        <p class="receipt-meta" id="receipt-prep-meta">Estimated ready in ~8 mins at 418 NW 11th Ave</p>
        <ul class="receipt-list" id="receipt-items-list"></ul>
        <div class="receipt-total-row">
          <span>Estimated Subtotal</span>
          <strong class="tabular" id="receipt-subtotal">$0.00</strong>
        </div>
        <p class="receipt-disclaimer">
          Show this slip at the hinoki counter—your tea will be whisked fresh when you arrive, and payment is taken in person.
        </p>
      </div>
      <div class="receipt-actions">
        <button type="button" class="btn btn-primary btn-full" id="receipt-new-order-btn">Start New Tasting Bag</button>
        <button type="button" class="btn btn-secondary btn-full" id="receipt-back-btn">Edit Selections</button>
      </div>
    </div>
  </aside>

  <!-- Subtle Polite Toast Notification -->
  <div class="toast" id="site-toast" role="status" aria-live="polite" aria-hidden="true">
    <span class="toast-dot" aria-hidden="true"></span>
    <span class="toast-message" id="toast-message"></span>
    <button type="button" class="toast-close" id="toast-close-btn" aria-label="Dismiss notification">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
        <line x1="6" y1="6" x2="18" y2="18"/>
        <line x1="18" y1="6" x2="6" y2="18"/>
      </svg>
    </button>
  </div>`;

  document.body.appendChild(wrapper);
}
