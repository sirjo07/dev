// Système temps : jours écoulés, âge du personnage.
import { BALANCE } from '../balance.js';
import { S } from '../state.js';

export function tickTime(dt) {
  S.day += BALANCE.dayPerSecond * dt;
}

export function ageOf(state) {
  return BALANCE.startAge + Math.floor(state.day / BALANCE.daysPerYear);
}
