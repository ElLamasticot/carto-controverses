// Partie III : les acteurs, leurs fiches en six dimensions (méthode du cours),
// leurs actions concrètes, les acteurs non humains et les relations.

export const dimensions = [
  { key: 'identite', label: 'Identité et rôle', icon: 'id' },
  { key: 'perception', label: 'Perception du projet', icon: 'eye' },
  { key: 'arguments', label: 'Arguments mobilisés', icon: 'quote' },
  { key: 'interets', label: 'Intérêts défendus', icon: 'shield' },
  { key: 'ressources', label: 'Ressources mobilisées', icon: 'tool' },
  { key: 'attitude', label: 'Attitude', icon: 'pulse' }
]

// sign : '+' favorable au projet, '-' opposé, '0' neutre, '~' prudent
export const acteurs = [
  {
    id: 'gouv-pf',
    name: 'Gouvernement polynésien',
    short: 'Gouv. polynésien',
    person: 'Moetai Brotherson',
    enjeux: ['juridique', 'politique'],
    main: true,
    sign: '-',
    influence: 2,
    influenceLabel: 'Forte sur sa ZEE, faible sur la haute mer',
    fiche: {
      identite: 'Exécutif du territoire, compétent sur sa ZEE hors matières stratégiques.',
      perception: 'Opposé au projet (−).',
      arguments:
        'Incertitude scientifique, « catastrophe annoncée », pertes économiques (Outremers 360, 2026b) ; proximité d’une réserve et d’espèces migratrices (Outremers 360, 2026a).',
      interets: 'Protection de l’océan, aires marines, autre modèle économique.',
      ressources:
        'Compétence juridique, moratoire de 2022, vœu de 2026, lettre à la NOAA (Alberts, 2026), expertise de l’IRD.',
      attitude: 'Actif, engagé.'
    },
    actions:
      '**Signe** l’appel *Te Reo O Te Moana* en 2025. En juillet 2026, son Conseil des ministres **adopte un vœu** demandant à l’État français de s’opposer au projet. Le gouvernement **écrit aussi directement à la NOAA** pour demander le rejet du dossier d’ADSM ou, à défaut, la suspension de son examen, une évaluation environnementale approfondie et une consultation des territoires voisins. Il intervient donc à la fois auprès de Paris et dans la procédure américaine.',
    sources: [
      {
        label: 'Tahiti Nui Télévision',
        url: 'https://www.tntvnews.pf/polynesie/environnement/la-polynesie-francaise-rejoint-lappel-te-reo-o-te-moana-pour-la-protection-des-oceans/'
      }
    ]
  },
  {
    id: 'temaru',
    name: 'Oscar Temaru et le Tavini Huiraatira',
    short: 'O. Temaru / Tavini',
    person: 'Aile historique du Tavini',
    enjeux: ['politique'],
    main: true,
    sign: '+',
    signNote: 'sous souveraineté polynésienne',
    influence: 2,
    influenceLabel: 'Moyenne',
    fiche: {
      identite: 'Fondateur du parti indépendantiste, élu à l’assemblée.',
      perception: 'Favorable (+), sous souveraineté polynésienne.',
      arguments:
        'Souveraineté permanente des peuples sur leurs ressources, principe onusien (Tahiti Infos, 2026a).',
      interets: 'Souveraineté, décolonisation, revenus pour le territoire.',
      ressources: 'Légitimité historique, capacité à faire voter une résolution.',
      attitude: 'Actif, divergent.'
    },
    actions:
      'Temaru **dépose une proposition de résolution** pour affirmer la souveraineté du peuple polynésien sur ses ressources, fonds marins de sa zone économique exclusive (ZEE) compris. Il **relaie aussi cette revendication par une pétition**. Après le vote, le Tavini **interpelle l’État français par communiqué**. Leur action place la question de **qui décide** au centre du débat.',
    sources: [
      {
        label: 'Radio1 Tahiti',
        url: 'https://www.radio1.pf/malgre-les-divergences-tarahoi-adopte-la-resolution-de-souverainete-sur-les-ressources/'
      }
    ]
  },
  {
    id: 'assemblee-pf',
    name: 'Assemblée de la Polynésie',
    short: 'Assemblée PF',
    person: 'Hinamoeura Morgant-Cross',
    enjeux: ['politique'],
    main: false,
    actions:
      'L’élue **propose un amendement** qui prévoit une étude d’impact indépendante et publique, un débat à l’Assemblée et un référendum avant toute décision d’exploration ou d’exploitation. Le **5 novembre 2026**, les élus **adoptent à l’unanimité** l’amendement et la résolution. Le texte affirme une position politique commune. Sa portée est déclarative.',
    sources: [
      {
        label: 'Tahiti Infos',
        url: 'https://www.tahiti-infos.com/Fonds-marins-le-texte-de-Temaru-fait-l-unanimite-sous-conditions_a239985.html'
      }
    ]
  },
  {
    id: 'etat-fr',
    name: 'État français',
    short: 'État français',
    person: 'Présidence, gouvernement, diplomatie',
    enjeux: ['juridique'],
    main: true,
    sign: '-',
    signNote: 'officiellement',
    influence: 3,
    influenceLabel: 'Forte',
    fiche: {
      identite: 'Compétent sur les matières premières stratégiques, diplomatie.',
      perception: 'Opposé (−) officiellement.',
      arguments:
        'Interdiction de l’exploitation prônée par le président en 2022, y compris dans la ZEE française selon le secrétaire d’État à la mer (Faatau, 2022) ; maintien de sa compétence (Assemblée nationale, 2026).',
      interets: 'Contrôle des ressources stratégiques, position diplomatique.',
      ressources:
        'Pouvoir de fixer la liste des matières stratégiques, diplomatie, financement d’une chaire internationale sur les grands fonds de 2,5 millions d’euros (Tahiti Infos, 2026b).',
      attitude: 'Ambivalent : aucune réponse publique au vœu de juillet n’a été trouvée.'
    },
    actions:
      'Emmanuel Macron **défend publiquement l’interdiction** de l’exploitation des grands fonds à la COP27 en 2022. En février 2026, le gouvernement **rappelle dans une réponse parlementaire** que l’État conserve la compétence sur les matières premières stratégiques et que la Polynésie est compétente sur les autres ressources minérales. Paris agit donc sur le plan diplomatique et précise sa lecture du partage des compétences.',
    sources: [
      {
        label: 'elysee.fr',
        url: 'https://www.elysee.fr/emmanuel-macron/2022/11/07/deplacement-du-president-de-la-republique-en-republique-arabe-degypte-a-loccasion-de-la-cop-27'
      }
    ]
  },
  {
    id: 'parlementaires',
    name: 'Parlementaires français',
    short: 'Parlementaires',
    person: 'Mereana Reid Arbelot',
    enjeux: ['juridique'],
    main: false,
    actions:
      'La députée **dépose la question écrite n° 492** pour demander au gouvernement de préciser la liste des matières premières stratégiques et l’étendue de la compétence de l’État en Polynésie. Elle obtient ainsi une **réponse officielle et publique** sur le partage des compétences.',
    sources: [
      {
        label: 'Assemblée nationale',
        url: 'https://questions.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE492.pdf'
      }
    ]
  },
  {
    id: 'adsm',
    name: 'American Deep Sea Minerals',
    short: 'ADSM',
    person: 'Entreprise candidate',
    enjeux: ['scientifique', 'economique'],
    main: true,
    sign: '+',
    influence: 2,
    influenceLabel: 'Moyenne, fragilisée par les démentis',
    fiche: {
      identite: 'Entreprise candidate à une licence d’exploration.',
      perception: 'Favorable (+).',
      arguments:
        'Concentrations de cobalt jugées exceptionnelles (AFP, 2026) ; promesse de consulter les gouvernements voisins au fil du programme et de conclure un accord de partage des avantages (Hofschneider et Kitajima Mulkey, 2026) ; projet présenté comme un programme d’études scientifiques et environnementales (Alberts, 2026).',
      interets: 'Accès aux métaux, rentabilité.',
      ressources: 'Dossier auprès de la NOAA, partenariats annoncés mais démentis en partie (AFP, 2026).',
      attitude: 'Active, engagée.'
    },
    actions:
      'L’entreprise **dépose auprès de la NOAA une demande de licence d’exploration** dans le bassin de South Penrhyn. Elle présente les travaux comme un programme scientifique et environnemental et **annonce vouloir consulter** les voisins du Pacifique. Elle indique que son objectif à terme est la récupération commerciale des nodules, sous réserve des résultats et des autorisations. Après les démentis de plusieurs partenaires cités dans son dossier, elle **annonce qu’elle contactera le régulateur** pour clarifier la situation.',
    sources: [
      {
        label: 'oceanservice.noaa.gov',
        url: 'https://oceanservice.noaa.gov/deep-seabed-mineral-resources/deep-seabed-mining/'
      }
    ]
  },
  {
    id: 'aom',
    name: 'American Ocean Minerals Corporation',
    short: 'AOM',
    person: 'Seconde entreprise candidate',
    enjeux: ['economique'],
    main: false,
    actions:
      'Cette autre société américaine **dépose sa propre demande d’exploration** dans la région. Elle élargit la controverse à plusieurs projets américains dans les eaux internationales voisines.',
    sources: [
      {
        label: 'Mongabay',
        url: 'https://news.mongabay.com/2026/11/us-companies-apply-to-explore-deep-sea-mining-in-area-bordering-pacific-island-states/'
      }
    ]
  },
  {
    id: 'noaa-us',
    name: 'NOAA et administration américaine',
    short: 'NOAA & admin. US',
    person: 'Agence fédérale et Maison-Blanche',
    enjeux: ['juridique', 'economique'],
    main: true,
    sign: '+',
    influence: 3,
    influenceLabel: 'Forte',
    fiche: {
      identite: 'Instruit la demande selon le droit américain.',
      perception: 'Favorable (+).',
      arguments: 'Sécurité d’approvisionnement en minerais critiques (Congressional Research Service, 2026).',
      interets: 'Approvisionnement stratégique des États-Unis.',
      ressources: 'Pouvoir de délivrer les licences, investissements dans la région (Samoa News, 2026).',
      attitude: 'Active.'
    },
    actions:
      'Par décret du **24 avril 2025**, la Maison-Blanche **demande d’accélérer l’instruction** des licences d’exploration et des permis de récupération commerciale au-delà des juridictions nationales. Elle mobilise le droit américain pour faciliter l’accès aux métaux critiques.\n\nLa NOAA **publie le dossier d’ADSM**, **ouvre une consultation écrite** du 2 juin au 3 août 2026 et **organise une audition publique en ligne** le 1er juillet. Elle contrôle ainsi la procédure américaine dans laquelle la Polynésie et les associations déposent leurs objections. Le dossier publié concerne une **demande de licence d’exploration**.',
    sources: [
      {
        label: 'The White House',
        url: 'https://www.whitehouse.gov/presidential-actions/2025/04/unleashing-americas-offshore-critical-minerals-and-resources/'
      },
      {
        label: 'oceanservice.noaa.gov',
        url: 'https://oceanservice.noaa.gov/deep-seabed-mineral-resources/deep-seabed-mining/'
      }
    ]
  },
  {
    id: 'aifm',
    name: 'Autorité internationale des fonds marins',
    short: 'AIFM',
    person: 'Régulateur international, Kingston',
    enjeux: ['juridique'],
    main: true,
    sign: '0',
    influence: 1,
    influenceLabel: 'Faible dans ce dossier',
    fiche: {
      identite: 'Régulateur international de la Zone.',
      perception: 'Neutre.',
      arguments:
        'Cadre multilatéral de la Convention de 1982 ; mandat exclusif sur les fonds internationaux réaffirmé par les délégués en juillet 2026 (IISD, 2026).',
      interets: 'Maintien du régime du patrimoine commun.',
      ressources: 'Légitimité juridique internationale.',
      attitude: 'Contournée dans ce dossier.'
    },
    actions:
      'Elle **négocie les règles internationales** qui encadreraient l’exploitation commerciale des fonds marins au-delà des juridictions nationales. En juillet 2026, son assemblée **poursuit les travaux** sur une éventuelle demande d’avis au Tribunal international du droit de la mer concernant les activités menées hors de son cadre. Son action porte sur les règles applicables à ces projets.',
    sources: [
      {
        label: 'IISD Earth Negotiations Bulletin',
        url: 'https://enb.iisd.org/international-seabed-authority-isa-council-31-2'
      }
    ]
  },
  {
    id: 'scientifiques',
    name: 'Scientifiques (IRD, universités)',
    short: 'Scientifiques',
    person: 'Producteurs de connaissances',
    enjeux: ['scientifique'],
    main: true,
    sign: '~',
    influence: 2,
    influenceLabel: 'Moyenne',
    fiche: {
      identite: 'Producteurs de connaissances.',
      perception: 'Prudents.',
      arguments: 'Données d’impact (Stewart et al., 2025 ; Jones et al., 2025).',
      interets: 'Connaissance, crédibilité scientifique.',
      ressources: 'Publications, expertises publiques.',
      attitude: 'Engagés : démentis publics (AFP, 2026).'
    },
    actions:
      'Ils **produisent des expertises et publient des mesures d’impact**. L’expertise collective de l’IRD fait le point sur les connaissances disponibles dans le Pacifique. Un essai minier étudié dans le Pacifique oriental a mesuré une baisse de **37 % de la densité de la macrofaune dans les traces du collecteur**. Dans le dossier ADSM, des chercheurs cités comme soutiens potentiels **démentent publiquement** leur implication.',
    sources: [
      {
        label: 'gouvernement.pf',
        url: 'https://gouvernement.pf/fr/actualites/grands-fonds-marins-la-polynesie-francaise-renforce-son-engagement-pour-la-connaissance-et-la-protection-de-locean'
      }
    ]
  },
  {
    id: 'ong',
    name: 'ONG et associations du Pacifique',
    short: 'ONG',
    person: 'Greenpeace, Ocean Ancestors, Te Pū ‘Ātiti’a',
    enjeux: ['scientifique'],
    main: true,
    sign: '-',
    influence: 2,
    influenceLabel: 'Moyenne',
    fiche: {
      identite: 'Défenseurs de l’océan.',
      perception: 'Opposées (−).',
      arguments:
        'Moratoire international ; pour Greenpeace, l’étude de 2025 confirme des dégâts importants (The Northern Miner, 2025).',
      interets: 'Protection de l’océan.',
      ressources: 'Campagnes, plaidoyer.',
      attitude: 'Actives.'
    },
    actions:
      'Greenpeace **mène une campagne pour un moratoire**. Dans le dossier ADSM, le collectif *Ocean Ancestors*, dont fait partie l’association polynésienne **Te Pū ‘Ātiti’a**, **écrit à la NOAA pour demander le rejet** de la demande. Les associations invoquent les couloirs migratoires des thons, baleines et tortues, ainsi que les conséquences possibles pour la pêche locale.',
    sources: [{ label: 'Greenpeace', url: 'https://www.greenpeace.org/usa/deep-sea-mining/' }]
  },
  {
    id: 'iles-cook',
    name: 'Îles Cook',
    short: 'Îles Cook',
    person: 'État riverain',
    enjeux: ['economique'],
    main: false,
    actions:
      'Leurs autorités **délivrent trois licences d’exploration dans leur propre ZEE** et **établissent un cadre de coopération avec les États-Unis** sur la recherche et les minerais critiques. Ces actes concernent leur politique minière et leur coopération bilatérale. Les sources consultées laissent ouverte leur position officielle sur la demande ADSM dans les eaux internationales voisines.',
    sources: [{ label: 'Register of Titles (SBMA)', url: 'https://www.sbma.gov.ck/register-of-titles' }]
  },
  {
    id: 'kiribati',
    name: 'Kiribati',
    short: 'Kiribati',
    person: 'État riverain',
    enjeux: ['economique'],
    main: false,
    actions:
      'Deux comités nationaux **se réunissent le 30 juillet 2026** pour examiner le projet ADSM. Ils constatent qu’il leur manque le dossier complet et **décident de demander des informations techniques à l’entreprise**, de poursuivre leur évaluation et de suivre les évolutions juridiques. Le ministère rend cette démarche publique le **5 août 2026**.',
    sources: [{ label: 'Ministry of Fisheries & Ocean Resources', url: 'https://mfor.gov.ki/node/60' }]
  }
]

export const signs = {
  '+': { label: 'Favorable', symbol: '+', cls: 'pos' },
  '-': { label: 'Opposé', symbol: '−', cls: 'neg' },
  '0': { label: 'Neutre', symbol: '=', cls: 'neu' },
  '~': { label: 'Prudent', symbol: '~', cls: 'pru' }
}

// Acteurs non humains, par enjeu (tableau III.1) et fiches (III.3)
export const nonHumainsParEnjeu = {
  juridique: ['CNUDM', 'Statut d’autonomie', 'Liste des matières premières stratégiques'],
  scientifique: ['Nodules', 'Collecteur', 'Espèces migratrices', 'Données d’impact'],
  economique: ['Bassin de South Penrhyn', 'Métaux (cobalt)'],
  politique: ['Résolution sur la souveraineté des ressources']
}

export const nonHumains = [
  {
    id: 'nodules',
    name: 'Les nodules polymétalliques',
    type: 'Ressource',
    icon: 'nodule',
    role: 'Objet de la convoitise ; leur rôle possible dans la production d’oxygène change les termes du débat (Sweetman et al., 2024).'
  },
  {
    id: 'collecteur',
    name: 'Le véhicule collecteur',
    type: 'Machine',
    icon: 'machine',
    role: 'Racle le fond et crée un panache de sédiments : c’est lui qui produit les impacts mesurés (Stewart et al., 2025).'
  },
  {
    id: 'bassin',
    name: 'Le bassin de South Penrhyn',
    type: 'Lieu',
    icon: 'place',
    role: 'Situé en haute mer entre trois zones économiques exclusives, il échappe à la compétence directe de la Polynésie (NOAA, 2026).'
  },
  {
    id: 'especes',
    name: 'Requins, raies, tortues marines',
    type: 'Animaux',
    icon: 'fish',
    role: 'Espèces migratrices protégées mobilisées comme argument par la Polynésie (Outremers 360, 2026a).'
  },
  {
    id: 'liste',
    name: 'La liste des matières premières stratégiques',
    type: 'Règle',
    icon: 'rule',
    role: 'Fixe la frontière entre compétences de l’État et de la Polynésie (Assemblée nationale, 2026).'
  },
  {
    id: 'donnee',
    name: 'La baisse de 37 % de la faune',
    type: 'Donnée',
    icon: 'data',
    role: 'Chiffre repris par les opposants pour justifier la précaution (Stewart et al., 2025).'
  }
]

// type : '+' alliance, '-' conflit, '±' alliance et conflit
export const relations = [
  {
    a: 'gouv-pf',
    b: 'etat-fr',
    type: '±',
    text: 'Alliance sur l’opposition à l’exploitation, conflit sur le partage des compétences.'
  },
  {
    a: 'gouv-pf',
    b: 'temaru',
    type: '±',
    text: 'Alliance sur la souveraineté (vote unanime), conflit sur l’exploitation.'
  },
  { a: 'adsm', b: 'noaa-us', type: '+', text: 'Intérêts convergents sur l’accès aux métaux.' },
  { a: 'gouv-pf', b: 'adsm', type: '-', text: 'Demande de suspension ou de rejet du projet américain.' },
  { a: 'scientifiques', b: 'adsm', type: '-', text: 'Démentis de chercheurs cités dans le dossier.' },
  { a: 'gouv-pf', b: 'scientifiques', type: '+', text: 'L’expertise de l’IRD conforte la position du gouvernement.' },
  { a: 'aifm', b: 'noaa-us', type: '-', text: 'Deux régimes juridiques concurrents.' },
  { a: 'noaa-us', b: 'iles-cook', type: '+', text: 'Coopération et investissements entre les États-Unis et les îles Cook.' }
]

export const relationTypes = {
  '+': { label: 'Alliance', cls: 'ally' },
  '-': { label: 'Conflit', cls: 'conflict' },
  '±': { label: 'Alliance et conflit', cls: 'mixed' }
}

export const alliancesSynthese =
  'Les alliances ne suivent pas les clivages habituels. Le gouvernement polynésien et l’État français s’opposent à l’exploitation, mais se disputent la compétence. Oscar Temaru et le président Brotherson appartiennent au même parti, mais divergent sur l’usage des ressources. Enfin, les îles Cook et Kiribati, également riveraines, ne se sont pas prononcées publiquement sur les projets américains (Alberts, 2026).'
