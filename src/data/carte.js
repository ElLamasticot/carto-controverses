// Carte du Pacifique central (projection équirectangulaire).
// Coordonnées : [latitude, longitude] en degrés décimaux (ouest négatif).
// Les ZEE sont des approximations : cercles de 200 milles nautiques autour
// des îles principales, sans les frontières maritimes négociées.

export const VIEW = { lonMin: -170, lonMax: -98, latMax: 25, latMin: -29, scale: 14 }

export const pays = [
  {
    id: 'pf',
    nom: 'Polynésie française',
    couleur: 'var(--c-sci)',
    label: { at: [-13.2, -141.6], texte: 'POLYNÉSIE FRANÇAISE' },
    iles: [
      [-17.65, -149.43], [-17.53, -149.83], [-16.5, -151.74], [-16.83, -151.43], [-16.73, -151.0],
      [-16.45, -152.25], [-8.86, -140.14], [-9.77, -139.0], [-9.4, -140.08], [-10.47, -138.64],
      [-15.12, -147.65], [-16.3, -145.6], [-16.6, -143.7], [-18.1, -140.9], [-17.4, -145.5],
      [-21.83, -138.9], [-23.12, -134.97], [-23.36, -149.48], [-22.45, -151.35], [-23.87, -147.66],
      [-27.6, -144.33], [-22.65, -152.8], [-14.45, -145.03], [-20.78, -138.57], [-14.17, -141.25], [-18.3, -137.0]
    ],
    archipels: [
      { nom: 'Société', at: [-18.6, -151.2] },
      { nom: 'Tuamotu', at: [-15.0, -143.4] },
      { nom: 'Marquises', at: [-7.6, -139.6] },
      { nom: 'Australes', at: [-24.9, -150.4] },
      { nom: 'Gambier', at: [-24.3, -134.6] }
    ]
  },
  {
    id: 'cook',
    nom: 'Îles Cook',
    couleur: 'var(--c-eco)',
    label: { at: [-24.8, -161.2], texte: 'ÎLES COOK' },
    iles: [
      [-9.0, -158.05], [-10.4, -161.0], [-10.03, -161.09], [-10.88, -165.85], [-13.25, -163.1],
      [-18.86, -159.78], [-21.23, -159.78], [-21.93, -157.93], [-20.0, -158.12], [-18.05, -163.16]
    ],
    archipels: [{ nom: 'Penrhyn', at: [-8.2, -158.05] }]
  },
  {
    id: 'kir',
    nom: 'Kiribati (îles de la Ligne)',
    couleur: 'var(--c-pol)',
    label: { at: [-1.4, -150.5], texte: 'KIRIBATI' },
    iles: [
      [1.87, -157.4], [3.86, -159.36], [4.68, -160.4], [-4.0, -154.98], [-5.63, -155.9],
      [-9.96, -150.21], [-10.06, -152.31], [-11.43, -151.82]
    ],
    archipels: [{ nom: 'Îles de la Ligne', at: [2.6, -155.2] }]
  },
  {
    id: 'usa',
    nom: 'Hawaï (États-Unis)',
    couleur: 'var(--c-jur)',
    label: { at: [23.6, -153.4], texte: 'HAWAÏ (É.-U.)' },
    iles: [[19.6, -155.5], [20.8, -156.3], [21.45, -157.98], [22.05, -159.5]],
    archipels: []
  }
]

// Côte pacifique du Mexique (simplifiée) : Basse-Californie puis continent.
export const mexique = {
  baja: [[25, -112.4], [24.6, -112.1], [23.6, -111.2], [22.88, -109.91], [23.6, -109.5], [24.15, -110.3], [25, -110.9]],
  continent: [[25, -108.4], [24, -107.6], [23.2, -106.4], [21.5, -105.2], [20.6, -105.3], [19.1, -104.3], [18.1, -102.2], [17.4, -101], [16.8, -99.9], [16.4, -98]]
}

// Zones (contours indicatifs)
export const zones = [
  {
    id: 'ccz',
    nom: 'Zone de Clarion-Clipperton',
    poly: [[22, -118], [12, -112.5], [1, -150], [11, -158.5]],
    labelAt: [10.4, -136],
    kicker: 'Haute mer · régime de l’AIFM',
    texte:
      'Environ 6 millions de km² entre Hawaï et le Mexique, où se concentrent les efforts de l’industrie. En 2022, un essai industriel y a remonté plus de 3 000 tonnes de nodules à 4 280 m de profondeur (Stewart et al., 2025).'
  },
  {
    id: 'penrhyn',
    nom: 'Bassin de South Penrhyn',
    centre: [-14.0, -156.8],
    rayon: 1.6,
    labelAt: [-14.0, -156.8],
    kicker: 'Haute mer · demande d’ADSM',
    texte:
      'Une poche de haute mer entre les ZEE des îles Cook, de Kiribati et de la Polynésie. American Deep Sea Minerals y demande une licence d’exploration sur environ 100 000 km², instruite par la NOAA selon le seul droit américain, sans passer par l’AIFM (NOAA, 2026). La zone borde une réserve intégrale du réseau polynésien Tainui Atea (Outremers 360, 2026a).'
  }
]

// Points d'intérêt (cliquables)
export const reperes = [
  {
    id: 'pf',
    at: [-17.65, -149.43],
    nom: 'Polynésie française',
    kicker: 'Collectivité autonome · Papeete',
    texte:
      'Le statut d’autonomie (2004) lui confie ses ressources marines, sauf les matières premières stratégiques. Moratoire sur l’exploitation de ses grands fonds depuis décembre 2022, voté par 45 voix contre 11 (Outremers 360, 2022). En 2026, son gouvernement demande à l’État et à la NOAA de bloquer le projet voisin (Outremers 360, 2026a).'
  },
  {
    id: 'cook',
    at: [-9.0, -158.05],
    nom: 'Îles Cook · Penrhyn',
    kicker: 'État riverain',
    texte:
      'Les îles Cook ont délivré trois licences d’exploration dans leur propre ZEE et coopèrent avec les États-Unis, qui investissent 101 millions de dollars dans le port de Penrhyn (Samoa News, 2026). Leur position officielle sur la demande d’ADSM n’est pas publique (Alberts, 2026).'
  },
  {
    id: 'kir',
    at: [-10.06, -152.31],
    nom: 'Kiribati',
    kicker: 'État riverain',
    texte:
      'Le 30 juillet 2026, deux comités nationaux examinent le projet d’ADSM, constatent qu’il leur manque le dossier complet et demandent des informations techniques à l’entreprise.'
  },
  {
    id: 'usa',
    at: [21.45, -157.98],
    nom: 'États-Unis',
    kicker: 'Hors Convention de 1982',
    texte:
      'Les États-Unis n’ont pas ratifié la Convention de 1982 : depuis 1980, ils appliquent leur propre loi, par la NOAA. Un décret d’avril 2025 demande d’accélérer l’instruction des licences (Congressional Research Service, 2026).'
  }
]

export const noteCarte =
  'Contours indicatifs : ZEE tracées à 200 milles nautiques des îles principales, sans les frontières maritimes négociées ; emplacement de la zone visée par ADSM approximatif.'
