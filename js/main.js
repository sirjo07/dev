// Boucle principale, câblage des modules, pause.
import { BALANCE } from './balance.js';
import { S } from './state.js';
import { OPENING, RETURN_MSG, runEndSequence, say } from './narrative.js';
import { work, regenEnergy } from './systems/work.js';
import { tickLiving } from './systems/living.js';
import { tickTime } from './systems/time.js';
import { initUI, bindUI, render, revealPhase2 } from './ui.js';
import { save, load, clearSave } from './save.js';

let timer = null;
let lastT = 0;
let saveAccMs = 0;

function tick() {
  const now = performance.now();
  const dt = (now - lastT) / 1000;
  lastT = now;
  if (!S.done) {
    tickTime(dt);
    tickLiving(dt);
    regenEnergy(dt);
    checkGoal();
    saveAccMs += dt * 1000;
    if (saveAccMs >= BALANCE.saveEveryMs) {
      saveAccMs = 0;
      save();
    }
  }
  render(S);
}

function checkGoal() {
  if (S.done || S.cash < BALANCE.goal) return;
  S.done = true;
  save();
  runEndSequence(() => {
    revealPhase2();
    save();
  });
}

function startLoop() {
  if (timer !== null) return;
  lastT = performance.now();
  timer = setInterval(tick, BALANCE.tickMs);
}

function stopLoop() {
  if (timer === null) return;
  clearInterval(timer);
  timer = null;
}

function onWork() {
  work();
  checkGoal();
  render(S);
}

function onReset() {
  if (!window.confirm('Recommencer ? Toute ta progression sera effacée.')) return;
  clearSave();
  window.location.reload();
}

function init() {
  initUI();
  bindUI({ onWork, onReset });

  if (load()) {
    say(RETURN_MSG);
    if (S.done) revealPhase2();
  } else {
    say(OPENING);
  }
  render(S);

  // Onglet caché → boucle en pause (temps, dépenses, énergie gelés).
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopLoop();
    else startLoop();
  });

  startLoop();
}

init();
