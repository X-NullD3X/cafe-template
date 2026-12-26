/* ==========================================================================
   Brew Guide (Pour-Over vs Espresso + Interactive Guided Timer)
   ========================================================================== */

import { state } from './state.js';
import { byId, $$, escapeHtml, showToast } from './dom.js';

const RING_CIRCUMFERENCE = 2 * Math.PI * 27;

let timerTotalSeconds = 30;
let timerRemaining = 30;
let timerInterval = null;
let timerRunning = false;

function getPhaseCue(craftKey, remaining, total) {
  if (remaining <= 0) {
    return craftKey === 'espresso'
      ? 'Shot complete — glossy hazelnut crema ready to serve.'
      : 'Bloom complete — begin slow concentric pour to 300ml.';
  }
  if (!timerRunning && remaining === total) {
    return craftKey === 'espresso'
      ? 'Ready to pull · target 36g double espresso'
      : 'Ready to bloom · saturate grounds evenly';
  }
  const progress = 1 - remaining / total;
  if (craftKey === 'espresso') {
    if (progress < 0.25) return 'Pre-infusion · first dark drops appearing…';
    if (progress < 0.8) return 'Steady honey-like stream · building sweet crema…';
    return 'Blonding gently — prepare to stop at 36g…';
  }
  if (progress < 0.4) return 'Pour 40ml gently in a slow spiral…';
  if (progress < 0.85) return 'Let coffee dome and release fresh aromatics…';
  return 'Bloom settling — ready for your main pour…';
}

function renderTimerUi() {
  const displayEl = byId('craft-timer-display');
  const ringEl = byId('craft-timer-ring');
  const labelEl = byId('craft-timer-label');
  const phaseEl = byId('craft-timer-phase');
  const toggleBtn = byId('craft-timer-toggle');

  if (displayEl) displayEl.textContent = `${timerRemaining}s`;
  if (labelEl) {
    labelEl.textContent =
      state.activeCraft === 'espresso' ? 'Guided Espresso Pull Timer' : 'Guided Pour-Over Bloom Timer';
  }
  if (phaseEl) {
    phaseEl.textContent = getPhaseCue(state.activeCraft, timerRemaining, timerTotalSeconds);
  }
  if (ringEl) {
    const fractionElapsed = timerTotalSeconds > 0 ? (timerTotalSeconds - timerRemaining) / timerTotalSeconds : 0;
    const offset = RING_CIRCUMFERENCE * fractionElapsed;
    ringEl.style.strokeDasharray = String(RING_CIRCUMFERENCE.toFixed(2));
    ringEl.style.strokeDashoffset = String(offset.toFixed(2));
  }
  if (toggleBtn) {
    if (timerRunning) toggleBtn.textContent = 'Pause';
    else if (timerRemaining === 0) toggleBtn.textContent = 'Again';
    else if (timerRemaining < timerTotalSeconds) toggleBtn.textContent = 'Resume';
    else toggleBtn.textContent = 'Start';
  }
}

export function stopCraftTimer() {
  if (timerInterval) {
    window.clearInterval(timerInterval);
    timerInterval = null;
  }
  timerRunning = false;
}

export function resetCraftTimer(newTotal) {
  stopCraftTimer();
  if (typeof newTotal === 'number' && newTotal > 0) {
    timerTotalSeconds = newTotal;
  }
  timerRemaining = timerTotalSeconds;
  renderTimerUi();
}

function toggleCraftTimer() {
  if (timerRunning) {
    stopCraftTimer();
    renderTimerUi();
    return;
  }
  if (timerRemaining <= 0) timerRemaining = timerTotalSeconds;
  timerRunning = true;
  renderTimerUi();

  timerInterval = window.setInterval(() => {
    timerRemaining = Math.max(0, timerRemaining - 1);
    if (timerRemaining === 0) {
      stopCraftTimer();
      showToast(
        state.activeCraft === 'espresso'
          ? 'Espresso pull complete — enjoy warm.'
          : 'Bloom complete — continue your main pour.'
      );
    }
    renderTimerUi();
  }, 1000);
}

export function renderCraft() {
  const craftData = state.cafe?.crafts?.[state.activeCraft];
  if (!craftData) return;

  const imgEl = byId('craft-image');
  if (imgEl && craftData.image && imgEl.getAttribute('src') !== craftData.image) {
    imgEl.classList.add('is-swapping');
    window.setTimeout(() => {
      imgEl.src = craftData.image;
      if (craftData.imageAlt) imgEl.alt = craftData.imageAlt;
      imgEl.classList.remove('is-swapping');
    }, 110);
  }

  $$('[data-craft]').forEach((btn) => {
    const isSelected = btn.dataset.craft === state.activeCraft;
    btn.classList.toggle('is-active', isSelected);
    btn.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    btn.tabIndex = isSelected ? 0 : -1;
  });

  const mDose = byId('metric-dose');
  const mWater = byId('metric-water');
  const mTemp = byId('metric-temp');
  const mDur = byId('metric-duration');
  if (mDose) mDose.textContent = craftData.metrics.dose;
  if (mWater) mWater.textContent = craftData.metrics.water;
  if (mTemp) mTemp.textContent = craftData.metrics.temperature;
  if (mDur) mDur.textContent = craftData.metrics.duration;

  resetCraftTimer(craftData.timerSeconds || 30);

  const panel = byId('craft-detail-panel');
  if (!panel) return;
  panel.setAttribute('aria-labelledby', `craft-tab-${state.activeCraft}`);

  panel.innerHTML = `
    <div class="ritual-mode-head">
      <h2 class="ritual-mode-title">${escapeHtml(craftData.name)}</h2>
      <span class="ritual-mode-sub">${escapeHtml(craftData.subtitle)}</span>
    </div>

    <ol class="ritual-steps-list">
      ${craftData.steps
        .map(
          (step) => `
          <li class="ritual-step">
            <span class="ritual-step-num tabular">${escapeHtml(step.number)}</span>
            <div>
              <h3 class="ritual-step-title">${escapeHtml(step.title)}</h3>
              <p class="ritual-step-detail">${escapeHtml(step.detail)}</p>
            </div>
          </li>`
        )
        .join('')}
    </ol>

    <div class="ritual-tip">
      <strong>Barista’s Note:</strong> ${escapeHtml(craftData.tip)}
    </div>`;
}

export function bindCraftEvents() {
  $$('[data-craft]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.craft;
      if (!next || next === state.activeCraft) return;
      state.activeCraft = next;
      renderCraft();
    });
  });

  const toggleBtn = byId('craft-timer-toggle');
  if (toggleBtn) toggleBtn.addEventListener('click', toggleCraftTimer);

  const resetBtn = byId('craft-timer-reset');
  if (resetBtn) resetBtn.addEventListener('click', () => resetCraftTimer());
}
