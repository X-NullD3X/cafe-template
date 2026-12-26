/* ==========================================================================
   Whisking Ritual (Distinct Usucha/Koicha Visuals + Interactive 18s/30s Timer)
   ========================================================================== */

import { state } from './state.js';
import { byId, $$, escapeHtml, showToast } from './dom.js';

const RING_CIRCUMFERENCE = 2 * Math.PI * 27; // r=27 -> 169.65

let timerTotalSeconds = 18;
let timerRemaining = 18;
let timerInterval = null;
let timerRunning = false;

function getPhaseCue(ritualKey, remaining, total) {
  if (remaining <= 0) {
    return ritualKey === 'koicha'
      ? 'Glossy and ribbon-smooth — ready to sip.'
      : 'Velvet jade micro-foam complete — ready to sip.';
  }
  if (!timerRunning && remaining === total) {
    return ritualKey === 'koicha'
      ? 'Ready to knead · slow figure-eight folds'
      : 'Ready to whisk · brisk wrist M-motion';
  }
  const progress = 1 - remaining / total;
  if (ritualKey === 'koicha') {
    if (progress < 0.4) return 'Fold powder gently into warm emerald paste…';
    if (progress < 0.85) return 'Press & knead slowly — keep surface glossy…';
    return 'Lift the chasen cleanly at the center…';
  }
  if (progress < 0.65) return 'Whisk briskly from the wrist in an M-motion…';
  if (progress < 0.9) return 'Slow to a gentle spiral near the surface…';
  return 'Settle fine micro-foam and lift at center…';
}

function renderTimerUi() {
  const displayEl = byId('ritual-timer-display');
  const ringEl = byId('ritual-timer-ring');
  const labelEl = byId('ritual-timer-label');
  const phaseEl = byId('ritual-timer-phase');
  const toggleBtn = byId('ritual-timer-toggle');

  if (displayEl) displayEl.textContent = `${timerRemaining}s`;
  if (labelEl) {
    labelEl.textContent = state.activeRitual === 'koicha' ? 'Guided Koicha Timer' : 'Guided Usucha Timer';
  }
  if (phaseEl) {
    phaseEl.textContent = getPhaseCue(state.activeRitual, timerRemaining, timerTotalSeconds);
  }
  if (ringEl) {
    const fractionElapsed = timerTotalSeconds > 0 ? (timerTotalSeconds - timerRemaining) / timerTotalSeconds : 0;
    const offset = RING_CIRCUMFERENCE * fractionElapsed;
    ringEl.style.strokeDasharray = String(RING_CIRCUMFERENCE.toFixed(2));
    ringEl.style.strokeDashoffset = String(offset.toFixed(2));
  }
  if (toggleBtn) {
    if (timerRunning) {
      toggleBtn.textContent = 'Pause';
    } else if (timerRemaining === 0) {
      toggleBtn.textContent = 'Again';
    } else if (timerRemaining < timerTotalSeconds) {
      toggleBtn.textContent = 'Resume';
    } else {
      toggleBtn.textContent = 'Start';
    }
  }
}

export function stopRitualTimer() {
  if (timerInterval) {
    window.clearInterval(timerInterval);
    timerInterval = null;
  }
  timerRunning = false;
}

export function resetRitualTimer(newTotal) {
  stopRitualTimer();
  if (typeof newTotal === 'number' && newTotal > 0) {
    timerTotalSeconds = newTotal;
  }
  timerRemaining = timerTotalSeconds;
  renderTimerUi();
}

function toggleRitualTimer() {
  if (timerRunning) {
    stopRitualTimer();
    renderTimerUi();
    return;
  }
  if (timerRemaining <= 0) {
    timerRemaining = timerTotalSeconds;
  }
  timerRunning = true;
  renderTimerUi();

  timerInterval = window.setInterval(() => {
    timerRemaining = Math.max(0, timerRemaining - 1);
    if (timerRemaining === 0) {
      stopRitualTimer();
      showToast(
        state.activeRitual === 'koicha'
          ? 'Koicha kneading complete — enjoy while warm.'
          : 'Usucha whisking complete — enjoy your bowl.'
      );
    }
    renderTimerUi();
  }, 1000);
}

export function renderRitual() {
  const ritualData = state.cafe?.rituals?.[state.activeRitual];
  if (!ritualData) return;

  // Update distinct Usucha vs Koicha artwork with gentle opacity cross-fade
  const ritualImg = byId('ritual-image');
  if (ritualImg && ritualData.image && ritualImg.getAttribute('src') !== ritualData.image) {
    ritualImg.classList.add('is-swapping');
    window.setTimeout(() => {
      ritualImg.src = ritualData.image;
      if (ritualData.imageAlt) ritualImg.alt = ritualData.imageAlt;
      ritualImg.classList.remove('is-swapping');
    }, 110);
  }

  $$('[data-ritual]').forEach((btn) => {
    const isSelected = btn.dataset.ritual === state.activeRitual;
    btn.classList.toggle('is-active', isSelected);
    btn.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    btn.tabIndex = isSelected ? 0 : -1;
  });

  const mMatcha = byId('metric-matcha');
  const mWater = byId('metric-water');
  const mTemp = byId('metric-temp');
  const mDur = byId('metric-duration');
  if (mMatcha) mMatcha.textContent = ritualData.metrics.matcha;
  if (mWater) mWater.textContent = ritualData.metrics.water;
  if (mTemp) mTemp.textContent = ritualData.metrics.temperature;
  if (mDur) mDur.textContent = ritualData.metrics.duration;

  resetRitualTimer(ritualData.timerSeconds || (state.activeRitual === 'koicha' ? 30 : 18));

  const panel = byId('ritual-detail-panel');
  if (!panel) return;
  panel.setAttribute('aria-labelledby', `ritual-tab-${state.activeRitual}`);

  panel.innerHTML = `
    <div class="ritual-mode-head">
      <h3 class="ritual-mode-title">${escapeHtml(ritualData.name)} <span class="ritual-mode-jp" lang="ja">${escapeHtml(ritualData.japanese)}</span></h3>
      <span class="ritual-mode-sub">${escapeHtml(ritualData.subtitle)}</span>
    </div>
    <p class="ritual-mode-desc">${escapeHtml(ritualData.description)}</p>

    <ol class="ritual-steps-list">
      ${ritualData.steps
        .map(
          (step) => `
          <li class="ritual-step">
            <span class="ritual-step-num tabular">${escapeHtml(step.number)}</span>
            <div>
              <h4 class="ritual-step-title">${escapeHtml(step.title)}</h4>
              <p class="ritual-step-detail">${escapeHtml(step.detail)}</p>
            </div>
          </li>`
        )
        .join('')}
    </ol>

    <div class="ritual-tip">
      <strong>Tea Master’s Note:</strong> ${escapeHtml(ritualData.tip)}
    </div>`;
}

export function bindRitualEvents() {
  $$('[data-ritual]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.ritual;
      if (!next || next === state.activeRitual) return;
      state.activeRitual = next;
      renderRitual();
    });
  });

  const toggleBtn = byId('ritual-timer-toggle');
  if (toggleBtn) toggleBtn.addEventListener('click', toggleRitualTimer);

  const resetBtn = byId('ritual-timer-reset');
  if (resetBtn) resetBtn.addEventListener('click', () => resetRitualTimer());
}
