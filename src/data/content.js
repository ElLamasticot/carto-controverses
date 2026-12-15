// Contenu issu de la page Notion « S5 Etudes des controverses sociotechniques »
// (partie 3 : premier jet du rapport). Les références entre parenthèses
// renvoient automatiquement à la bibliographie.

// Les sections du site, chacune associée à une profondeur fictive de plongée.
export const sections = [
  { id: 'surface', label: 'Surface', short: 'Accueil', depth: 0 },
  { id: 'introduction', label: 'Introduction', short: 'Intro', depth: 150 },
  { id: 'dispositif', label: 'I. Le dispositif', short: 'Dispositif', depth: 700 },
  { id: 'chronologie', label: 'Chronologie', short: 'Frise', depth: 1500 },
  { id: 'enjeux', label: 'II. Les enjeux', short: 'Enjeux', depth: 2400 },
  { id: 'acteurs', label: 'III. Les acteurs', short: 'Acteurs', depth: 3500 },
  { id: 'carte', label: 'Carte enjeux-acteurs', short: 'Carte', depth: 4280 },
  { id: 'callon', label: 'Grille de Callon', short: 'Callon', depth: 4800 },
  { id: 'conclusion', label: 'Conclusion', short: 'Conclusion', depth: 5300 },
  { id: 'annexes', label: 'Glossaire & sources', short: 'Annexes', depth: 5500 }
]

export const MAX_DEPTH = 5500

export const zones = [
  { from: 0, to: 200, name: 'Zone épipélagique', hint: 'la lumière pénètre' },
  { from: 200, to: 1000, name: 'Zone mésopélagique', hint: 'pénombre' },
  { from: 1000, to: 4000, name: 'Zone bathypélagique', hint: 'obscurité totale' },
  { from: 4000, to: 6000, name: 'Zone abyssopélagique', hint: 'plaines abyssales' }
]

export const meta = {
  kicker: 'Étude de controverse sociotechnique · Thématique « bien commun »',
  title: 'À qui appartiennent les grands fonds du Pacifique ?',
  subtitle: 'La Polynésie française face aux projets d’exploitation minière sous-marine',
  problematique:
    'Patrimoine commun de l’humanité, souveraineté d’un peuple ou bien écologique à préserver : qui doit décider de l’avenir des grands fonds marins qui bordent la Polynésie française ?',
  questions: [
    'Quel cadre juridique s’applique, et qui est compétent : l’Autorité internationale des fonds marins, les États-Unis, l’État français ou la Polynésie ?',
    'Que sait-on réellement des impacts de la collecte de nodules sur les écosystèmes profonds ?',
    'Quels intérêts économiques et géopolitiques poussent à l’exploitation, et quelles alternatives sont proposées ?',
    'Comment chaque acteur cadre-t-il la controverse, et quelles alliances en découlent ?',
    'Les procédures de décision donnent-elles une place aux populations concernées ?'
  ]
}

export const intro = {
  pistes: ['Méga-bassines', 'Data centers', 'Semences éditées', 'Principe de précaution'],
  retenu: 'Grands fonds marins',
  paragraphs: [
    'Notre thématique de départ, le « bien commun », désigne des ressources dont l’usage concerne une collectivité entière et dont la gestion pose la question de savoir qui décide. Parmi les pistes explorées (méga-bassines, data centers, semences éditées, principe de précaution), nous avons retenu les grands fonds marins, parce que le droit international les qualifie explicitement de « patrimoine commun de l’humanité » (Nations unies, 1982, art. 136).',
    'Ces fonds, situés à plusieurs milliers de mètres de profondeur, abritent des nodules riches en métaux utilisés pour les batteries et l’industrie. Leur exploitation n’a jamais commencé à l’échelle commerciale, mais elle se rapproche. En 2026, une entreprise américaine a demandé aux autorités des États-Unis une licence d’exploration dans une zone de haute mer voisine de la Polynésie française (NOAA, 2026). Le gouvernement polynésien a aussitôt demandé à l’État français de s’y opposer (Outremers 360, 2026a).'
  ],
  conceptions: [
    {
      id: 'humanite',
      icon: 'globe',
      title: 'Patrimoine de l’humanité',
      text: 'Les fonds internationaux appartiennent à tous et sont gérés par une autorité internationale.'
    },
    {
      id: 'souverainete',
      icon: 'flag',
      title: 'Souveraineté d’un peuple',
      text: 'Le peuple polynésien revendique la maîtrise des ressources qui bordent ses îles.'
    },
    {
      id: 'ecologie',
      icon: 'leaf',
      title: 'Bien écologique',
      text: 'L’océan est un milieu fragile et mal connu, à protéger avant toute exploitation.'
    }
  ],
  plan: [
    { n: 'I', text: 'Des nodules, une machine, une demande : le dispositif et son histoire', target: 'dispositif' },
    { n: 'II', text: 'Droit, science, métaux, souveraineté : les enjeux et leurs cadrages', target: 'enjeux' },
    { n: 'III', text: 'Qui pousse, qui bloque, qui hésite : les acteurs et leurs alliances', target: 'acteurs' }
  ]
}

export const dispositif = {
  ressources: [
    {
      id: 'nodules',
      name: 'Nodules polymétalliques',
      where: 'Posés sur les plaines abyssales, entre 3 000 et 5 500 m de profondeur',
      text: 'Des concrétions qui contiennent notamment du manganèse, du nickel, du cuivre et du cobalt. Convoitées depuis les années 1960, elles couvrent de vastes plaines abyssales (Sarradin et al., 2017).',
      metals: ['Manganèse', 'Nickel', 'Cuivre', 'Cobalt']
    },
    {
      id: 'encroutements',
      name: 'Encroûtements cobaltifères',
      where: 'Sur les flancs des monts sous-marins',
      text: 'Des croûtes minérales qui recouvrent les pentes des monts sous-marins (Sarradin et al., 2017).',
      metals: ['Cobalt']
    },
    {
      id: 'sulfures',
      name: 'Sulfures hydrothermaux',
      where: 'Près des sources chaudes du plancher océanique',
      text: 'Des dépôts formés autour des sources hydrothermales, là où de l’eau très chaude jaillit du fond (Sarradin et al., 2017).',
      metals: []
    }
  ],
  pourquoi: {
    titre: 'Pourquoi les veut-on ?',
    texte:
      'Manganèse, nickel, cuivre, cobalt : des métaux utilisés pour les batteries et l’industrie, jugés critiques pour la transition énergétique (Congressional Research Service, 2026). Leur exploitation n’a encore jamais commencé à l’échelle commerciale.'
  },
  carteIntro:
    'La zone visée par la demande américaine n’appartient à personne : c’est de la haute mer, entourée par les zones économiques exclusives des îles Cook, de Kiribati et de la Polynésie française. Plus au nord, entre Hawaï et le Mexique, la zone de Clarion-Clipperton concentre l’essentiel des projets miniers. Cliquez sur un lieu.',
  techno: {
    intro:
      'Le dispositif envisagé comporte trois éléments. Le minerai est remonté par pompage dans la colonne montante (Sarradin et al., 2017).',
    parts: [
      {
        id: 'navire',
        n: 1,
        name: 'Le navire de production',
        text: 'En surface, il sépare les nodules du mélange remonté, puis rejette l’eau et les sédiments.'
      },
      {
        id: 'colonne',
        n: 2,
        name: 'La colonne montante',
        text: 'Un tuyau de plusieurs kilomètres qui remonte par pompage le mélange de nodules, d’eau et de sédiments jusqu’à la surface.'
      },
      {
        id: 'collecteur',
        n: 3,
        name: 'Le véhicule collecteur',
        text: 'Il circule sur le fond et aspire la couche superficielle de sédiments avec les nodules.'
      },
      {
        id: 'panache',
        n: 4,
        name: 'Raclage et panache',
        text: 'Le raclage du fond et le panache de sédiments qu’il soulève sont au centre des débats scientifiques.'
      }
    ],
    essai:
      'En 2022, un essai industriel de ce type de machine a été mené à 4 280 mètres de profondeur dans la zone de Clarion-Clipperton : il a permis de remonter plus de 3 000 tonnes de nodules (Stewart et al., 2025).'
  },
  chiffres: [
    { value: 6, suffix: ' M km²', label: 'Superficie de la zone de Clarion-Clipperton', cite: 'Stewart et al., 2025' },
    { value: 4280, suffix: ' m', label: 'Profondeur de l’essai industriel de 2022', cite: 'Stewart et al., 2025' },
    { value: 3000, prefix: '+ de ', suffix: ' t', label: 'De nodules remontés pendant cet essai', cite: 'Stewart et al., 2025' },
    { value: 100000, prefix: '≈ ', suffix: ' km²', label: 'Surface visée par la demande d’American Deep Sea Minerals', cite: 'NOAA, 2026' },
    { value: 44, suffix: ' ans', label: 'Après un raclage de 1979, la biodiversité reste plus faible', cite: 'Jones et al., 2025' },
    { value: 45, suffix: ' voix contre 11', label: 'Vote du moratoire polynésien en décembre 2022', cite: 'Outremers 360, 2022' }
  ],
  histoire: [
    {
      id: 'essais',
      period: 'Années 1970',
      title: 'Des sillons encore visibles 44 ans après',
      text: 'Des tests de collecte ont eu lieu dès la fin des années 1970. Un site raclé en 1979 a été réétudié en 2023 : quarante-quatre ans plus tard, la biodiversité y reste plus faible que dans les zones voisines intactes. L’étude nuance toutefois ce constat : les panaches de sédiments ont eu des effets durables limités, et certains petits animaux mobiles recolonisent les traces (Jones et al., 2025).'
    },
    {
      id: 'droit',
      period: '1980 – 1994',
      title: 'Les fonds deviennent « patrimoine commun », sauf pour Washington',
      text: 'La Convention des Nations unies sur le droit de la mer (1982) fait des fonds situés au-delà des juridictions nationales, appelés « la Zone », un patrimoine commun de l’humanité. L’accord de 1994 confie leur gestion à l’Autorité internationale des fonds marins (AIFM), basée à Kingston. En parallèle, les États-Unis, qui n’ont pas ratifié la Convention, disposent depuis 1980 de leur propre loi, appliquée par la NOAA (Congressional Research Service, 2026).'
    },
    {
      id: 'acceleration',
      period: '2022 – 2026',
      title: 'Moratoire polynésien contre accélération américaine',
      text: 'En décembre 2022, l’assemblée de la Polynésie française adopte un moratoire sur l’exploitation de ses grands fonds, par 45 voix contre 11 (Outremers 360, 2022). En avril 2025, un décret présidentiel américain vise à accélérer l’exploitation des minerais sous-marins (Congressional Research Service, 2026). En 2026, l’entreprise American Deep Sea Minerals dépose auprès de la NOAA une demande portant sur environ 100 000 km² du bassin de South Penrhyn (NOAA, 2026). Une seconde entreprise, American Ocean Minerals Corporation, dépose une demande comparable pour les eaux internationales de la même région (Alberts, 2026).'
    }
  ],
  declencheur: [
    'L’élément déclencheur est cette demande américaine. Elle est instruite selon le seul droit des États-Unis, sans passer par l’AIFM, dans une zone qui jouxte une réserve intégrale du réseau polynésien d’aires marines protégées Tainui Atea.',
    'Le 29 juillet 2026, le gouvernement polynésien adopte un vœu demandant à l’État français d’intervenir pour obtenir la suspension ou le rejet du projet (Outremers 360, 2026a). Pendant la consultation publique, il écrit aussi à la NOAA pour demander le rejet de la demande, ou à défaut une évaluation environnementale complète et une consultation formelle de la France, de la Polynésie et des États voisins ; il conteste même l’autorité de la NOAA sur les eaux internationales (Alberts, 2026).',
    'Selon le président Brotherson, l’entreprise a pris contact avec son gouvernement sans jamais le consulter réellement (Hofschneider et Kitajima Mulkey, 2026).'
  ]
}

// Frise chronologique (infographie 1)
export const eras = [
  { id: 'essais', label: 'Les premiers sillons', color: 'var(--c-sci)' },
  { id: 'droit', label: 'Le droit de la mer s’installe', color: 'var(--c-jur)' },
  { id: 'acceleration', label: 'La course s’accélère', color: 'var(--c-eco)' }
]

export const timeline = [
  {
    era: 'essais',
    date: '1979',
    title: 'Un premier raclage du fond',
    text: 'Un essai de collecte racle le fond du Pacifique. Réétudié en 2023, le site reste moins riche en biodiversité que les zones voisines (Jones et al., 2025).'
  },
  {
    era: 'droit',
    date: '1980',
    title: 'Une loi américaine',
    text: 'Les États-Unis se dotent de leur propre loi sur les minerais des grands fonds, appliquée par la NOAA (Congressional Research Service, 2026).'
  },
  {
    era: 'droit',
    date: '1982',
    title: 'La Convention de Montego Bay',
    text: 'La Convention des Nations unies sur le droit de la mer fait de « la Zone » un patrimoine commun de l’humanité (Nations unies, 1982).'
  },
  {
    era: 'droit',
    date: '1994',
    title: 'L’AIFM aux commandes',
    text: 'Un accord confie la gestion des fonds internationaux à l’Autorité internationale des fonds marins, basée à Kingston.'
  },
  {
    era: 'droit',
    date: '2004',
    title: 'Le statut d’autonomie polynésien',
    text: 'La loi organique confie à la Polynésie la gestion de ses ressources marines, sauf les matières premières stratégiques, qui relèvent de l’État (Assemblée nationale, 2026).'
  },
  {
    era: 'acceleration',
    date: '2022',
    title: 'Un essai industriel à 4 280 m',
    text: 'Dans la zone de Clarion-Clipperton, un collecteur remonte plus de 3 000 tonnes de nodules (Stewart et al., 2025).'
  },
  {
    era: 'acceleration',
    date: 'Novembre 2022',
    title: 'La France pour l’interdiction',
    text: 'À la COP27, Emmanuel Macron défend l’interdiction de l’exploitation des grands fonds. Le secrétaire d’État à la mer assure qu’il n’y aura pas de licence dans la ZEE française (Faatau, 2022).'
  },
  {
    era: 'acceleration',
    date: 'Décembre 2022',
    title: 'Le moratoire polynésien',
    text: 'L’assemblée de la Polynésie française adopte un moratoire sur l’exploitation de ses grands fonds, par 45 voix contre 11 (Outremers 360, 2022).'
  },
  {
    era: 'acceleration',
    date: 'Mars 2025',
    title: 'Te Reo O Te Moana',
    text: 'Le gouvernement polynésien signe l’appel des peuples du Pacifique, qui présente l’océan comme un ancêtre et réclame un moratoire (Faatau, 2025).'
  },
  {
    era: 'acceleration',
    date: '24 avril 2025',
    title: 'Un décret présidentiel américain',
    text: 'La Maison-Blanche demande d’accélérer l’instruction des licences au-delà des juridictions nationales (Congressional Research Service, 2026).'
  },
  {
    era: 'acceleration',
    date: 'Février 2026',
    title: 'Une réponse parlementaire',
    text: 'Le gouvernement français rappelle que l’État conserve la compétence sur les matières premières stratégiques (Assemblée nationale, 2026).'
  },
  {
    era: 'acceleration',
    date: 'Juin 2026',
    title: 'La NOAA ouvre la consultation',
    text: 'Le dossier d’American Deep Sea Minerals, environ 100 000 km² du bassin de South Penrhyn, est soumis à consultation jusqu’au 3 août (NOAA, 2026).'
  },
  {
    era: 'acceleration',
    date: '29 juillet 2026',
    title: 'Le vœu polynésien',
    text: 'Le gouvernement polynésien demande à l’État français d’obtenir la suspension ou le rejet du projet (Outremers 360, 2026a).',
    trigger: true
  },
  {
    era: 'acceleration',
    date: '5 novembre 2026',
    title: 'Une résolution unanime',
    text: 'L’assemblée de la Polynésie adopte à l’unanimité une résolution sur la souveraineté du peuple polynésien sur ses ressources (Tahiti Infos, 2026a).'
  },
  {
    era: 'acceleration',
    date: '18 novembre 2026',
    title: 'Les démentis',
    text: 'Des scientifiques et des entreprises cités dans le dossier d’American Deep Sea Minerals démentent leur soutien au projet (AFP, 2026).'
  }
]

// Partie II
export const enjeuxIntro =
  'Les enjeux sont à la fois les domaines touchés par la controverse et les arènes où les acteurs s’affrontent. Nous les présentons par ordre d’importance pour notre problématique, centrée sur la question « qui décide ? ».'

export const enjeux = [
  {
    id: 'juridique',
    qualif: 'Deux droits pour un même fond : CNUDM contre loi américaine, Paris contre Papeete',
    chip: 'Juridique : qui a compétence',
    rank: 1,
    label: 'Juridique',
    question: 'Qui est compétent ?',
    color: 'var(--c-jur)',
    arene: ['AIFM', 'NOAA', 'Parlement français', 'Conseil constitutionnel'],
    why: 'C’est le cœur de la problématique.',
    heading: 'Un enjeu juridique : qui décide ?',
    paragraphs: [
      'Deux conflits de compétence se superposent. Au niveau international, la procédure américaine fait concurrence au régime de l’AIFM.',
      'Au niveau national, le statut d’autonomie de la Polynésie (loi organique de 2004) lui confie la gestion de ses ressources marines, sauf les « matières premières stratégiques », qui relèvent de l’État. Or cette liste peut être modifiée par l’État seul, ce que dénonce la députée Mereana Reid Arbelot (Assemblée nationale, 2026).'
    ]
  },
  {
    id: 'scientifique',
    qualif: 'Des écosystèmes mal connus, des dégâts déjà mesurés',
    chip: 'Scientifique : impacts incertains',
    rank: 2,
    label: 'Scientifique et écologique',
    question: 'Que sait-on des impacts ?',
    color: 'var(--c-sci)',
    arene: ['Revues scientifiques', 'Expertises publiques (IRD)'],
    why: 'L’incertitude alimente tous les autres débats.',
    heading: 'Un enjeu scientifique et écologique : une forte incertitude',
    stats: [
      { value: 37, label: 'd’animaux en moins dans les sédiments raclés' },
      { value: 32, label: 'd’espèces en moins' }
    ],
    paragraphs: [
      'Les écosystèmes des grands fonds restent très mal connus. Une étude publiée en 2025 a mesuré les effets d’un essai industriel de collecte dans la zone de Clarion-Clipperton : le nombre d’animaux vivant dans les sédiments raclés par la machine a baissé de 37 %, et le nombre d’espèces de 32 % (Stewart et al., 2025). Cette étude avait été commandée par The Metals Company, principal promoteur de l’exploitation (The Northern Miner, 2025).',
      'Une autre étude, sur l’« oxygène noir », suggère que les nodules pourraient produire de l’oxygène au fond de l’océan (Sweetman et al., 2024) ; ce résultat est contesté par d’autres chercheurs et par l’industrie. L’incertitude porte donc à la fois sur l’ampleur des dégâts et sur le rôle même des nodules dans l’écosystème.',
      'L’arène de cet enjeu est celle des revues et des expertises publiques, comme l’expertise collective de l’IRD (Outremers 360, 2026b).'
    ]
  },
  {
    id: 'economique',
    qualif: 'La course aux métaux critiques entre puissances',
    chip: 'Économique : métaux critiques',
    rank: 3,
    label: 'Économique et géopolitique',
    question: 'Pourquoi le projet existe-t-il ?',
    color: 'var(--c-eco)',
    arene: ['Marchés des métaux', 'Relations entre États du Pacifique'],
    why: 'Il explique pourquoi le projet existe.',
    heading: 'Un enjeu économique et géopolitique',
    paragraphs: [
      'Pour leurs partisans, les nodules offrent un accès à des métaux jugés critiques pour la transition énergétique et l’industrie (Congressional Research Service, 2026). Le dirigeant d’American Deep Sea Minerals présente d’ailleurs son projet comme un programme d’études scientifiques et environnementales (Alberts, 2026).',
      'La compétition entre puissances pèse aussi : les États-Unis renforcent leur présence dans la région, avec un investissement de 101 millions de dollars dans le port de Penrhyn aux îles Cook (Samoa News, 2026). À l’inverse, le gouvernement polynésien a fait étudier des alternatives économiques à l’exploitation (Gouvernement de la Polynésie française, 2026).'
    ]
  },
  {
    id: 'politique',
    qualif: 'Souveraineté polynésienne et lien culturel à l’océan',
    chip: 'Politique : souveraineté',
    rank: 4,
    label: 'Politique et culturel',
    question: 'Qui parle pour la Polynésie ?',
    color: 'var(--c-pol)',
    arene: ['Assemblée de la Polynésie française', 'Instances de l’ONU'],
    why: 'Il explique les divisions internes à la Polynésie.',
    heading: 'Un enjeu politique et culturel',
    paragraphs: [
      'La Polynésie figure sur la liste onusienne des territoires non autonomes. Pour une partie des élus, la maîtrise des ressources des fonds marins est liée à la question de la souveraineté et de la décolonisation (Assemblée nationale, 2026). Cet enjeu se joue à l’assemblée de la Polynésie française et dans les instances de l’ONU.',
      'L’océan a aussi une forte dimension culturelle. En mars 2025, le gouvernement polynésien a signé l’appel « Te Reo O Te Moana » des peuples du Pacifique, qui présente l’océan comme un ancêtre et un fondement de leur identité commune, et réclame un moratoire sur l’exploitation des grands fonds (Faatau, 2025).'
    ]
  }
]

export const cadrages = {
  intro:
    'Comme dans le cas du véhicule électrique étudié par Callon, où EDF et Renault ne décrivaient pas les mêmes enjeux pour le même objet (Callon, 1979), les acteurs de notre controverse ne définissent pas le problème de la même façon. Chacun met en avant l’enjeu qui sert sa position : leurs débats sont des luttes pour imposer leur propre définition du problème.',
  callonExemple: [
    { who: 'EDF', enjeux: ['Social', 'Technique', 'Écologique'] },
    { who: 'Renault', enjeux: ['Social', 'Technique', 'Économique', 'Politique'] }
  ],
  items: [
    {
      actor: 'Gouvernement polynésien',
      pour: 'Pour le gouvernement polynésien',
      actorId: 'gouv-pf',
      definition: 'Une menace pour un écosystème mal connu et un mauvais calcul économique (Outremers 360, 2026b)',
      enjeux: ['scientifique', 'economique'],
      label: 'Écologique et économique'
    },
    {
      actor: 'Oscar Temaru',
      pour: 'Pour Oscar Temaru',
      actorId: 'temaru',
      definition: 'Une question de souveraineté du peuple polynésien sur ses ressources (Tahiti Infos, 2026a)',
      enjeux: ['politique'],
      label: 'Politique'
    },
    {
      actor: 'ADSM et administration américaine',
      pour: 'Pour ADSM et l’administration américaine',
      actorId: 'adsm',
      definition: 'Un accès à des métaux critiques (Congressional Research Service, 2026)',
      enjeux: ['economique'],
      label: 'Économique et géopolitique'
    },
    {
      actor: 'État français',
      pour: 'Pour l’État français',
      actorId: 'etat-fr',
      definition: 'Une question de compétence sur des ressources stratégiques (Assemblée nationale, 2026)',
      enjeux: ['juridique'],
      label: 'Juridique'
    },
    {
      actor: 'Scientifiques',
      pour: 'Pour les scientifiques',
      actorId: 'scientifiques',
      definition: 'Un manque de connaissances qui rend toute décision prématurée (Stewart et al., 2025)',
      enjeux: ['scientifique'],
      label: 'Scientifique'
    }
  ],
  conclusion:
    'La résolution adoptée à l’unanimité par l’assemblée de la Polynésie en novembre 2026 montre l’effet de ces cadrages : tous les élus s’accordent sur le cadrage « souveraineté », mais restent divisés sur l’usage des ressources (Tahiti Infos, 2026a).'
}

export const callon = {
  intro:
    'Callon, Lascoumes et Barthe (2001) proposent six critères pour juger si une procédure de débat donne leur place aux groupes concernés : l’intensité, l’ouverture et la qualité du débat, puis l’égalité d’accès, la transparence et la clarté des règles (Aggeri, 2002).',
  groupes: [
    {
      title: 'Le débat',
      criteres: [
        { name: 'Intensité', ok: false },
        { name: 'Ouverture', ok: false },
        { name: 'Qualité', ok: false }
      ]
    },
    {
      title: 'La procédure',
      criteres: [
        { name: 'Égalité d’accès', ok: false },
        { name: 'Transparence', ok: true, note: 'Le dossier et les transcriptions sont publics.' },
        { name: 'Clarté des règles', ok: false }
      ]
    }
  ],
  constats: [
    { value: 1, suffix: '', label: 'seule audition publique, de deux heures' },
    { value: 3, suffix: ' min', label: 'de parole par intervenant' },
    { text: 'EN', label: 'les commentaires sont attendus en anglais' }
  ],
  bilan:
    'Appliqués à la procédure américaine, ces critères montrent une faible place laissée aux Polynésiens : une seule audition publique de deux heures, des commentaires attendus en anglais, trois minutes de parole par intervenant (NOAA, 2026). Seule la transparence est réelle, puisque le dossier et les transcriptions sont publics.'
}

export const conclusion = {
  paragraphs: [
    'La controverse sur les grands fonds polynésiens ne se limite pas à un face-à-face entre défenseurs et adversaires de l’exploitation minière. Chaque acteur la définit à partir de l’enjeu qui sert sa position : la protection d’un écosystème mal connu, la souveraineté d’un peuple, l’accès à des métaux critiques ou la compétence juridique.',
    'Ces cadrages produisent des alliances inattendues et des conflits au sein d’un même camp. La controverse reste ouverte : la demande américaine est en cours d’instruction, et le partage des compétences entre Paris et Papeete n’est pas tranché.'
  ],
  question:
    'Les procédures de décision sauront-elles donner une voix aux populations les plus directement concernées ?'
}
