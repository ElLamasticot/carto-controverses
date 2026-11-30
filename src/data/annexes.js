export const glossaire = [
  { term: 'Acteur non humain', def: 'Élément matériel ou immatériel qui agit ou influence une situation : objet, machine, règle, donnée, animal, lieu.' },
  { term: 'AIFM', def: 'Autorité internationale des fonds marins, créée par la Convention de 1982 pour gérer la Zone.' },
  { term: 'Aire marine protégée', def: 'Espace maritime où certaines activités sont limitées pour protéger la biodiversité.' },
  { term: 'Arène', def: 'Lieu où les acteurs d’une controverse débattent, s’allient et s’opposent.' },
  { term: 'Cadrage', def: 'Manière dont un acteur définit le problème et les enjeux d’une controverse.' },
  { term: 'CNUDM', def: 'Convention des Nations unies sur le droit de la mer (1982).' },
  { term: 'Haute mer', def: 'Espace maritime au-delà des zones économiques exclusives des États.' },
  { term: 'Matières premières stratégiques', def: 'Ressources dont la gestion reste à l’État en Polynésie, selon une liste fixée par l’État.' },
  { term: 'Moratoire', def: 'Suspension temporaire d’une activité, en attendant plus de connaissances.' },
  { term: 'NOAA', def: 'Agence américaine pour l’océan et l’atmosphère, qui délivre les licences selon le droit des États-Unis.' },
  { term: 'Nodules polymétalliques', def: 'Concrétions minérales posées sur les fonds abyssaux, riches en manganèse, nickel, cuivre et cobalt.' },
  { term: 'Patrimoine commun de l’humanité', def: 'Statut juridique de la Zone : ses ressources appartiennent à l’humanité tout entière.' },
  { term: 'Zone', def: 'Fonds marins situés au-delà des juridictions nationales.' },
  { term: 'ZEE', def: 'Zone économique exclusive : espace jusqu’à 200 milles marins des côtes, où l’État côtier exploite les ressources.' }
]

// Termes repérés automatiquement dans le texte (soulignés, avec info-bulle).
export const termPatterns = [
  { re: 'AIFM', term: 'AIFM' },
  { re: 'NOAA', term: 'NOAA' },
  { re: 'ZEE', term: 'ZEE' },
  { re: 'CNUDM', term: 'CNUDM' },
  { re: '[Mm]oratoires?', term: 'Moratoire' },
  { re: 'haute mer', term: 'Haute mer' },
  { re: '[Nn]odules polymétalliques', term: 'Nodules polymétalliques' },
  { re: '[Pp]atrimoine commun de l’humanité', term: 'Patrimoine commun de l’humanité' },
  { re: '« matières premières stratégiques »|matières premières stratégiques', term: 'Matières premières stratégiques' },
  { re: 'aires marines protégées|aire marine protégée', term: 'Aire marine protégée' },
  { re: 'cadrages?', term: 'Cadrage' },
  { re: 'arènes?', term: 'Arène' }
]

// Bibliographie (ordre alphabétique). `key` = forme utilisée dans les citations.
export const bibliographie = [
  { key: 'AFP, 2026', authors: 'AFP', year: '2026', title: '« Scientists, firms deny backing deep-sea mining project »', source: 'Taipei Times', details: '18 novembre.', url: 'https://www.taipeitimes.com/News/world/archives/2026/11/18/2003867959' },
  { key: 'Aggeri, 2002', authors: 'Aggeri, F.', year: '2002', title: '« La démocratie technique en débat »', source: 'Gérer et comprendre', details: 'n° 68, juin, p. 55-65.', url: 'https://annales.org/gc/2002/gc68-2002/aggeri55-65.pdf' },
  { key: 'Alberts, 2026', authors: 'Alberts, E. C.', year: '2026', title: '« US companies apply to explore deep-sea mining in area bordering Pacific island states »', source: 'Mongabay', details: '11 novembre.', url: 'https://news.mongabay.com/2026/11/us-companies-apply-to-explore-deep-sea-mining-in-area-bordering-pacific-island-states/' },
  { key: 'Assemblée nationale, 2026', authors: 'Assemblée nationale', year: '2026', title: 'Question écrite n° 492 de Mereana Reid Arbelot et réponse du gouvernement', source: '', details: '17e législature.', url: 'https://www.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE492.pdf' },
  { key: 'Callon, 1979', authors: 'Callon, M.', year: '1979', title: '« L’État face à l’innovation technique : le cas du véhicule électrique »', source: 'Revue française de science politique', details: 'vol. 29, n° 3, juin, p. 426-447.' },
  { key: 'Callon, Lascoumes et Barthe, 2001', authors: 'Callon, M., Lascoumes, P. et Barthe, Y.', year: '2001', title: '', source: 'Agir dans un monde incertain. Essai sur la démocratie technique', details: 'Paris : Seuil.' },
  { key: 'Congressional Research Service, 2026', authors: 'Congressional Research Service', year: '2026', title: '', source: 'U.S. Interest in Seabed Mining in Areas Beyond National Jurisdiction: Brief Background and Recent Developments', details: 'IF12608.', url: 'https://www.everycrsreport.com/reports/IF12608.html' },
  { key: 'Faatau, 2022', authors: 'Faatau, J.-T.', year: '2022', title: '« “Il n’y aura pas de licence d’exploitation” des grands fonds marins dans la ZEE française, assure Hervé Berville »', source: 'Outremers 360', details: '17 novembre.', url: 'https://outremers360.com/bassin-atlantique-appli/il-ny-aura-pas-de-licence-dexploitation-des-grands-fonds-marins-dans-la-zee-francaise-assure-herve-berville' },
  { key: 'Faatau, 2025', authors: 'Faatau, J.-T.', year: '2025', title: '« La Polynésie signe l’Appel à l’action des peuples du Pacifique pour la protection de l’océan, “Te Reo O Te Moana” »', source: 'Outremers 360', details: '1er avril.', url: 'https://outremers360.com/bassin-pacifique-appli/la-polynesie-signe-lappel-a-laction-des-peuples-du-pacifique-pour-la-protection-de-locean-te-reo-o-te-moana' },
  { key: 'Gouvernement de la Polynésie française, 2026', authors: 'Gouvernement de la Polynésie française', year: '2026', title: 'Communiqué du conseil des ministres du 22 juillet 2026 (projet Capstone 2026)', source: '', details: '', url: 'https://www.tntvnews.pf/tntv/wp-content/uploads/2026/07/2026-07-22_Communique-CM_FR.pdf' },
  { key: 'Hofschneider et Kitajima Mulkey, 2026', authors: 'Hofschneider, A. et Kitajima Mulkey, S.', year: '2026', title: '« French Polynesia objects to an American seabed mining plan made without its input »', source: 'Grist', details: '21 juillet.', url: 'https://grist.org/indigenous/french-polynesia-objects-to-an-american-seabed-mining-plan-made-without-its-input/' },
  { key: 'IISD, 2026', authors: 'IISD', year: '2026', title: '« Résumé de la deuxième partie de la 31e session de l’Autorité internationale des fonds marins, 13-31 juillet 2026 »', source: 'Bulletin des Négociations de la Terre', details: '', url: 'https://enb.iisd.org/fr/international-seabed-authority-isa-council-31-2-summary' },
  { key: 'Jones et al., 2025', authors: 'Jones, D. O. B. et al.', year: '2025', title: '« Long-term impact and biological recovery in a deep-sea mining track »', source: 'Nature', details: 'vol. 642, p. 112-118.', url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12137123/' },
  { key: 'Loi organique, 2004', authors: 'Loi organique n° 2004-192', year: '2004', title: 'du 27 février 2004 portant statut d’autonomie de la Polynésie française', source: '', details: '' },
  { key: 'Nations unies, 1982', authors: 'Nations unies', year: '1982', title: '', source: 'Convention des Nations unies sur le droit de la mer', details: 'Montego Bay.' },
  { key: 'NOAA, 2026', authors: 'NOAA', year: '2026', title: 'Avis au Federal Register sur la demande d’American Deep Sea Minerals', source: '', details: 'document 2026-10975.', url: 'https://public-inspection.federalregister.gov/2026-10975.pdf' },
  { key: 'The Northern Miner, 2025', authors: 'Northern Miner (The)', year: '2025', title: '« Study spotlights deep-sea mining’s impact on species »', source: '', details: 'décembre.', url: 'https://www.northernminer.com/news/study-spotlights-deep-sea-minings-impact-on-species/1003885569/' },
  { key: 'Outremers 360, 2022', authors: 'Outremers 360', year: '2022', title: '« La Polynésie adopte son moratoire sur l’exploitation des grands fonds marins »', source: '', details: '', url: 'https://outremers360.com/bassin-pacifique-appli/la-polynesie-adopte-son-moratoire-sur-lexploitation-des-grands-fonds-marins' },
  { key: 'Outremers 360, 2026a', authors: 'Outremers 360', year: '2026a', title: '« Fonds marins : le gouvernement de Polynésie veut bloquer un projet minier américain en bordure de l’aire marine de la Société »', source: '', details: '30 juillet.', url: 'https://outremers360.com/bassin-pacifique-appli/fonds-marins-le-gouvernement-de-polynesie-veut-bloquer-un-projet-minier-americain-en-bordure-de-laire-marine-de-la-societe' },
  { key: 'Outremers 360, 2026b', authors: 'Outremers 360', year: '2026b', title: '« Après l’expertise de l’IRD, la Polynésie réaffirme son opposition à la mine sous-marine »', source: '', details: '', url: 'https://outremers360.com/bassin-pacifique-appli/apres-lexpertise-de-lird-la-polynesie-reaffirme-son-opposition-a-la-mine-sous-marine' },
  { key: 'Samoa News, 2026', authors: 'Samoa News', year: '2026', title: '« Cook Islands Seabed Authority maintains exploration of deep-sea minerals continues »', source: '', details: '', url: 'https://www.samoanews.com/regional/cook-islands-seabed-authority-maintains-exploration-deep-sea-minerals-continues' },
  { key: 'Sarradin et al., 2017', authors: 'Sarradin, P.-M., Sarrazin, J. et Lallier, F. H.', year: '2017', title: '« Les impacts environnementaux de l’exploitation minière des fonds marins : un état des lieux des connaissances »', source: 'Responsabilité et Environnement', details: 'n° 85, janvier, p. 30-34.', url: 'https://archimer.ifremer.fr/doc/00366/47724/105684.pdf' },
  { key: 'Stewart et al., 2025', authors: 'Stewart, E. C. D. et al.', year: '2025', title: '« Impacts of an industrial deep-sea mining trial on macrofaunal biodiversity »', source: 'Nature Ecology & Evolution', details: 'vol. 10, n° 2, p. 318-329, publié en ligne le 5 décembre 2025.', url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12890587/' },
  { key: 'Sweetman et al., 2024', authors: 'Sweetman, A. K. et al.', year: '2024', title: '« Evidence of dark oxygen production at the abyssal seafloor »', source: 'Nature Geoscience', details: '' },
  { key: 'Tahiti Infos, 2026a', authors: 'Tahiti Infos', year: '2026a', title: '« Fonds marins, le texte de Temaru fait l’unanimité sous conditions »', source: '', details: '6 novembre.', url: 'https://www.tahiti-infos.com/Fonds-marins-le-texte-de-Temaru-fait-l-unanimite-sous-conditions_a239985.html' },
  { key: 'Tahiti Infos, 2026b', authors: 'Tahiti Infos', year: '2026b', title: '« Une chaire internationale pour lever le voile sur les grands fonds »', source: '', details: '26 juin.', url: 'https://www.tahiti-infos.com/Une-chaire-internationale-pour-lever-le-voile-sur-les-grands-fonds_a238580.html' }
]

export const refId = (key) =>
  'ref-' +
  key
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

const byLength = [...bibliographie].sort((a, b) => b.key.length - a.key.length)
export function findRef(piece) {
  const p = piece.trim()
  return byLength.find((r) => p.startsWith(r.key)) || null
}

export function refToText(r) {
  return [r.title, r.source, r.details].filter(Boolean).join(' · ')
}
