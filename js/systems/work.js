// Système travail : clic, fatigue, gains flottants.
// Ce module est autorisé à toucher le DOM (gains flottants uniquement).
import { BALANCE } from '../balance.js';
import { S } from '../state.js';
import { checkMilestones, fmt, sayTired } from '../narrative.js';

const floatsEl = document.getElementById('floats');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let lastTiredMsgAt = -Infinity;

// Gain du prochain clic, selon l'énergie restante (plancher à energyFloorMult).
export function clickGain() {
  const mult = Math.max(BALANCE.energyFloorMult, S.energy / BALANCE.energyMax);
  return Math.round(BALANCE.clickBase * mult);
}

export function work() {
  if (S.done) return;
  const gain = clickGain();
  S.cash += gain;
  S.earned += gain;
  S.clicks += 1;
  S.energy = Math.max(0, S.energy - BALANCE.energyCostPerClick);
  spawnFloat(gain);
  checkMilestones();
  const now = performance.now();
  if (S.energy <= BALANCE.tiredThreshold && now - lastTiredMsgAt > BALANCE.tiredMsgCooldownMs) {
    lastTiredMsgAt = now;
    sayTired();
  }
}

export function regenEnergy(dt) {
  S.energy = Math.min(BALANCE.energyMax, S.energy + BALANCE.energyRegenPerSec * dt);
}

function spawnFloat(gain) {
  if (reducedMotion.matches) return;
  const el = document.createElement('span');
  el.className = 'float mono';
  el.textContent = `+${fmt(gain)} F`;
  const offset = Math.round((Math.random() * 2 - 1) * BALANCE.floatXRangePx);
  el.style.left = `calc(50% + ${offset}px)`;
  el.addEventListener('animationend', () => el.remove());
  floatsEl.appendChild(el);
}
