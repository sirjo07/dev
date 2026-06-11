import { BALANCE } from './balance.js';

// État par défaut d'une nouvelle partie. Sérialisable en JSON tel quel.
export function defaultState() {
  return {
    cash: BALANCE.startCash, // argent disponible (jamais négatif, plancher 0)
    day: 0,                  // jours écoulés (float, avance via dt)
    energy: BALANCE.energyMax, // 0 à energyMax
    earned: 0,               // total gagné (cumul des clics)
    spent: 0,                // total prélevé par le coût de la vie
    clicks: 0,               // journées travaillées
    brokeDays: 0,            // jours passés « à sec » (cash à 0)
    milestones: {},          // { m1:true, broke:true, ... } — déclenchements uniques
    done: false              // true quand la phase 1 est terminée
  };
}

export let S = defaultState();

export function resetState() {
  Object.assign(S, defaultState());
}
