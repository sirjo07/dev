// Sauvegarde localStorage. Try/catch partout (mode privé iOS).
import { S, defaultState } from './state.js';

const KEY = 'jeu-eduf-save';

export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify({ v: 1, state: S }));
  } catch (e) {
    // localStorage indisponible : on joue sans sauvegarde.
  }
}

// Restaure S depuis localStorage. Renvoie true si une partie a été restaurée.
export function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return false;
    const data = JSON.parse(raw);
    const saved = data && typeof data === 'object' && data.state ? data.state : data;
    if (!saved || typeof saved.cash !== 'number') return false;
    // Merge sur l'état par défaut pour tolérer les champs futurs.
    Object.assign(S, defaultState(), saved);
    return true;
  } catch (e) {
    return false;
  }
}

export function clearSave() {
  try {
    localStorage.removeItem(KEY);
  } catch (e) {
    // rien à faire
  }
}
