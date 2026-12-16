/**
 * Explication de chaque thème (tag).
 * Tout tag utilisé dans une fiche DOIT figurer ici, sinon le build échoue.
 * Pour ajouter un tag : une entrée, un libellé lisible, une définition courte et neutre.
 */
export interface DefinitionTag {
  libelle: string;
  categorie: 'Parenté' | 'Organisation politique' | 'Économie' | 'Croyances et rites' | 'Langues et groupes' | 'Histoire de la discipline';
  description: string;
}

export const TAGS: Record<string, DefinitionTag> = {
  // Parenté
  matrilineaire: {
    libelle: 'Matrilinéaire',
    categorie: 'Parenté',
    description:
      'Se dit d’une société où l’appartenance à un groupe de parenté (lignage, clan) se transmet par les femmes : on appartient au groupe de sa mère. Cela ne veut pas dire que les femmes détiennent le pouvoir (ce serait un « matriarcat », notion très discutée) ; l’autorité revient souvent au frère de la mère.',
  },
  patrilineaire: {
    libelle: 'Patrilinéaire',
    categorie: 'Parenté',
    description:
      'Se dit d’une société où l’appartenance au lignage ou au clan se transmet par les hommes : on appartient au groupe de son père. C’est le mode de filiation le plus fréquent dans les échantillons comparatifs.',
  },
  'lignages-segmentaires': {
    libelle: 'Lignages segmentaires',
    categorie: 'Parenté',
    description:
      'Modèle d’organisation où des groupes de descendance s’emboîtent les uns dans les autres (lignages mineurs, majeurs, clans) et s’allient ou s’opposent selon l’échelle d’un conflit. Formalisé à partir des Nuer par Evans-Pritchard ; il a depuis été critiqué comme une idéalisation, mais reste une référence de l’histoire de la discipline.',
  },
  'mariage-et-alliance': {
    libelle: 'Mariage et alliance',
    categorie: 'Parenté',
    description:
      'Fiches où les règles de mariage (qui épouser, qui ne pas épouser, quelles prestations échanger entre familles) occupent une place importante dans les descriptions ethnographiques.',
  },

  // Organisation politique
  'societe-sans-etat': {
    libelle: 'Société sans État',
    categorie: 'Organisation politique',
    description:
      'Société où l’ordre politique ne repose pas sur un appareil central permanent (roi, administration, armée). L’expression, longtemps opposée aux « sociétés à État », a nourri des débats importants, de l’anthropologie britannique à Pierre Clastres.',
  },
  chefferie: {
    libelle: 'Chefferie',
    categorie: 'Organisation politique',
    description:
      'Organisation politique où des chefs, souvent issus de lignages de rang supérieur, exercent une autorité reconnue sur un territoire ou un groupe, sans pour autant former un État.',
  },
  'grands-hommes': {
    libelle: 'Grands hommes',
    categorie: 'Organisation politique',
    description:
      'Forme d’autorité, décrite surtout en Mélanésie, où le prestige s’acquiert (par la guerre, l’initiation, la redistribution de richesses) plutôt qu’il ne s’hérite. Maurice Godelier a proposé de distinguer « grands hommes » et big men.',
  },

  // Économie
  pastoralisme: {
    libelle: 'Pastoralisme',
    categorie: 'Économie',
    description:
      'Mode de vie centré sur l’élevage de troupeaux (bovins, chameaux, rennes, moutons…). Il s’accompagne souvent de déplacements saisonniers (transhumance) et le bétail y a fréquemment une valeur sociale et symbolique bien au-delà de l’économie.',
  },
  'chasse-cueillette': {
    libelle: 'Chasse et cueillette',
    categorie: 'Économie',
    description:
      'Économie fondée principalement sur la chasse, la pêche et la cueillette plutôt que sur l’agriculture ou l’élevage. Les sociétés concernées ont longtemps été présentées à tort comme des « vestiges » de la préhistoire ; elles ont leur propre histoire et sont en contact avec leurs voisins.',
  },
  horticulture: {
    libelle: 'Horticulture',
    categorie: 'Économie',
    description:
      'Agriculture de jardins, à la main (bâton à fouir, houe), sans charrue : ignames, taros, manioc, etc. Souvent associée à l’essartage (défrichement par brûlis et rotation des parcelles).',
  },
  agriculture: {
    libelle: 'Agriculture',
    categorie: 'Économie',
    description:
      'Fiches où la culture des champs (céréales, notamment) est l’activité de subsistance principale.',
  },
  echange: {
    libelle: 'Échange et don',
    categorie: 'Économie',
    description:
      'Sociétés dont les systèmes d’échange (dons, contre-dons, circuits cérémoniels, sphères d’échange) ont été au cœur des débats anthropologiques, depuis l’« Essai sur le don » de Marcel Mauss (1925).',
  },
  kula: {
    libelle: 'Kula',
    categorie: 'Économie',
    description:
      'Circuit d’échanges cérémoniels entre les îles de l’est de la Nouvelle-Guinée : des colliers et des brassards de coquillages circulent en sens opposés entre partenaires. Rendue célèbre par Malinowski (1922).',
  },
  potlatch: {
    libelle: 'Potlatch',
    categorie: 'Économie',
    description:
      'Cérémonie des peuples de la côte nord-ouest de l’Amérique du Nord, où un hôte distribue des biens pour affirmer un statut, marquer un événement ou transmettre des droits. Interdit au Canada entre 1885 et 1951.',
  },

  // Croyances et rites
  chamanisme: {
    libelle: 'Chamanisme',
    categorie: 'Croyances et rites',
    description:
      'Ensemble de pratiques où un spécialiste (chamane) entre en relation avec des êtres invisibles — esprits, ancêtres, « maîtres » des animaux — pour soigner, protéger ou guider. Le mot vient d’une langue toungouse de Sibérie ; son extension au monde entier est discutée.',
  },
  sorcellerie: {
    libelle: 'Sorcellerie',
    categorie: 'Croyances et rites',
    description:
      'Fiches où l’explication du malheur par l’action malveillante d’autrui (et les moyens de la détecter : oracles, devins) a été étudiée en détail. L’étude d’Evans-Pritchard sur les Azandé (1937) a montré la cohérence de ces systèmes d’explication.',
  },
  'rites-de-passage': {
    libelle: 'Rites de passage',
    categorie: 'Croyances et rites',
    description:
      'Rites qui marquent le passage d’un statut à un autre (naissance, initiation, mariage, mort). Arnold van Gennep (1909) y distingue trois phases : séparation, marge, agrégation ; Victor Turner a approfondi la phase de marge (« liminarité »).',
  },
  initiation: {
    libelle: 'Initiation',
    categorie: 'Croyances et rites',
    description:
      'Rites, souvent longs et collectifs, par lesquels des jeunes accèdent au statut d’adulte ou à un savoir réservé. Une partie de ces savoirs est volontairement secrète : Socrate ne les publie pas.',
  },
  cosmologie: {
    libelle: 'Cosmologie',
    categorie: 'Croyances et rites',
    description:
      'Manière dont une société pense l’ordre du monde : origine, place des humains, des animaux, des esprits. Philippe Descola a proposé de comparer ces conceptions en quatre « ontologies » (animisme, totémisme, analogisme, naturalisme).',
  },
  animisme: {
    libelle: 'Animisme',
    categorie: 'Croyances et rites',
    description:
      'Au sens de Philippe Descola : conception où humains et non-humains (animaux, plantes) partagent une intériorité semblable mais diffèrent par leur corps. À ne pas confondre avec l’ancien sens évolutionniste du mot (Tylor), aujourd’hui abandonné.',
  },

  // Langues et groupes
  nilotiques: {
    libelle: 'Peuples nilotiques',
    categorie: 'Langues et groupes',
    description:
      'Peuples parlant des langues nilotiques, implantés dans le bassin du Nil et la région des Grands Lacs (Soudan du Sud, Éthiopie, Ouganda, Kenya, Tanzanie). On distingue des branches occidentale (nuer, dinka, luo…), orientale (maasai, turkana…) et méridionale (kalenjin…). Le terme est d’abord linguistique : il ne désigne ni une « race » ni une culture unique.',
  },
  bantous: {
    libelle: 'Peuples de langue bantoue',
    categorie: 'Langues et groupes',
    description:
      'Peuples parlant l’une des quelques centaines de langues bantoues, branche de la famille Niger-Congo répandue dans la majeure partie de l’Afrique centrale, orientale et australe. Comme « nilotique », c’est une catégorie linguistique, pas ethnique.',
  },
  'langues-khoe-san': {
    libelle: 'Langues « khoisan »',
    categorie: 'Langues et groupes',
    description:
      'Langues d’Afrique australe et orientale connues notamment pour leurs consonnes à clic. « Khoisan » est une étiquette commode mais pas une famille prouvée : les linguistes la répartissent aujourd’hui en plusieurs familles indépendantes (Kx’a, Tuu, Khoe-Kwadi…).',
  },
  'langues-austronesiennes': {
    libelle: 'Langues austronésiennes',
    categorie: 'Langues et groupes',
    description:
      'Grande famille de langues, de Madagascar à l’île de Pâques en passant par Taïwan, l’Indonésie et le Pacifique. Les langues polynésiennes et la plupart des langues mélanésiennes côtières en font partie.',
  },
  amazonie: {
    libelle: 'Amazonie',
    categorie: 'Langues et groupes',
    description:
      'Peuples des basses terres d’Amérique du Sud (bassin de l’Amazone et régions voisines). Regroupement géographique, non linguistique : on y compte des dizaines de familles de langues.',
  },
  'cote-nord-ouest': {
    libelle: 'Côte nord-ouest',
    categorie: 'Langues et groupes',
    description:
      'Peuples de la côte pacifique de l’Amérique du Nord, du sud-est de l’Alaska au nord de la Californie : sociétés de pêcheurs (saumon notamment), à rangs, connues pour leurs mâts sculptés et le potlatch.',
  },

  // Histoire de la discipline
  'terrain-classique': {
    libelle: 'Terrain classique',
    categorie: 'Histoire de la discipline',
    description:
      'Peuples qui ont fait l’objet d’une monographie devenue un classique de l’anthropologie. Attention : ces descriptions sont datées, souvent produites en contexte colonial, et ne décrivent pas la situation actuelle.',
  },
  controverse: {
    libelle: 'Controverse',
    categorie: 'Histoire de la discipline',
    description:
      'Fiches liées à un débat scientifique notable (restudy contestant une description classique, polémique méthodologique ou éthique). La fiche doit présenter les positions en présence.',
  },
  'auteurs-autochtones': {
    libelle: 'Auteurs et autrices autochtones',
    categorie: 'Histoire de la discipline',
    description:
      'Fiches dont les sources comprennent des travaux écrits ou co-écrits par des membres du peuple concerné.',
  },
  honneur: {
    libelle: 'Honneur et honte',
    categorie: 'Organisation politique',
    description:
      'Thème central de l’anthropologie méditerranéenne des années 1950-1970 (Pitt-Rivers, Campbell, Bourdieu) : la réputation d’une famille, liée notamment à la conduite de ses membres, règle une grande partie des relations sociales. Le modèle d’une « aire culturelle méditerranéenne » unifiée par l’honneur a ensuite été critiqué.',
  },
  'minorite-linguistique': {
    libelle: 'Minorité linguistique',
    categorie: 'Langues et groupes',
    description:
      'Peuples dont la langue n’est pas (ou pas seule) la langue officielle de l’État où ils vivent : breton, basque, langues sames, romani… Souvent liés à des politiques passées d’assimilation et à des mouvements actuels de revitalisation.',
  },
  'societes-paysannes': {
    libelle: 'Sociétés paysannes',
    categorie: 'Économie',
    description:
      'Communautés rurales intégrées à un État et à un marché, étudiées par les « études de communauté » et l’ethnologie de l’Europe : exploitation familiale, héritage de la terre, célibat, exode rural.',
  },
  nomadisme: {
    libelle: 'Nomadisme et itinérance',
    categorie: 'Économie',
    description:
      'Modes de vie où le groupe se déplace régulièrement : transhumance pastorale, itinérance commerciale ou artisanale. Les politiques de sédentarisation forcée ont touché la plupart des groupes concernés.',
  },
  europe: {
    libelle: 'Ethnologie de l’Europe',
    categorie: 'Histoire de la discipline',
    description:
      'Fiches issues de l’anthropologie de l’Europe, longtemps tenue pour moins « légitime » que l’étude de terrains lointains. Elle porte souvent sur des régions ou des minorités plutôt que sur des nations entières.',
  },
};
