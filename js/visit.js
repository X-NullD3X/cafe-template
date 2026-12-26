/* ==========================================================================
   Visit Section: Portland (PT) Live Counter Hours + Booking & Harvest Forms
   ========================================================================== */

import { state, STORAGE_KEYS, safeStorageGet, safeStorageSet, safeStorageRemove } from './state.js';
import { byId, $$, escapeHtml, showToast } from './dom.js';

const PORTLAND_TZ = 'America/Los_Angeles';
const BOOKING_MAX_DAYS = 60;
const WEEKDAY_MAP = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

let statusIntervalId = null;

/**
 * Computes current wall-clock date/time in Portland, OR (America/Los_Angeles)
 * regardless of the visitor's local system timezone.
 */
export function getPortlandNow(now = new Date()) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: PORTLAND_TZ,
    weekday: 'short',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });

  const parts = Object.fromEntries(formatter.formatToParts(now).map((p) => [p.type, p.value]));
  const hour = Number(parts.hour) % 24;
  const minute = Number(parts.minute);
  const dayIndex = WEEKDAY_MAP[parts.weekday] ?? now.getDay();
  const isoDate = `${parts.year}-${parts.month}-${parts.day}`;

  return {
    dayIndex,
    hour,
    minute,
    totalMinutes: hour * 60 + minute,
    isoDate
  };
}

function addDaysToIso(isoDate, days) {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

export function computeAndRenderCounterStatus(hours) {
  const pill = byId('live-status-pill');
  const textEl = byId('live-status-text');
  if (!pill || !textEl || !Array.isArray(hours) || hours.length < 2) return;

  const pt = getPortlandNow();
  const isWeekend = pt.dayIndex === 0 || pt.dayIndex === 6;
  const todaySchedule = isWeekend ? hours[1] : hours[0];

  const [openH, openM] = todaySchedule.open.split(':').map(Number);
  const [closeH, closeM] = todaySchedule.close.split(':').map(Number);
  const openMinutes = openH * 60 + openM;
  const closeMinutes = closeH * 60 + closeM;

  const isOpen = pt.totalMinutes >= openMinutes && pt.totalMinutes < closeMinutes;
  pill.classList.toggle('is-closed', !isOpen);

  if (isOpen) {
    textEl.textContent = `Open Now in Portland · ${todaySchedule.display} PT`;
  } else if (pt.totalMinutes < openMinutes) {
    textEl.textContent = `Quiet Hours · Opens Today at ${todaySchedule.display.split('–')[0].trim()} PT`;
  } else {
    const tomorrowIndex = (pt.dayIndex + 1) % 7;
    const tomorrowWeekend = tomorrowIndex === 0 || tomorrowIndex === 6;
    const nextSchedule = tomorrowWeekend ? hours[1] : hours[0];
    textEl.textContent = `Quiet Hours · Opens Tomorrow at ${nextSchedule.display.split('–')[0].trim()} PT`;
  }
}

export function renderLocationAndStatus() {
  const location = state.cafe?.location;
  const assets = state.cafe?.assets;
  if (!location) return;

  const visitImg = byId('visit-image');
  if (visitImg && assets && assets.interior) visitImg.src = assets.interior;

  const addressEl = byId('visit-address');
  if (addressEl) {
    addressEl.innerHTML = `${escapeHtml(location.addressLine1)}<br>${escapeHtml(location.addressLine2)}`;
  }

  const contactEl = byId('visit-contact');
  if (contactEl) contactEl.textContent = `${location.phone} · ${location.email}`;

  const etiquetteEl = byId('visit-etiquette');
  if (etiquetteEl && location.etiquette) etiquetteEl.textContent = location.etiquette;

  const footerOrigin = byId('footer-origin');
  if (footerOrigin && location.originCredit) footerOrigin.textContent = location.originCredit;

  const hoursList = byId('visit-hours-list');
  if (hoursList && Array.isArray(location.hours)) {
    hoursList.innerHTML = location.hours
      .map(
        (row) => `
        <li>
          <span>${escapeHtml(row.days)}</span>
          <span class="tabular">${escapeHtml(row.display)}</span>
        </li>`
      )
      .join('');
  }

  computeAndRenderCounterStatus(location.hours);

  if (statusIntervalId) window.clearInterval(statusIntervalId);
  statusIntervalId = window.setInterval(() => {
    computeAndRenderCounterStatus(location.hours);
    syncTimeWindowAvailability();
  }, 60000);
}

/* Sync radio pill selection + roving tabindex */
function selectRadioPill(group, targetBtn) {
  if (!group || !targetBtn || targetBtn.disabled) return;
  $$('.choice-pill', group).forEach((pill) => {
    const selected = pill === targetBtn;
    pill.classList.toggle('is-selected', selected);
    pill.setAttribute('aria-checked', selected ? 'true' : 'false');
    pill.tabIndex = selected ? 0 : -1;
  });
}

function syncTimeWindowAvailability() {
  const dateInput = byId('visit-date');
  const windowGroup = byId('time-window-group');
  const noteEl = byId('time-window-note');
  if (!dateInput || !windowGroup) return;

  const pt = getPortlandNow();
  const isToday = dateInput.value === pt.isoDate;
  const pills = $$('.choice-pill', windowGroup);
  let enabledPills = [];

  pills.forEach((pill) => {
    const cutoff = Number(pill.dataset.cutoffMinutes || 0);
    const expired = isToday && cutoff > 0 && pt.totalMinutes >= cutoff;
    pill.disabled = expired;
    if (expired) {
      pill.classList.remove('is-selected');
      pill.setAttribute('aria-checked', 'false');
      pill.tabIndex = -1;
    } else {
      enabledPills.push(pill);
    }
  });

  if (enabledPills.length === 0) {
    if (noteEl) {
      noteEl.textContent = 'Today’s counter windows have passed in Portland—select tomorrow or another upcoming date.';
      noteEl.hidden = false;
    }
    return;
  }

  if (noteEl) noteEl.hidden = true;

  const currentSelected = enabledPills.find((p) => p.classList.contains('is-selected'));
  if (!currentSelected) {
    selectRadioPill(windowGroup, enabledPills[0]);
  }
}

function showSeatConfirmation(record) {
  const seatForm = byId('seat-request-form');
  const seatConf = byId('seat-confirmation');
  const codeEl = byId('seat-conf-code');
  const summaryEl = byId('seat-conf-summary');
  if (!seatForm || !seatConf) return;

  const guestLabel = String(record.partySize) === '1' ? '1 guest' : `${record.partySize} guests`;
  if (codeEl) codeEl.textContent = `Request #${record.code}`;
  if (summaryEl) {
    summaryEl.textContent = `${record.guestName} · ${guestLabel} on ${record.visitDate} during ${record.timeWindow} (${record.flight}).`;
  }
  seatForm.hidden = true;
  seatConf.hidden = false;
}

function showHarvestConfirmation(email) {
  const harvestForm = byId('harvest-letter-form');
  const harvestConf = byId('harvest-confirmation');
  const summaryEl = byId('harvest-conf-summary');
  if (!harvestForm || !harvestConf) return;

  if (summaryEl) {
    summaryEl.textContent = `We’ve noted ${email} for our next Uji micro-lot arrival and seasonal wagashi release.`;
  }
  harvestForm.hidden = true;
  harvestConf.hidden = false;
}

export function initVisitForms() {
  const dateInput = byId('visit-date');
  const pt = getPortlandNow();
  const maxDate = addDaysToIso(pt.isoDate, BOOKING_MAX_DAYS);

  if (dateInput) {
    dateInput.min = pt.isoDate;
    dateInput.max = maxDate;
    // If all today's windows already passed in Portland, default to tomorrow
    const defaultDate = pt.totalMinutes >= 990 ? addDaysToIso(pt.isoDate, 1) : pt.isoDate;
    dateInput.value = defaultDate;
    dateInput.addEventListener('change', syncTimeWindowAvailability);
  }
  syncTimeWindowAvailability();

  // Counter card tabs with roving tabindex
  const tabSeat = byId('tab-seat-request');
  const tabHarvest = byId('tab-harvest-letter');
  const panelSeat = byId('panel-seat-request');
  const panelHarvest = byId('panel-harvest-letter');

  function switchVisitTab(which) {
    const isSeat = which === 'seat';
    if (tabSeat) {
      tabSeat.classList.toggle('is-active', isSeat);
      tabSeat.setAttribute('aria-selected', isSeat ? 'true' : 'false');
      tabSeat.tabIndex = isSeat ? 0 : -1;
    }
    if (panelSeat) panelSeat.hidden = !isSeat;

    if (tabHarvest) {
      tabHarvest.classList.toggle('is-active', !isSeat);
      tabHarvest.setAttribute('aria-selected', !isSeat ? 'true' : 'false');
      tabHarvest.tabIndex = !isSeat ? 0 : -1;
    }
    if (panelHarvest) panelHarvest.hidden = isSeat;
  }

  if (tabSeat) tabSeat.addEventListener('click', () => switchVisitTab('seat'));
  if (tabHarvest) tabHarvest.addEventListener('click', () => switchVisitTab('harvest'));

  // Bind radio pill groups
  ['party-size-group', 'time-window-group', 'flight-choice-group'].forEach((groupId) => {
    const group = byId(groupId);
    if (!group) return;
    group.addEventListener('click', (event) => {
      const btn = event.target.closest('.choice-pill');
      if (!btn || btn.disabled) return;
      selectRadioPill(group, btn);
    });
  });

  // Hydrate saved seat request & harvest subscription from localStorage on load
  const savedSeats = safeStorageGet(STORAGE_KEYS.seatRequest, []);
  if (Array.isArray(savedSeats) && savedSeats.length > 0) {
    const latest = savedSeats[0];
    if (latest && latest.code && latest.guestName && latest.visitDate && latest.visitDate >= pt.isoDate) {
      showSeatConfirmation(latest);
    }
  }

  const savedHarvest = safeStorageGet(STORAGE_KEYS.harvestEmail, null);
  if (savedHarvest && typeof savedHarvest.email === 'string' && savedHarvest.email.includes('@')) {
    showHarvestConfirmation(savedHarvest.email);
  }

  // Seat Request submit
  const seatForm = byId('seat-request-form');
  const seatError = byId('seat-form-error');
  const seatConf = byId('seat-confirmation');

  if (seatForm && seatError) {
    seatForm.addEventListener('submit', (event) => {
      event.preventDefault();
      seatError.hidden = true;

      const guestInput = byId('guest-name');
      const guestName = (guestInput?.value || '').trim();
      const visitDate = (dateInput?.value || '').trim();
      const partyBtn = byId('party-size-group')?.querySelector('.choice-pill.is-selected');
      const windowBtn = byId('time-window-group')?.querySelector('.choice-pill.is-selected:not([disabled])');
      const flightBtn = byId('flight-choice-group')?.querySelector('.choice-pill.is-selected');

      const currentPt = getPortlandNow();
      const currentMax = addDaysToIso(currentPt.isoDate, BOOKING_MAX_DAYS);

      if (!guestName) {
        seatError.textContent = 'Please share a name for your counter seat note.';
        seatError.hidden = false;
        guestInput?.focus();
        return;
      }

      if (!visitDate || visitDate < currentPt.isoDate || visitDate > currentMax) {
        seatError.textContent = `Please choose a date between today and ${currentMax}.`;
        seatError.hidden = false;
        dateInput?.focus();
        return;
      }

      if (!windowBtn) {
        seatError.textContent = 'Today’s seating windows have passed—please choose another date.';
        seatError.hidden = false;
        dateInput?.focus();
        return;
      }

      const partySize = partyBtn ? partyBtn.dataset.party : '2';
      const timeWindow = windowBtn.dataset.window;
      const flight = flightBtn ? flightBtn.dataset.flight : 'Order at Counter';
      const code = `TEA-${Math.floor(120 + Math.random() * 860)}`;

      const record = {
        code,
        guestName,
        partySize,
        visitDate,
        timeWindow,
        flight,
        createdAt: new Date().toISOString()
      };
      const existingRaw = safeStorageGet(STORAGE_KEYS.seatRequest, []);
      const existing = Array.isArray(existingRaw) ? existingRaw : [];
      existing.unshift(record);
      safeStorageSet(STORAGE_KEYS.seatRequest, existing.slice(0, 5));

      showSeatConfirmation(record);
      showToast(`Tea counter seat request #${code} saved`);
    });
  }

  const seatResetBtn = byId('seat-reset-btn');
  if (seatResetBtn && seatForm && seatConf) {
    seatResetBtn.addEventListener('click', () => {
      safeStorageRemove(STORAGE_KEYS.seatRequest);
      seatConf.hidden = true;
      seatForm.hidden = false;
      const guestInput = byId('guest-name');
      if (guestInput) {
        guestInput.value = '';
        guestInput.focus();
      }
      syncTimeWindowAvailability();
    });
  }

  // Harvest Letter submit
  const harvestForm = byId('harvest-letter-form');
  const harvestError = byId('harvest-form-error');
  const harvestConf = byId('harvest-confirmation');

  if (harvestForm && harvestError) {
    harvestForm.addEventListener('submit', (event) => {
      event.preventDefault();
      harvestError.hidden = true;

      const emailInput = byId('harvest-email');
      const email = (emailInput?.value || '').trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(email)) {
        harvestError.textContent = 'Please enter a valid email address for our seasonal harvest letter.';
        harvestError.hidden = false;
        emailInput?.focus();
        return;
      }

      safeStorageSet(STORAGE_KEYS.harvestEmail, { email, subscribedAt: new Date().toISOString() });
      showHarvestConfirmation(email);
      showToast('Joined the Seasonal Harvest Letter');
    });
  }

  const harvestResetBtn = byId('harvest-reset-btn');
  if (harvestResetBtn && harvestForm && harvestConf) {
    harvestResetBtn.addEventListener('click', () => {
      safeStorageRemove(STORAGE_KEYS.harvestEmail);
      harvestConf.hidden = true;
      harvestForm.hidden = false;
      const emailInput = byId('harvest-email');
      if (emailInput) {
        emailInput.value = '';
        emailInput.focus();
      }
    });
  }
}
