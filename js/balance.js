// TOUTES les constantes d'équilibrage du jeu vivent ici.
// Aucun « nombre magique » ailleurs dans le code.
export const BALANCE = {
  startCash: 5000,          // F CFA de départ
  startAge: 25,             // âge du personnage au départ
  dayPerSecond: 1,          // 1 seconde réelle = 1 jour de jeu
  livingCostPerDay: 1500,   // dépenses de vie, débit continu
  clickBase: 2500,          // gain de base d'un clic (1 journée de boulot)
  energyMax: 100,
  energyCostPerClick: 8,    // fatigue : -8 points d'énergie par clic
  energyRegenPerSec: 7,     // récupération : +7 points par seconde
  energyFloorMult: 0.20,    // gain minimum = 20 % du gain de base (500 F)
  goal: 100000,             // objectif de fin de phase
  tickMs: 100,              // boucle principale : 10 ticks par seconde
  saveEveryMs: 5000,
  lowCashThreshold: 3000,   // sous ce montant, le solde s'affiche en rouge
  tiredThreshold: 25,       // sous 25 % d'énergie : avertissement + barre rouge
  daysPerYear: 365,         // âge affiché = startAge + floor(day / daysPerYear)
  tiredMsgCooldownMs: 8000, // anti-spam des messages de fatigue
  floatXRangePx: 40         // dispersion horizontale des gains flottants
};
