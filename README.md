# Jeu d'éducation financière UEMOA — Jalon 1

Phase 1 « Le Travailleur » : incremental game inspiré d'Universal Paperclips.
Tu cliques pour travailler, la vie coûte 1 500 F/jour, la fatigue plafonne tes
gains. Objectif : mettre 100 000 F de côté.

## Lancer le jeu

Aucun build, aucune dépendance : ouvrir `index.html` dans un navigateur
(ou servir le dossier tel quel, ex. `python3 -m http.server`).
Déployable directement sur Vercel.

## Structure

- `index.html` / `css/style.css` — page et styles (mobile-first, 360-430 px)
- `js/balance.js` — toutes les constantes d'équilibrage
- `js/state.js` — état du jeu `S`, sérialisable en JSON
- `js/narrative.js` — messages, jalons narratifs, journal
- `js/systems/` — travail/fatigue, coût de la vie, temps
- `js/ui.js` — rendu de `S` vers le DOM (aucune logique de jeu)
- `js/save.js` — sauvegarde localStorage (clé `jeu-eduf-save`)
- `js/main.js` — boucle principale (`dt`), câblage, pause onglet caché
