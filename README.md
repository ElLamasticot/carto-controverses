# À qui appartiennent les grands fonds du Pacifique ?

Site Vue 3 du rendu « bien commun » (Études des controverses sociotechniques, S5, ISEN) :
les grands fonds marins de Polynésie française face aux projets d’exploitation minière sous-marine.

Le contenu vient de la page Notion « S5 Etudes des controverses sociotechniques » (partie 3, premier jet du rapport).

## Lancer le site

```bash
npm install
npm run dev        # http://localhost:5173
```

Version de production :

```bash
npm run build      # génère le dossier dist/
npm run preview    # sert dist/ en local
```

Le dossier `dist/` peut être déposé tel quel sur n’importe quel hébergement statique (GitHub Pages, Netlify, serveur de l’école…).

## Modifier le contenu

| Quoi | Où |
| --- | --- |
| Noms, promotion, enseignant·es, date | `src/config.js` |
| Introduction, dispositif, frise, enjeux, cadrages, Callon, conclusion | `src/data/content.js` |
| Acteurs (fiches six dimensions, actions, sources), non-humains, alliances | `src/data/acteurs.js` |
| Glossaire et bibliographie | `src/data/annexes.js` |

Dans les textes :

- `**gras**` et `*italique*` sont pris en compte ;
- une référence entre parenthèses, par ex. `(Stewart et al., 2025)`, devient automatiquement un lien vers la bibliographie, à condition que la clé `key` existe dans `annexes.js` ;
- les termes du glossaire listés dans `termPatterns` (AIFM, ZEE, moratoire…) reçoivent une info-bulle.

## Structure

```
src/
  App.vue                 fond océan qui s’assombrit avec la profondeur
  components/
    TheNav.vue            navigation + barre de progression
    DepthGauge.vue        jauge de profondeur (0 → 5 500 m)
    MarineSnow.vue        particules « neige marine » et bioluminescence
    ActorDrawer.vue       panneau latéral des fiches acteurs
    RichText.js           citations cliquables et termes du glossaire
    sections/             une section par partie du rapport
  composables/            état partagé (profondeur, info-bulle, acteur ouvert)
  directives/reveal.js    apparition des éléments au scroll
  data/                   tout le contenu du rapport
```

Les animations respectent le réglage système « réduire les animations ».
