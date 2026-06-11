// Voix du jeu : messages, jalons narratifs, journal.
// Ce module est autorisé à toucher le DOM (journal uniquement).
import { BALANCE } from './balance.js';
import { S } from './state.js';

const elPrev = document.getElementById('journal-prev');
const elCurrent = document.getElementById('journal-current');

// Formatage des montants pour les textes et l'interface (« 100 000 »).
export function fmt(n) {
  return Math.round(n).toLocaleString('fr-FR');
}

export const OPENING =
  `Abidjan. Tu as ${BALANCE.startAge} ans, ${fmt(BALANCE.startCash)} F en poche, et la vie coûte cher. Au boulot.`;

export const RETURN_MSG =
  `Te revoilà. Pendant ton absence, le temps s'était arrêté. Dans la vraie vie, il ne s'arrête jamais.`;

// Jalons déclenchés sur le total gagné, une seule fois chacun, ordre garanti.
const MILESTONES = [
  { id: 'm1', at: 1, text: `Premier billet gagné. C'est toujours bon, un premier billet.` },
  { id: 'm10k', at: 10000, text: `10 000 F. Mais regarde le compteur rouge : pendant que tu te reposes, la vie continue de prélever.` },
  { id: 'm25k', at: 25000, text: `25 000 F. Tes pouces chauffent déjà. Tu sens que ce rythme n'est pas tenable toute une vie ?` },
  { id: 'm50k', at: 50000, text: `50 000 F. La moitié du chemin. Petit calcul : à ce rythme, la liberté financière arriverait vers tes… 94 ans.` },
  { id: 'm75k', at: 75000, text: `75 000 F. Tu travailles dur. Mais ton argent, lui, dort. Quelqu'un devrait lui trouver un boulot aussi.` }
];

const TIRED_MSGS = [
  `Tu es épuisé. Chaque journée rapporte de moins en moins.`,
  `Corps fatigué, salaire qui baisse. C'est ça, vendre son temps.`,
  `Repose-toi un peu. Mais pendant ce temps… qui paie le loyer ?`
];

const BROKE_MSG =
  `Tu es à sec. Plus un franc. À Abidjan, ça s'appelle « être dans le rouge du rouge ».`;

// Séquence scriptée de fin de phase (délais en ms depuis cash ≥ goal).
const END_SEQUENCE = [
  { at: 0, text: () => `${fmt(BALANCE.goal)} F. Tu t'arrêtes. Tu regardes tes mains.` },
  { at: 2600, text: () => `Combien de journées pour en arriver là ? ${fmt(S.clicks)}. Et la vie t'a déjà repris ${fmt(S.spent)} F.` },
  { at: 5600, text: () => `Travailler plus n'est pas la solution. Il faut que l'argent lui-même se mette au travail.` }
];
const END_REVEAL_AT = 8600;

// Affiche un message dans le journal ; l'ancien message passe en grisé.
export function say(text) {
  if (elCurrent.textContent) elPrev.textContent = elCurrent.textContent;
  elCurrent.textContent = text;
  elCurrent.classList.remove('fade');
  void elCurrent.offsetWidth; // relance l'animation de fondu
  elCurrent.classList.add('fade');
}

// Déclenche au plus un jalon par appel (les seuils sont assez espacés
// pour qu'un seul clic ne puisse pas en franchir deux).
export function checkMilestones() {
  for (const m of MILESTONES) {
    if (S.earned >= m.at && !S.milestones[m.id]) {
      S.milestones[m.id] = true;
      say(m.text);
      return;
    }
  }
}

export function sayTired() {
  say(TIRED_MSGS[Math.floor(Math.random() * TIRED_MSGS.length)]);
}

export function triggerBroke() {
  if (S.milestones.broke) return;
  S.milestones.broke = true;
  say(BROKE_MSG);
}

export function runEndSequence(onReveal) {
  for (const step of END_SEQUENCE) {
    setTimeout(() => say(step.text()), step.at);
  }
  setTimeout(onReveal, END_REVEAL_AT);
}
