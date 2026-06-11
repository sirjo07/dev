// render() : lecture de S → DOM. Aucune logique de jeu ici.
import { BALANCE } from './balance.js';
import { fmt } from './narrative.js';
import { clickGain } from './systems/work.js';
import { ageOf } from './systems/time.js';

const $ = (id) => document.getElementById(id);

const els = {
  age: $('age'),
  day: $('day'),
  cash: $('cash'),
  drainText: $('drain-text'),
  workBtn: $('work-btn'),
  workGain: $('work-gain'),
  energyBar: $('energy-bar'),
  energyPct: $('energy-pct'),
  tiredWarning: $('tired-warning'),
  goalLabel: $('goal-label'),
  goalBar: $('goal-bar'),
  goalPct: $('goal-pct'),
  statEarned: $('stat-earned'),
  statSpent: $('stat-spent'),
  statClicks: $('stat-clicks'),
  statBroke: $('stat-broke'),
  phase2Card: $('phase2-card'),
  resetLink: $('reset-link')
};

// Textes statiques dérivés des constantes d'équilibrage.
export function initUI() {
  els.drainText.textContent = `−${fmt(BALANCE.livingCostPerDay)} F / jour · coût de la vie`;
  els.goalLabel.textContent = `Objectif : mettre ${fmt(BALANCE.goal)} F de côté`;
}

export function bindUI({ onWork, onReset }) {
  els.workBtn.addEventListener('click', onWork);
  els.resetLink.addEventListener('click', (e) => {
    e.preventDefault();
    onReset();
  });
}

export function revealPhase2() {
  els.phase2Card.classList.remove('hidden');
  els.phase2Card.classList.add('reveal');
}

export function render(S) {
  els.age.textContent = ageOf(S);
  els.day.textContent = Math.floor(S.day);

  els.cash.textContent = `${fmt(S.cash)} F`;
  els.cash.classList.toggle('low', S.cash < BALANCE.lowCashThreshold);

  els.workBtn.disabled = S.done;
  els.workGain.textContent = `+${fmt(clickGain())} F`;

  const energyPct = (S.energy / BALANCE.energyMax) * 100;
  const tired = S.energy <= BALANCE.tiredThreshold;
  els.energyBar.style.width = `${energyPct}%`;
  els.energyBar.classList.toggle('low', tired);
  els.energyPct.textContent = `${Math.round(energyPct)} %`;
  els.tiredWarning.classList.toggle('hidden', !tired);

  const goalPct = Math.min(100, (S.cash / BALANCE.goal) * 100);
  els.goalBar.style.width = `${goalPct}%`;
  els.goalPct.textContent = `${Math.floor(goalPct)} %`;

  els.statEarned.textContent = `${fmt(S.earned)} F`;
  els.statSpent.textContent = `${fmt(S.spent)} F`;
  els.statClicks.textContent = S.clicks;
  els.statBroke.textContent = Math.floor(S.brokeDays);
}
