/* ==========================================================================
   Visit Section: Configurable Timezone Live Hours + Reservations & Newsletter
   ========================================================================== */

import { state, STORAGE_KEYS, safeStorageGet, safeStorageSet, safeStorageRemove } from './state.js';
import { byId, $$, escapeHtml, showToast } from './dom.js';

const BOOKING_MAX_DAYS = 60;
const WEEKDAY_MAP = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

let statusIntervalId = null;

function getCafeTimezone() {
  return state.cafe?.location?.timezone || 'America/Los_Angeles';
}

export function getCafeNow(now = new Date()) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: getCafeTimezone(),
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

  const now = getCafeNow();
  const tzLabel = state.cafe?.location?.timezoneLabel || 'PT';
  const isWeekend = now.dayIndex === 0 || now.dayIndex === 6;
  const todaySchedule = isWeekend ? hours[1] : hours[0];

  const [openH, openM] = todaySchedule.open.split(':').map(Number);
  const [closeH, closeM] = todaySchedule.close.split(':').map(Number);
  const openMinutes = openH * 60 + openM;
  const closeMinutes = closeH * 60 + closeM;

  const isOpen = now.totalMinutes >= openMinutes && now.totalMinutes < closeMinutes;
  pill.classList.toggle('is-closed', !isOpen);

  if (isOpen) {
    textEl.textContent = `Open Now · ${todaySchedule.display} ${tzLabel}`;
  } else if (now.totalMinutes < openMinutes) {
    textEl.textContent = `Closed · Opens Today at ${todaySchedule.display.split('–')[0].trim()} ${tzLabel}`;
  } else {
    const tomorrowIndex = (now.dayIndex + 1) % 7;
    const tomorrowWeekend = tomorrowIndex === 0 || tomorrowIndex === 6;
    const nextSchedule = tomorrowWeekend ? hours[1] : hours[0];
    textEl.textContent = `Closed · Opens Tomorrow at ${nextSchedule.display.split('–')[0].trim()} ${tzLabel}`;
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

  const now = getCafeNow();
  const isToday = dateInput.value === now.isoDate;
  const pills = $$('.choice-pill', windowGroup);
  const enabledPills = [];

  pills.forEach((pill) => {
    const cutoff = Number(pill.dataset.cutoffMinutes || 0);
    const expired = isToday && cutoff > 0 && now.totalMinutes >= cutoff;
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
      noteEl.textContent = 'Today’s reservation windows have passed—please choose tomorrow or another upcoming date.';
      noteEl.hidden = false;
    }
    return;
  }

  if (noteEl) noteEl.hidden = true;

  const currentSelected = enabledPills.find((p) => p.classList.contains('is-selected'));
  if (!currentSelected) selectRadioPill(windowGroup, enabledPills[0]);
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
    summaryEl.textContent = `${record.guestName} · ${guestLabel} on ${record.visitDate} during ${record.timeWindow} (${record.seating}).`;
  }
  seatForm.hidden = true;
  seatConf.hidden = false;
}

function showNewsletterConfirmation(email) {
  const form = byId('newsletter-form');
  const conf = byId('newsletter-confirmation');
  const summaryEl = byId('newsletter-conf-summary');
  if (!form || !conf) return;

  if (summaryEl) {
    summaryEl.textContent = `We’ve added ${email} for seasonal menu drops and fresh roast arrivals.`;
  }
  form.hidden = true;
  conf.hidden = false;
}

export function initVisitForms() {
  const dateInput = byId('visit-date');
  const now = getCafeNow();
  const maxDate = addDaysToIso(now.isoDate, BOOKING_MAX_DAYS);

  if (dateInput) {
    dateInput.min = now.isoDate;
    dateInput.max = maxDate;
    const defaultDate = now.totalMinutes >= 1020 ? addDaysToIso(now.isoDate, 1) : now.isoDate;
    dateInput.value = defaultDate;
    dateInput.addEventListener('change', syncTimeWindowAvailability);
  }
  syncTimeWindowAvailability();

  const tabSeat = byId('tab-seat-request');
  const tabNewsletter = byId('tab-newsletter');
  const panelSeat = byId('panel-seat-request');
  const panelNewsletter = byId('panel-newsletter');

  function switchVisitTab(which) {
    const isSeat = which === 'seat';
    if (tabSeat) {
      tabSeat.classList.toggle('is-active', isSeat);
      tabSeat.setAttribute('aria-selected', isSeat ? 'true' : 'false');
      tabSeat.tabIndex = isSeat ? 0 : -1;
    }
    if (panelSeat) panelSeat.hidden = !isSeat;

    if (tabNewsletter) {
      tabNewsletter.classList.toggle('is-active', !isSeat);
      tabNewsletter.setAttribute('aria-selected', !isSeat ? 'true' : 'false');
      tabNewsletter.tabIndex = !isSeat ? 0 : -1;
    }
    if (panelNewsletter) panelNewsletter.hidden = isSeat;
  }

  if (tabSeat) tabSeat.addEventListener('click', () => switchVisitTab('seat'));
  if (tabNewsletter) tabNewsletter.addEventListener('click', () => switchVisitTab('newsletter'));

  ['party-size-group', 'time-window-group', 'seating-choice-group'].forEach((groupId) => {
    const group = byId(groupId);
    if (!group) return;
    group.addEventListener('click', (event) => {
      const btn = event.target.closest('.choice-pill');
      if (!btn || btn.disabled) return;
      selectRadioPill(group, btn);
    });
  });

  // Restore saved reservation & newsletter state on reload
  const savedSeats = safeStorageGet(STORAGE_KEYS.reservation, []);
  if (Array.isArray(savedSeats) && savedSeats.length > 0) {
    const latest = savedSeats[0];
    if (latest && latest.code && latest.guestName && latest.visitDate && latest.visitDate >= now.isoDate) {
      showSeatConfirmation(latest);
    }
  }

  const savedNews = safeStorageGet(STORAGE_KEYS.newsletter, null);
  if (savedNews && typeof savedNews.email === 'string' && savedNews.email.includes('@')) {
    showNewsletterConfirmation(savedNews.email);
  }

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
      const seatingBtn = byId('seating-choice-group')?.querySelector('.choice-pill.is-selected');

      const currentNow = getCafeNow();
      const currentMax = addDaysToIso(currentNow.isoDate, BOOKING_MAX_DAYS);

      if (!guestName) {
        seatError.textContent = 'Please enter a name for your reservation request.';
        seatError.hidden = false;
        guestInput?.focus();
        return;
      }

      if (!visitDate || visitDate < currentNow.isoDate || visitDate > currentMax) {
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
      const seating = seatingBtn ? seatingBtn.dataset.seating : 'Dining Room Table';
      const code = `LND-${Math.floor(120 + Math.random() * 860)}`;

      const record = {
        code,
        guestName,
        partySize,
        visitDate,
        timeWindow,
        seating,
        createdAt: new Date().toISOString()
      };
      const existingRaw = safeStorageGet(STORAGE_KEYS.reservation, []);
      const existing = Array.isArray(existingRaw) ? existingRaw : [];
      existing.unshift(record);
      safeStorageSet(STORAGE_KEYS.reservation, existing.slice(0, 5));

      showSeatConfirmation(record);
      showToast(`Table reservation request #${code} saved`);
    });
  }

  const seatResetBtn = byId('seat-reset-btn');
  if (seatResetBtn && seatForm && seatConf) {
    seatResetBtn.addEventListener('click', () => {
      safeStorageRemove(STORAGE_KEYS.reservation);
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

  const newsletterForm = byId('newsletter-form');
  const newsletterError = byId('newsletter-form-error');
  const newsletterConf = byId('newsletter-confirmation');

  if (newsletterForm && newsletterError) {
    newsletterForm.addEventListener('submit', (event) => {
      event.preventDefault();
      newsletterError.hidden = true;

      const emailInput = byId('newsletter-email');
      const email = (emailInput?.value || '').trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(email)) {
        newsletterError.textContent = 'Please enter a valid email address.';
        newsletterError.hidden = false;
        emailInput?.focus();
        return;
      }

      safeStorageSet(STORAGE_KEYS.newsletter, { email, subscribedAt: new Date().toISOString() });
      showNewsletterConfirmation(email);
      showToast('Subscribed to the cafe newsletter');
    });
  }

  const newsletterResetBtn = byId('newsletter-reset-btn');
  if (newsletterResetBtn && newsletterForm && newsletterConf) {
    newsletterResetBtn.addEventListener('click', () => {
      safeStorageRemove(STORAGE_KEYS.newsletter);
      newsletterConf.hidden = true;
      newsletterForm.hidden = false;
      const emailInput = byId('newsletter-email');
      if (emailInput) {
        emailInput.value = '';
        emailInput.focus();
      }
    });
  }
}
