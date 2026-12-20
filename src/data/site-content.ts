import type { SphereId } from "@/types/practice";

export interface SphereDetail {
  id: SphereId;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  causalExplanation: string;
  symptoms: string[];
  manualApproach: string;
  recommendedTariff: string;
  averageSessions: string;
}

export const CONSULTATION_SPHERES: SphereDetail[] = [
  {
    id: "vertebrale",
    title: "Vertébrale & Articulaire",
    shortTitle: "Dos & Articulations",
    tagline: "Colonne vertébrale, névralgies et mobilité périphérique",
    summary:
      "Prise en charge des blocages articulaires, douleurs rachidiennes aiguës ou chroniques et irritations nerveuses d'origine mécanique.",
    causalExplanation:
      "Une perte de mobilité d'un étage vertébral ou d'une articulation périphérique perturbe le jeu biomécanique local et peut irriter une racine nerveuse ou sursolliciter un tendon à distance. L'analyse étiopathique remonte jusqu'à cet étage précis.",
    symptoms: [
      "Lombalgies, lumbagos, sciatiques et cruralgies",
      "Cervicalgies, torticolis, névralgies cervico-brachiales",
      "Dorsalgies, douleurs intercostales, névralgies d'Arnold",
      "Entorses bénignes, tendinites, épicondylites, syndrome du canal carpien",
      "Suivi biomécanique du sportif et récupération post-traumatique",
    ],
    manualApproach:
      "Mobilisations articulaires ciblées, levées de restriction précises et indolores, sans manœuvre forcée.",
    recommendedTariff: "Consultation Adulte (60 € · 45 min)",
    averageSessions: "1 à 4 séances en moyenne",
  },
  {
    id: "digestive",
    title: "Sphère Digestive",
    shortTitle: "Digestion & Transit",
    tagline: "Troubles fonctionnels digestifs et confort abdominal",
    summary:
      "Accompagnement manuel des troubles fonctionnels digestifs sans lésion organique avérée, souvent liés à une perturbation mécanique ou neuro-végétative.",
    causalExplanation:
      "La motilité œsophagienne, gastrique et intestinale dépend à la fois de la mobilité des attaches viscérales (diaphragme, mésentère) et de l'innervation issue du rachis dorsal et lombaire. Restaurer cet équilibre mécanique lève la gêne à la source.",
    symptoms: [
      "Reflux gastro-œsophagien (RGO) et brûlures fonctionnelles",
      "Ballonnements, aérophagie, digestion lente",
      "Constipation chronique ou troubles du transit",
      "Colopathies fonctionnelles (syndrome de l'intestin irritable)",
      "Troubles hépatobiliaires fonctionnels et pesanteurs post-prandiales",
    ],
    manualApproach:
      "Techniques manuelles abdominales douces et régulation des étages vertébraux correspondants.",
    recommendedTariff: "Consultation Adulte (60 € · 45 min)",
    averageSessions: "2 à 5 séances en moyenne",
  },
  {
    id: "orl",
    title: "ORL & Respiratoire",
    shortTitle: "ORL & Respiratoire",
    tagline: "Sinus, oreille moyenne, vertiges et dynamique respiratoire",
    summary:
      "Réduction des récidives ORL d'origine mécanique grâce à la restauration du drainage local et de la régulation neuro-vasculaire cervicale.",
    causalExplanation:
      "De nombreuses sinusites chroniques, otites séreuses ou vertiges bénins entretiennent un défaut de drainage muqueux et vasculaire lié aux premières vertèbres cervicales et à la charnière cervico-crânienne.",
    symptoms: [
      "Sinusites chroniques et rhinites non allergiques",
      "Otites séreuses à répétition (adulte et enfant)",
      "Vertiges positionnels bénins et sensations d'instabilité",
      "Acouphènes d'origine mécanique ou cervicale",
      "Gêne respiratoire fonctionnelle et accompagnement de l'asthme en complément du suivi médical",
    ],
    manualApproach:
      "Gestes manuels doux sur le rachis cervical haut, la sphère crânio-faciale et la cage thoracique.",
    recommendedTariff: "Consultation Adulte (60 € · 45 min)",
    averageSessions: "2 à 4 séances en moyenne",
  },
  {
    id: "gyneco",
    title: "Gynécologique & Grossesse",
    shortTitle: "Cycle & Grossesse",
    tagline: "Confort pelvien, accompagnement prénatal et post-partum",
    summary:
      "Accompagnement spécifique de la femme à chaque étape : troubles fonctionnels du cycle, adaptations mécaniques de la grossesse et récupération post-accouchement.",
    causalExplanation:
      "Le petit bassin associe un équilibre ligamentaire, vasculaire et nerveux fin (charnière dorso-lombaire et sacrum). Durant la grossesse, le déplacement du centre de gravité sollicite intensément le bassin et le rachis lombaire.",
    symptoms: [
      "Douleurs de règles (dysménorrhées fonctionnelles) et cycles irréguliers",
      "Lombalgies, sciatiques et douleurs ligamentaires de la femme enceinte",
      "Reflux gastriques et gêne respiratoire du 2e et 3e trimestre",
      "Préparation mécanique du bassin avant l'accouchement",
      "Bilan post-partum (bassin, coccyx, rachis) dès quelques semaines après la naissance",
    ],
    manualApproach:
      "Techniques externes douces, positions adaptées à chaque trimestre (coussin de grossesse), respect strict du confort maternel et fœtal.",
    recommendedTariff: "Consultation Adulte (60 € · 45 min)",
    averageSessions: "1 à 3 séances selon le stade",
  },
  {
    id: "nourrisson",
    title: "Nourrissons & Enfants",
    shortTitle: "Nourrissons & Enfants",
    tagline: "Gestes ultra-doux dès les premières semaines de vie",
    summary:
      "Prise en charge toute en douceur des troubles fonctionnels du nouveau-né et de l'enfant, dans le calme et en présence constante des parents.",
    causalExplanation:
      "Les contraintes mécaniques de fin de grossesse ou de l'accouchement (travail long, ventouse, forceps, présentation particulière) peuvent créer de discrètes restrictions cervicales ou viscérales retentissant sur la succion, la digestion ou le sommeil.",
    symptoms: [
      "Coliques du nourrisson, pleurs inconsolables en fin de journée",
      "Régurgitations et reflux fonctionnels du bébé",
      "Troubles du sommeil et agitation nocturne",
      "Torticolis positionnel et rotation préférentielle de la tête",
      "Otites et rhinopharyngites récidivantes chez le jeune enfant",
    ],
    manualApproach:
      "Pression manuelle extrêmement légère (quelques grammes), sans aucune manipulation brusque, au rythme du bébé.",
    recommendedTariff: "Consultation Nourrisson / Enfant (50 € · 40 min)",
    averageSessions: "1 à 3 séances espacées",
  },
];

export interface OrientationChoice {
  id: string;
  zoneLabel: string;
  zoneHint: string;
  options: {
    id: string;
    label: string;
    sphere: SphereId;
    profile: string;
    causalInsight: string;
    recommendedConsultation: string;
    estimatedDuration: string;
    estimatedFee: string;
  }[];
}

export const ORIENTATION_CHOICES: OrientationChoice[] = [
  {
    id: "dos_cou",
    zoneLabel: "Dos, nuque ou nerf coincé",
    zoneHint: "Lombaires, cervicales, sciatique, torticolis",
    options: [
      {
        id: "lombalgie_sciatique",
        label: "Lombalgie, lumbago ou douleur qui descend dans la jambe",
        sphere: "vertebrale",
        profile: "Adulte",
        causalInsight:
          "En étiopathie, une sciatique ou un lumbago traduit fréquemment un blocage mécanique d'un étage lombaire (souvent L4-L5 ou L5-S1) irritant la racine nerveuse. Le travail vise la cause vertébrale.",
        recommendedConsultation: "Consultation Adulte — Sphère vertébrale",
        estimatedDuration: "45 min",
        estimatedFee: "60 €",
      },
      {
        id: "cervicalgie_cephalee",
        label: "Raideur de nuque, torticolis ou maux de tête d'origine cervicale",
        sphere: "vertebrale",
        profile: "Adulte",
        causalInsight:
          "Une restriction des étages cervicaux hauts ou moyens perturbe la mobilité du cou et peut irriter le nerf d'Arnold ou le plexus brachial. Un geste ciblé et doux rétablit le mouvement.",
        recommendedConsultation: "Consultation Adulte — Sphère vertébrale",
        estimatedDuration: "45 min",
        estimatedFee: "60 €",
      },
      {
        id: "urgence_blocage",
        label: "Blocage aigu récent (moins de 48h) limitant fortement vos mouvements",
        sphere: "vertebrale",
        profile: "Urgence / Douleur aiguë",
        causalInsight:
          "Après vérification qu'aucun signe d'alerte médical n'impose un avis médecin en urgence, une prise en charge rapide limite la contracture réflexe et raccourcit le temps de récupération.",
        recommendedConsultation: "Consultation Urgence / Aiguë",
        estimatedDuration: "45 min",
        estimatedFee: "65 €",
      },
    ],
  },
  {
    id: "articulations_sport",
    zoneLabel: "Articulations & pratique sportive",
    zoneHint: "Épaule, genou, cheville, tendinite, entorse",
    options: [
      {
        id: "tendinite_sport",
        label: "Tendinite récidivante (épaule, coude, genou, tendon d'Achille)",
        sphere: "vertebrale",
        profile: "Sportif / Adulte",
        causalInsight:
          "Une tendinite qui récidive signale souvent une contrainte biomécanique mal compensée au-dessus ou au-dessous du tendon (bassin, cheville, rachis). L'étiopathe examine l'ensemble de la chaîne.",
        recommendedConsultation: "Consultation Adulte — Bilan biomécanique",
        estimatedDuration: "45 min",
        estimatedFee: "60 €",
      },
      {
        id: "entorse_suite",
        label: "Suite d'entorse bénigne ou sensation d'articulation « verrouillée »",
        sphere: "vertebrale",
        profile: "Sportif / Adulte",
        causalInsight:
          "Même après cicatrisation ligamentaire, un défaut de centrage articulaire peut persister et entretenir la douleur ou l'instabilité. La normalisation articulaire facilite la reprise.",
        recommendedConsultation: "Consultation Adulte — Sphère articulaire",
        estimatedDuration: "45 min",
        estimatedFee: "60 €",
      },
    ],
  },
  {
    id: "digestion",
    zoneLabel: "Ventre & digestion",
    zoneHint: "Reflux, ballonnements, transit, colopathie",
    options: [
      {
        id: "rgo_ballonnements",
        label: "Reflux gastro-œsophagien (RGO), brûlures ou digestion lourde",
        sphere: "digestive",
        profile: "Adulte",
        causalInsight:
          "Le cardia et le diaphragme forment une mécanique précise. Une tension diaphragmatique ou une restriction dorsale moyenne peut entretenir un reflux fonctionnel que l'on aborde manuellement.",
        recommendedConsultation: "Consultation Adulte — Sphère digestive",
        estimatedDuration: "45 min",
        estimatedFee: "60 €",
      },
      {
        id: "transit_colopathie",
        label: "Constipation chronique, ballonnements ou colopathie fonctionnelle",
        sphere: "digestive",
        profile: "Adulte",
        causalInsight:
          "L'approche causale croise l'examen viscéral doux et l'analyse de l'innervation neuro-végétative issue de la colonne vertébrale pour relancer une motricité intestinale harmonieuse.",
        recommendedConsultation: "Consultation Adulte — Sphère digestive",
        estimatedDuration: "45 min",
        estimatedFee: "60 €",
      },
    ],
  },
  {
    id: "orl_tete",
    zoneLabel: "ORL, sinus & vertiges",
    zoneHint: "Sinusites, otites, vertiges bénins",
    options: [
      {
        id: "sinusite_otite",
        label: "Sinusites chroniques, nez encombré ou otites séreuses à répétition",
        sphere: "orl",
        profile: "Adulte / Enfant",
        causalInsight:
          "Le drainage des sinus et de la trompe d'Eustache est étroitement régulé par la charnière cervico-crânienne. Restaurer sa mobilité aide à espacer durablement les épisodes récidivants.",
        recommendedConsultation: "Consultation — Sphère ORL",
        estimatedDuration: "45 min",
        estimatedFee: "60 €",
      },
      {
        id: "vertiges_mecaniques",
        label: "Vertiges positionnels bénins ou instabilité (bilan ORL rassurant)",
        sphere: "orl",
        profile: "Adulte",
        causalInsight:
          "Une fois les causes médicales écartées par votre médecin ou ORL, une perturbation cervicale haute peut être à l'origine de sensations vertigineuses réactives aux mouvements de tête.",
        recommendedConsultation: "Consultation Adulte — Sphère ORL",
        estimatedDuration: "45 min",
        estimatedFee: "60 €",
      },
    ],
  },
  {
    id: "grossesse_femme",
    zoneLabel: "Grossesse, post-partum & cycle",
    zoneHint: "Femme enceinte, douleurs de règles, bassin",
    options: [
      {
        id: "suivi_grossesse",
        label: "Sciatique de grossesse, douleurs du bassin ou reflux (femme enceinte)",
        sphere: "gyneco",
        profile: "Femme enceinte",
        causalInsight:
          "Les manipulations sont exclusivement douces et adaptées à votre trimestre afin de soulager le sacrum, les lombaires et le diaphragme sans aucune contrainte sur l'abdomen.",
        recommendedConsultation: "Consultation Suivi Grossesse",
        estimatedDuration: "45 min",
        estimatedFee: "60 €",
      },
      {
        id: "cycle_postpartum",
        label: "Douleurs de règles (dysménorrhées) ou bilan post-partum",
        sphere: "gyneco",
        profile: "Adulte / Post-partum",
        causalInsight:
          "Le rétablissement de l'équilibre mécanique et circulatoire du petit bassin et de la charnière dorso-lombaire permet d'apaiser de nombreux troubles fonctionnels pelviens.",
        recommendedConsultation: "Consultation Adulte — Sphère gynécologique",
        estimatedDuration: "45 min",
        estimatedFee: "60 €",
      },
    ],
  },
  {
    id: "bebe_enfant",
    zoneLabel: "Nourrisson & enfant",
    zoneHint: "Coliques, régurgitations, sommeil, torticolis",
    options: [
      {
        id: "coliques_rgo_bebe",
        label: "Coliques du nourrisson, régurgitations ou sommeil perturbé",
        sphere: "nourrisson",
        profile: "Nourrisson",
        causalInsight:
          "Des gestes manuels imperceptibles et parfaitement indolores apaisent les tensions digestives et cervicales liées à la naissance, en complément du suivi pédiatrique habituel.",
        recommendedConsultation: "Consultation Nourrisson / Enfant",
        estimatedDuration: "40 min",
        estimatedFee: "50 €",
      },
      {
        id: "torticolis_otites_enfant",
        label: "Tête tournée d'un côté, plagiocéphalie positionnelle ou otites répétées",
        sphere: "nourrisson",
        profile: "Nourrisson / Enfant",
        causalInsight:
          "Plus la prise en charge est précoce, plus la mobilité cervicale du bébé se libère rapidement grâce à des mobilisations d'une extrême douceur.",
        recommendedConsultation: "Consultation Nourrisson / Enfant",
        estimatedDuration: "40 min",
        estimatedFee: "50 €",
      },
    ],
  },
];

export const METHOD_STEPS = [
  {
    number: "01",
    title: "Anamnèse & Analyse causale",
    duration: "15 à 20 min",
    description:
      "Chaque consultation débute par un entretien approfondi : chronologie exacte de vos symptômes, antécédents médicaux et examens éventuels. Cette étape permet d'exclure tout drapeau rouge relevant de la médecine conventionnelle, puis de remonter méthodiquement du symptôme jusqu'à sa cause mécanique primaire.",
    keyPoints: [
      "Recueil rigoureux des signes cliniques",
      "Vérification des contre-indications (orientation médicale si besoin)",
      "Explication claire du raisonnement causal avant tout geste",
    ],
  },
  {
    number: "02",
    title: "Geste manuel précis et adapté",
    duration: "15 à 20 min",
    description:
      "Une fois la cause identifiée, j'interviens exclusivement avec mes mains par des manipulations douces, ciblées et non invasives. Le geste est toujours ajusté à votre morphologie, votre âge et votre confort — qu'il s'agisse d'un nourrisson, d'une femme enceinte, d'un sportif ou d'un senior.",
    keyPoints: [
      "Thérapie 100 % manuelle et sans médicament",
      "Techniques adaptées, sans craquement systématique",
      "Respect permanent du seuil de confort du patient",
    ],
  },
  {
    number: "03",
    title: "Suivi & Récupération durable",
    duration: "5 à 10 min + suivi",
    description:
      "En fin de séance, nous faisons le point sur les réactions attendues dans les 48 heures, les conseils simples d'accompagnement et le rythme de réévaluation. L'objectif n'est pas de multiplier les rendez-vous, mais d'obtenir un soulagement stable en un nombre limité de séances.",
    keyPoints: [
      "Conseils post-séance personnalisés (repos, hydratation, posture)",
      "En moyenne 1 à 4 séances selon l'ancienneté du trouble",
      "Remise systématique de la note d'honoraires pour votre mutuelle",
    ],
  },
];

export const DISCIPLINE_COMPARISON = [
  {
    criterion: "Approche principale",
    etiopathie:
      "Raisonnement mécaniste et causal strict : recherche la cause anatomique précise d'un trouble fonctionnel pour la lever manuellement.",
    osteopathie:
      "Approche globale du corps fondée sur l'équilibre des tissus (structurel, tissulaire, crânien, viscéral).",
    kinesitherapie:
      "Rééducation fonctionnelle, renforcement musculaire et récupération motrice (post-opératoire, traumatologie, neurologie).",
  },
  {
    criterion: "Formation & cadre",
    etiopathie:
      "6 années d'études à temps plein en Faculté d'Étiopathie (Paris, Rennes, Lyon, Toulouse). Inscription au Registre National des Étiopathes.",
    osteopathie:
      "5 années d'études en école agréée par le ministère de la Santé. Titre d'ostéopathe réglementé.",
    kinesitherapie:
      "5 années d'études (Diplôme d'État de masseur-kinésithérapeute). Profession paramédicale réglementée.",
  },
  {
    criterion: "Ordonnance médicale",
    etiopathie: "Non requise (accès direct en première intention).",
    osteopathie: "Non requise (accès direct).",
    kinesitherapie:
      "Requise pour le remboursement par l'Assurance Maladie (sauf dispositifs d'accès direct spécifiques).",
  },
  {
    criterion: "Prise en charge",
    etiopathie:
      "Hors Sécurité sociale. Remboursée par de nombreuses mutuelles sur présentation de la note d'honoraires.",
    osteopathie:
      "Hors Sécurité sociale. Remboursée par de nombreuses mutuelles selon le contrat.",
    kinesitherapie:
      "Prise en charge par l'Assurance Maladie (60 %) et les complémentaires santé.",
  },
  {
    criterion: "Complémentarité",
    etiopathie:
      "Idéale pour lever un blocage ou trouble fonctionnel récurrent ; oriente systématiquement vers le médecin si pathologie organique.",
    osteopathie:
      "Approche manuelle complémentaire selon la sensibilité et les habitudes du patient.",
    kinesitherapie:
      "Indispensable pour la rééducation active, le renforcement durable et le suivi post-chirurgical.",
  },
];

export interface PricingTier {
  id: string;
  name: string;
  price: number;
  duration: string;
  audience: string;
  description: string;
  highlights: string[];
  featured?: boolean;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "adulte",
    name: "Consultation Adulte",
    price: 60,
    duration: "45 min",
    audience: "Adultes, femmes enceintes, sportifs & seniors",
    description:
      "Bilan étiopathique complet, analyse causale approfondie, traitement manuel ciblé et conseils de récupération.",
    highlights: [
      "Anamnèse complète & recherche causale",
      "Traitement manuel doux et précis",
      "Note d'honoraires mutuelle remise sur place",
    ],
    featured: true,
  },
  {
    id: "nourrisson",
    name: "Nourrisson & Enfant",
    price: 50,
    duration: "40 min",
    audience: "De la naissance à 12 ans inclus",
    description:
      "Séance adaptée au rythme de l'enfant avec des gestes ultra-doux, en présence constante des parents.",
    highlights: [
      "Coliques, RGO, sommeil, torticolis, ORL",
      "Gestes doux sans aucune manœuvre brusque",
      "Bilan partagé avec les parents",
    ],
  },
  {
    id: "suivi",
    name: "Séance de suivi",
    price: 55,
    duration: "35 à 40 min",
    audience: "Contrôle dans les 4 semaines pour le même motif",
    description:
      "Réévaluation précise de l'évolution (échelle de douleur, mobilité) et consolidation du geste étiopathique.",
    highlights: [
      "Réévaluation de la chaîne causale",
      "Ajustement manuel si nécessaire",
      "Consolidation des résultats",
    ],
  },
  {
    id: "urgence",
    name: "Consultation Urgence",
    price: 65,
    duration: "45 min",
    audience: "Blocage aigu (lumbago, torticolis) sous 24–48h",
    description:
      "Créneaux réservés chaque jour pour les douleurs aiguës récentes nécessitant une intervention rapide.",
    highlights: [
      "Vérification stricte des drapeaux rouges",
      "Créneaux dédiés en priorité",
      "Appel conseillé le matin dès 8h30",
    ],
  },
];

export interface PatientReview {
  id: string;
  author: string;
  context: string;
  date: string;
  rating: number;
  text: string;
}

export const PATIENT_REVIEWS: PatientReview[] = [
  {
    id: "rev-1",
    author: "Camille L.",
    context: "Lombosciatique — Nantes",
    date: "Novembre 2026",
    rating: 5,
    text: "Après trois semaines de sciatique qui m'empêchait de travailler sereinement, Claire Moreau a pris le temps de m'expliquer précisément l'origine lombaire de ma douleur. Dès la deuxième séance, la gêne avait quasiment disparu. Approche très rassurante et rigoureuse.",
  },
  {
    id: "rev-2",
    author: "Julien & Marine M.",
    context: "Nourrisson 3 mois — Rezé",
    date: "Octobre 2026",
    rating: 5,
    text: "Nous avons consulté pour les coliques et régurgitations de notre fils. Les gestes sont d'une douceur impressionnante, notre bébé est resté totalement apaisé sur la table. Ses soirées ont nettement changé dès la première semaine.",
  },
  {
    id: "rev-3",
    author: "Sophie B.",
    context: "Suivi de grossesse — Saint-Herblain",
    date: "Octobre 2026",
    rating: 5,
    text: "Enceinte de 6 mois avec une sciatique tenace, j'appréhendais toute manipulation. Tout a été fait en douceur, dans une position parfaitement confortable, avec beaucoup d'écoute. J'ai pu reprendre mes marches quotidiennes.",
  },
  {
    id: "rev-4",
    author: "Antoine G.",
    context: "Coureur de fond — Orvault",
    date: "Septembre 2026",
    rating: 5,
    text: "Une tendinite au tendon d'Achille revenait à chaque préparation marathon. Au lieu de ne regarder que la cheville, elle a identifié une ancienne restriction du bassin et du péroné. Explications limpides et résultat durable.",
  },
  {
    id: "rev-5",
    author: "Hélène D.",
    context: "Sinusites chroniques — Nantes Centre",
    date: "Août 2026",
    rating: 5,
    text: "Je ne savais pas que l'étiopathie pouvait accompagner les sinusites à répétition. Après trois séances très ciblées sur le haut des cervicales, j'ai passé l'automne sans crise. Cabinet très calme et ponctuel.",
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "deroule",
    question: "Comment se déroule une première séance d'étiopathie ?",
    answer:
      "La séance dure environ 45 minutes et s'articule en trois temps : un entretien précis (anamnèse) pour retracer vos symptômes et vos antécédents, un examen clinique et biomécanique permettant d'identifier la cause mécanique du trouble tout en écartant les contre-indications, puis le traitement manuel doux et ciblé. En fin de séance, je vous explique le suivi envisagé et vous remets votre note d'honoraires.",
  },
  {
    id: "ordonnance",
    question: "Faut-il une ordonnance médicale pour consulter un étiopathe ?",
    answer:
      "Non, l'étiopathe est un praticien de première intention : vous pouvez prendre rendez-vous directement sans prescription préalable. Toutefois, si vous disposez d'examens récents (radiographies, IRM, échographies ou comptes rendus médicaux), n'hésitez pas à les apporter lors de la consultation.",
  },
  {
    id: "nombre-seances",
    question: "Combien de séances sont nécessaires en moyenne ?",
    answer:
      "Cela dépend de l'ancienneté et de la nature du trouble. Pour un blocage aigu récent (lumbago, torticolis), 1 à 2 séances suffisent généralement. Pour un trouble chronique ou installé depuis plusieurs mois (digestion, sinusites récidivantes, sciatique ancienne), on observe en moyenne 3 à 5 séances espacées de 1 à 3 semaines. Si aucune amélioration n'apparaît rapidement, la prise en charge est réévaluée ou réorientée vers votre médecin.",
  },
  {
    id: "remboursement",
    question: "Les consultations sont-elles remboursées par la Sécurité sociale ou la mutuelle ?",
    answer:
      "Les séances d'étiopathie ne sont pas remboursées par la Sécurité sociale. En revanche, plus de 80 % des complémentaires santé (mutuelles) prennent en charge tout ou partie de la consultation (forfait par séance ou plafond annuel). Une note d'honoraires conforme vous est systématiquement remise en fin de séance pour votre demande de remboursement.",
  },
  {
    id: "tenue",
    question: "Quelle tenue porter pour venir au cabinet ?",
    answer:
      "Privilégiez des vêtements souples et confortables (legging, jogging, t-shirt souple). Selon la zone examinée, le traitement peut s'effectuer habillé ou en sous-vêtements, toujours dans le respect strict de votre pudeur et de votre confort. Pour un nourrisson, pensez à apporter son carnet de santé, un lange et son doudou ou tétine.",
  },
  {
    id: "douleur-craquement",
    question: "Les manipulations étiopathiques sont-elles douloureuses ou font-elles « craquer » ?",
    answer:
      "Non. Les gestes étiopathiques sont précis, contrôlés et adaptés à chaque personne. Un léger bruit articulaire (cavitation gazeuse) peut parfois survenir lors d'une mobilisation vertébrale, mais il n'est ni systématique ni recherché pour lui-même. Chez le nourrisson, la femme enceinte ou le senior, seules des techniques très douces sont employées.",
  },
  {
    id: "contre-indications",
    question: "Quelles sont les limites et contre-indications de l'étiopathie ?",
    answer:
      "L'étiopathie agit sur les troubles fonctionnels d'origine mécanique réversible. Elle ne se substitue jamais à la médecine ni à la chirurgie : les pathologies infectieuses aiguës, inflammatoires évolutives, tumorales, fractures récentes, urgences neurologiques ou décompensations organiques relèvent exclusivement du médecin ou des urgences. En cas de drapeau rouge détecté lors du bilan, je vous réoriente immédiatement vers votre médecin traitant.",
  },
];
