// Système coût de la vie : débit continu, état « à sec ».
import { BALANCE } from '../balance.js';
import { S } from '../state.js';
import { triggerBroke } from '../narrative.js';

export function tickLiving(dt) {
  const cost = BALANCE.livingCostPerDay * BALANCE.dayPerSecond * dt;
  if (S.cash >= cost) {
    S.cash -= cost;
    S.spent += cost;
  } else {
    S.spent += S.cash;
    S.cash = 0;
    S.brokeDays += BALANCE.dayPerSecond * dt;
    triggerBroke();
  }
}
