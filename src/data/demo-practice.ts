import type { PracticeState } from "@/types/practice";

function formatOffsetDate(offsetDays: number): string {
  const base = new Date();
  base.setHours(12, 0, 0, 0);
  base.setDate(base.getDate() + offsetDays);
  const y = base.getFullYear();
  const m = String(base.getMonth() + 1).padStart(2, "0");
  const d = String(base.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function createInitialPracticeState(): PracticeState {
  const today = formatOffsetDate(0);
  const tomorrow = formatOffsetDate(1);
  const dayPlus2 = formatOffsetDate(2);
  const dayMinus1 = formatOffsetDate(-1);
  const dayMinus7 = formatOffsetDate(-7);
  const dayMinus14 = formatOffsetDate(-14);
  const dayMinus21 = formatOffsetDate(-21);
  const dayMinus28 = formatOffsetDate(-28);
  const dayMinus35 = formatOffsetDate(-35);
  const dayPlus14 = formatOffsetDate(14);

  return {
    lastSavedAt: new Date().toISOString(),
    patients: [
      {
        id: "pat-camille",
        firstName: "Camille",
        lastName: "Laurent",
        birthDate: "1992-04-18",
        gender: "F",
        phone: "06 48 12 79 34",
        email: "camille.laurent@exemple.fr",
        address: "28 boulevard Gabriel Guist'hau, 44000 Nantes",
        profession: "Architecte d'intérieur (position assise prolongée)",
        activity: "Pilates 1x/semaine, marche urbaine",
        gpName: "Dr Arnaud Lefèvre (Nantes)",
        mutuelle: "Alan Santé — Forfait 4 × 50 €/an",
        primarySphere: "vertebrale",
        medicalHistory: ["Épisode de lumbago en 2023 résolu en 2 séances"],
        surgicalHistory: ["Appendicectomie (2009)"],
        currentTreatments: ["Aucun traitement de fond"],
        redFlags: [],
        followUpStatus: "en_cours",
        nextControlDate: today,
        consentGiven: true,
        createdAt: dayMinus28,
        sessions: [
          {
            id: "ses-cam-1",
            date: dayMinus28,
            reason: "Lombosciatique gauche trajet L5-S1 depuis 12 jours",
            chronology:
              "Déclenchement après port de cartons au bureau ; irradiation fesse gauche puis face postéro-externe de cuisse, majorée en position assise prolongée.",
            eva: 8,
            causalChain: {
              primaryCause: "Restriction articulaire L5-S1 gauche en flexion-rotation + blocage sacro-iliaque homolatéral",
              intermediateMechanism: "Irritation mécanique de la racine S1 gauche et spasme réflexe du piriforme",
              symptom: "Lombalgie basse + sciatalgie postérieure gauche (EVA 8/10)",
            },
            anatomicalZones: [
              { zoneId: "lombaire", status: "both", note: "L4-L5 / L5-S1 gauche" },
              { zoneId: "bassin", status: "both", note: "Sacro-iliaque gauche" },
              { zoneId: "membres_inf", status: "restriction", note: "Irradiation trajet S1" },
            ],
            bilanCausal:
              "Testing neurologique rassurant (pas de déficit moteur ni de trouble sphinctérien, Lasègue positif à 55° à gauche). Dysfonction mécanique primaire centrée sur L5-S1 gauche et articulation sacro-iliaque gauche.",
            manipulations:
              "Normalisation douce sacro-iliaque gauche en décubitus latéral, décompression segmentaire L5-S1 gauche et détente myotensive du piriforme.",
            conseilsPostSeance:
              "Éviter la station assise continue > 45 min pendant 72h, marche douce 20 min/jour, hydratation 1,5 L, pas de port de charge.",
            reevaluationPrevue: "Réévaluation programmée à J+14.",
            durationMinutes: 45,
            fee: 60,
          },
          {
            id: "ses-cam-2",
            date: dayMinus14,
            reason: "Suivi lombosciatique L5-S1 gauche (Séance 2)",
            chronology:
              "Nette diminution de l'irradiation dès J+4 ; persistance d'une barre lombaire en fin de journée de travail.",
            eva: 5,
            causalChain: {
              primaryCause: "Persistance d'une hypo-mobilité résiduelle L4-L5 et compensation charnière dorso-lombaire T12-L1",
              intermediateMechanism: "Surcharge musculaire des paravertébraux lombaires en station assise",
              symptom: "Gêne lombaire en fin de journée sans irradiation distale (EVA 5/10)",
            },
            anatomicalZones: [
              { zoneId: "lombaire", status: "treated", note: "L4-L5 assoupli" },
              { zoneId: "thoracique", status: "both", note: "Charnière T12-L1 libérée" },
            ],
            bilanCausal:
              "Lasègue négatif bilatéralement. Sciatalgie disparue. Persistance d'une raideur segmentaire T12-L1 et L4-L5 en extension.",
            manipulations:
              "Mobilisation douce de la charnière dorso-lombaire T12-L1 et normalisation résiduelle L4-L5. Vérification du bassin (libre).",
            conseilsPostSeance:
              "Reprise progressive du Pilates sans hyperflexion lombaire ; réglage hauteur écran au bureau.",
            reevaluationPrevue: "Séance de consolidation prévue dans 14 jours.",
            durationMinutes: 40,
            fee: 55,
          },
          {
            id: "ses-cam-3",
            date: today,
            reason: "Consolidation lombalgie & bilan postural (Séance 3)",
            chronology:
              "Plus aucune irradiation ; confort quasi complet au quotidien, légère raideur matinale 5 min.",
            eva: 2,
            causalChain: {
              primaryCause: "Adaptation posturale résiduelle psoas gauche et mobilité thoracique moyenne",
              intermediateMechanism: "Légère tension antérieure en fin d'amplitude d'extension",
              symptom: "Raideur matinale fugace EVA 2/10",
            },
            anatomicalZones: [
              { zoneId: "lombaire", status: "treated", note: "Mobilité rétablie" },
              { zoneId: "bassin", status: "treated", note: "Équilibre pelvien normalisé" },
            ],
            bilanCausal:
              "Mobilité lombaire symétrique et indolore dans les trois plans. Équilibre sacro-iliaque stable.",
            manipulations:
              "Détente douce du psoas gauche et mobilisation thoracique moyenne pour stabiliser la posture assise.",
            conseilsPostSeance:
              "Reprise complète des activités. Entretien par mobilité douce matinale 5 min. Contrôle uniquement si besoin.",
            reevaluationPrevue: "Fin de suivi actif — reprise libre.",
            durationMinutes: 35,
            fee: 55,
          },
        ],
      },
      {
        id: "pat-leo",
        firstName: "Léo",
        lastName: "Mercier",
        birthDate: "2026-08-14",
        gender: "M",
        phone: "06 72 91 04 58",
        email: "marine.mercier@exemple.fr",
        address: "11 rue de la Commune, 44400 Rezé",
        profession: "Nourrisson (4 mois) — Parents : Marine & Julien Mercier",
        activity: "Éveil moteur adapté à l'âge",
        gpName: "Dr Claire-Lise Garnier (Pédiatre, Nantes)",
        mutuelle: "Harmonie Mutuelle — Forfait 3 × 40 €/an",
        primarySphere: "nourrisson",
        medicalHistory: [
          "Naissance à terme (39 SA + 4), travail 14h, extraction ventouse",
          "Courbe pondérale et suivi pédiatrique parfaitement normaux",
        ],
        surgicalHistory: [],
        currentTreatments: ["Vitamine D quotidienne"],
        redFlags: [],
        followUpStatus: "a_recontacter",
        nextControlDate: dayPlus2,
        consentGiven: true,
        createdAt: dayMinus21,
        sessions: [
          {
            id: "ses-leo-1",
            date: dayMinus21,
            reason: "Coliques du nourrisson, régurgitations et rotation préférentielle droite",
            chronology:
              "Pleurs intenses 18h–21h depuis l'âge de 5 semaines, régurgitations fréquentes après tétée, préfère tourner la tête à droite en décubitus dorsal.",
            eva: 7,
            causalChain: {
              primaryCause: "Tension charnière occipito-cervicale (C0-C1) suite à extraction par ventouse + tension diaphragmatique",
              intermediateMechanism: "Perturbation neuro-végétative vague (X) et défaut de relâchement du cardia / péristaltisme colique",
              symptom: "Coliques vespérales, régurgitations fonctionnelles et rotation cervicale asymétrique (inconfort estimé 7/10)",
            },
            anatomicalZones: [
              { zoneId: "cervical", status: "both", note: "C0-C1 gauche très doux" },
              { zoneId: "digestif", status: "both", note: "Diaphragme & cadre colique" },
            ],
            bilanCausal:
              "Bébé tonique, apyrétique, prise de poids excellente (+750g/mois), pas de signe d'allergie APLV évoquée par la pédiatre. Restriction douce en rotation gauche de C0-C1 et tension épigastrique.",
            manipulations:
              "Relâchement extrêmement doux de la base du crâne (C0-C1) sans aucune contrainte, détente manuelle imperceptible du diaphragme et du cadre colique.",
            conseilsPostSeance:
              "Portage vertical 20 min après tétée, stimulations visuelles douces vers la gauche lors des phases d'éveil, couchage toujours sur le dos.",
            reevaluationPrevue: "Contrôle prévu à J+14.",
            durationMinutes: 40,
            fee: 50,
          },
          {
            id: "ses-leo-2",
            date: dayMinus7,
            reason: "Contrôle nourrisson — Coliques & rotation cervicale (Séance 2)",
            chronology:
              "Très belle amélioration : pleurs du soir réduits de 80 %, régurgitations quasi disparues, tourne désormais la tête spontanément à gauche.",
            eva: 2,
            causalChain: {
              primaryCause: "Légère tension résiduelle de l'angle colique gauche",
              intermediateMechanism: "Gaz ponctuels en fin de journée",
              symptom: "Inconfort minime et transitoire (estimé 2/10)",
            },
            anatomicalZones: [
              { zoneId: "cervical", status: "treated", note: "Rotation bilatérale symétrique" },
              { zoneId: "digestif", status: "treated", note: "Abdomen souple" },
            ],
            bilanCausal:
              "Rotation cervicale pleinement symétrique. Abdomen souple et indolore. Sommeil apaisé (plages de 6h).",
            manipulations:
              "Vérification globale douce cervico-crânienne et relâchement léger de la coupole diaphragmatique gauche.",
            conseilsPostSeance:
              "Poursuivre le suivi pédiatrique normal. Message de nouvelles prévu à J+10.",
            reevaluationPrevue: "Appel/SMS de contrôle à J+10 pour clôturer le suivi.",
            durationMinutes: 35,
            fee: 50,
          },
        ],
      },
      {
        id: "pat-marc",
        firstName: "Marc",
        lastName: "Delacroix",
        birthDate: "1974-11-03",
        gender: "M",
        phone: "06 19 84 32 10",
        email: "marc.delacroix@exemple.fr",
        address: "42 rue des Hauts Pavés, 44000 Nantes",
        profession: "Directeur technique IT",
        activity: "Vélo de route 2x/semaine",
        gpName: "Dr Sophie Vallet (Nantes)",
        mutuelle: "SwissLife — Forfait 200 €/an",
        primarySphere: "orl",
        medicalHistory: ["Bilan ORL complet rassurant (IRM cérébrale normale en 2025)"],
        surgicalHistory: ["Méniscectomie genou droit (2016)"],
        currentTreatments: ["Aucun"],
        redFlags: [],
        followUpStatus: "en_cours",
        nextControlDate: today,
        consentGiven: true,
        createdAt: dayMinus14,
        sessions: [
          {
            id: "ses-marc-1",
            date: dayMinus14,
            reason: "Cervicalgie droite C5-C6 + sensations vertigineuses aux rotations rapides",
            chronology:
              "Apparition progressive après 3 semaines de télétravail intensif sur ordinateur portable. Bilan ORL sans anomalie vestibulaire.",
            eva: 6,
            causalChain: {
              primaryCause: "Restriction mécanique C1-C2 droite et C5-C6 en inclinaison-rotation",
              intermediateMechanism: "Perturbation proprioceptive cervicale haute + irritation radiculaire mineure C6",
              symptom: "Cervicalgie droite avec raideur trapèze et instabilité fugace au lever (EVA 6/10)",
            },
            anatomicalZones: [
              { zoneId: "cervical", status: "both", note: "C1-C2 & C5-C6 droite" },
              { zoneId: "crane_orl", status: "restriction", note: "Vertiges cervicogéniques" },
              { zoneId: "epaules", status: "treated", note: "Trapèze supérieur droit" },
            ],
            bilanCausal:
              "Examen neurologique normal (réflexes bicipitaux/styloradiaux symétriques, force conservée, pas de nystagmus spontané). Hypo-mobilité marquée C1-C2 et C5-C6 à droite.",
            manipulations:
              "Mobilisations douces de la charnière cervico-crânienne C1-C2, normalisation segmentaire C5-C6 et ouverture cervico-thoracique C7-T1.",
            conseilsPostSeance:
              "Surélever l'écran d'ordinateur à hauteur des yeux, éviter les flexions cervicales prolongées sur smartphone, application de chaleur douce le soir.",
            reevaluationPrevue: "Séance de contrôle à J+14.",
            durationMinutes: 45,
            fee: 60,
          },
        ],
      },
      {
        id: "pat-sophie",
        firstName: "Sophie",
        lastName: "Bernard",
        birthDate: "1997-06-25",
        gender: "F",
        phone: "06 83 41 20 95",
        email: "sophie.bernard@exemple.fr",
        address: "7 avenue des Thébaudières, 44800 Saint-Herblain",
        profession: "Professeure des écoles",
        activity: "Natation prénatale, yoga doux",
        gpName: "Dr Thomas Perrot / Sage-femme Mme Aubert",
        mutuelle: "MGEN — Remboursement forfait annuel",
        primarySphere: "gyneco",
        medicalHistory: ["Grossesse unique physiologique en cours (26 SA)"],
        surgicalHistory: [],
        currentTreatments: ["Acide folique / Fer prescrit par la sage-femme"],
        redFlags: [],
        followUpStatus: "en_cours",
        nextControlDate: tomorrow,
        consentGiven: true,
        createdAt: dayMinus21,
        sessions: [
          {
            id: "ses-sop-1",
            date: dayMinus21,
            reason: "Sciatalgie de grossesse droite (23 SA) et reflux gastriques du soir",
            chronology:
              "Douleur fessière droite déclenchée à la marche > 15 min et brûlures œsophagiennes le soir au coucher.",
            eva: 7,
            causalChain: {
              primaryCause: "Antéversion pelvienne gravidique avec verrouillage sacro-iliaque droit + compression diaphragmatique",
              intermediateMechanism: "Tension ligamentaire sacro-tubérale droite et élévation mécanique de la coupole gastrique",
              symptom: "Sciatalgie fessière droite à la marche + RGO vespéral (EVA 7/10)",
            },
            anatomicalZones: [
              { zoneId: "bassin", status: "both", note: "Sacro-iliaque droite (décubitus latéral)" },
              { zoneId: "digestif", status: "both", note: "Détente douce diaphragme/cardia" },
            ],
            bilanCausal:
              "Grossesse évolutive sans contraction ni signe d'alerte obstétrical. Restriction mécanique sacro-iliaque droite et tension de la charnière T6-T8.",
            manipulations:
              "Installation latérale avec coussin de grossesse : équilibrage doux du bassin et du sacrum, mobilisation thoracique moyenne douce et détente diaphragmatique externe.",
            conseilsPostSeance:
              "Dormir avec un coussin entre les genoux, fractionner le repas du soir, surélever légèrement le buste au coucher.",
            reevaluationPrevue: "Suivi prévu dans 3 semaines (26 SA).",
            durationMinutes: 45,
            fee: 60,
          },
        ],
      },
      {
        id: "pat-antoine",
        firstName: "Antoine",
        lastName: "Girard",
        birthDate: "1985-02-11",
        gender: "M",
        phone: "06 55 29 61 08",
        email: "antoine.girard@exemple.fr",
        address: "19 rue de la Ferrière, 44700 Orvault",
        profession: "Ingénieur aéronautique",
        activity: "Course à pied (45 km/semaine, prépa marathon)",
        gpName: "Dr Hélène Brossard (Orvault)",
        mutuelle: "AXA Santé — 4 × 45 €/an",
        primarySphere: "vertebrale",
        medicalHistory: ["Entorse externe cheville gauche en 2022 mal rééduquée"],
        surgicalHistory: [],
        currentTreatments: ["Aucun"],
        redFlags: [],
        followUpStatus: "termine",
        consentGiven: true,
        createdAt: dayMinus35,
        sessions: [
          {
            id: "ses-ant-1",
            date: dayMinus35,
            reason: "Tendinopathie achilléenne gauche récidivante à l'effort",
            chronology:
              "Douleur au tendon d'Achille gauche après 8 km de course depuis 2 mois, raideur matinale aux premiers pas.",
            eva: 6,
            causalChain: {
              primaryCause: "Restriction tibio-tarsienne et tête de fibula gauche (séquelle d'entorse 2022) + bascule iliaque compensatoire",
              intermediateMechanism: "Défaut de flexion dorsale de cheville sursollicitant en traction le tendon calcanéen",
              symptom: "Douleur mécanique du tendon d'Achille gauche à la course (EVA 6/10)",
            },
            anatomicalZones: [
              { zoneId: "membres_inf", status: "both", note: "Talus / fibula gauche" },
              { zoneId: "bassin", status: "both", note: "Iliaque antérieur gauche" },
            ],
            bilanCausal:
              "Pas de nodule inflammatoire majeur ni signe de rupture (Thompson négatif). Perte nette de glissement postérieur du talus gauche et blocage de la tête fibulaire.",
            manipulations:
              "Normalisation articulaire talo-crurale et péronéo-tibiale supérieure gauche, rééquilibrage iliaque.",
            conseilsPostSeance:
              "Alléger le volume de course 10 jours (remplacer par vélo), protocole d'étirements excentriques progressifs validé.",
            reevaluationPrevue: "Contrôle J+14 après test footing 6 km.",
            durationMinutes: 45,
            fee: 60,
          },
          {
            id: "ses-ant-2",
            date: dayMinus21,
            reason: "Suivi tendinopathie achilléenne gauche (Séance 2)",
            chronology:
              "Footing de 10 km réalisé sans douleur pendant l'effort, très légère tension le lendemain matin.",
            eva: 2,
            causalChain: {
              primaryCause: "Mobilité sub-talaire en cours de stabilisation",
              intermediateMechanism: "Reprise de charge progressive",
              symptom: "Tension matinale légère (EVA 2/10)",
            },
            anatomicalZones: [
              { zoneId: "membres_inf", status: "treated", note: "Flexion dorsale symétrique" },
            ],
            bilanCausal:
              "Flexion dorsale récupérée à 100 % comparativement au côté droit. Bassin équilibré.",
            manipulations:
              "Consolidation douce de la mobilité du médiopied gauche et relâchement soléaire.",
            conseilsPostSeance:
              "Reprise progressive du plan marathon (+10 % volume/semaine max).",
            reevaluationPrevue: "Suivi clôturé — bilan préventif possible avant course.",
            durationMinutes: 35,
            fee: 55,
          },
        ],
      },
      {
        id: "pat-jeanne",
        firstName: "Jeanne",
        lastName: "Moreau-Vidal",
        birthDate: "1958-09-30",
        gender: "F",
        phone: "06 11 45 87 22",
        email: "jeanne.mv@exemple.fr",
        address: "3 place Royale, 44000 Nantes",
        profession: "Retraitée (ancienne bibliothécaire)",
        activity: "Marche nordique, jardinage",
        gpName: "Dr Jean-Luc Renaud (Nantes Centre)",
        mutuelle: "MAIF / MGEN Senior — 3 × 50 €/an",
        primarySphere: "orl",
        medicalHistory: [
          "Hypertension artérielle équilibrée",
          "Ostéopénie rachidienne (ostéodensitométrie 2025)",
        ],
        surgicalHistory: ["Prothèse totale de hanche droite (2021)"],
        currentTreatments: ["Amlodipine 5 mg", "Eliquis (anticoagulant oral)"],
        redFlags: [
          "Anticoagulant oral (Eliquis) — exclure toute manœuvre à haute vélocité",
          "Ostéopénie connue — mobilisations exclusivement douces",
          "Céphalées temporales nouvelles rapportées au téléphone : avis médecin traitant à confirmer (exclure artérite temporale / poussée tensionnelle)",
        ],
        followUpStatus: "oriente_medecin",
        nextControlDate: dayPlus14,
        consentGiven: true,
        createdAt: dayMinus14,
        sessions: [
          {
            id: "ses-jea-1",
            date: dayMinus14,
            reason: "Sinusites maxillaires chroniques & raideur cervicale haute",
            chronology:
              "Encombrement sinusien récurrent depuis l'hiver dernier ; apparition récente d'une céphalée temporale inhabituelle depuis 4 jours.",
            eva: 5,
            causalChain: {
              primaryCause: "Restriction cervicale haute C1-C2 associée à des signes d'appel hors champ étiopathique (céphalée temporale nouvelle à 68 ans)",
              intermediateMechanism: "Indication prioritaire d'exclusion médicale avant poursuite de la prise en charge manuelle",
              symptom: "Pesanteur sinusienne + céphalée temporale nouvelle (EVA 5/10)",
            },
            anatomicalZones: [
              { zoneId: "crane_orl", status: "restriction", note: "Sinus maxillaires + zone temporale (drapeau rouge)" },
              { zoneId: "cervical", status: "restriction", note: "Pas de manipulation réalisée ce jour par prudence" },
            ],
            bilanCausal:
              "Devant l'apparition récente de céphalées temporales inhabituelles chez une patiente de 68 ans sous anticoagulant, principe de précaution absolu : suspension des manipulations cervicales et orientation immédiate vers le Dr Jean-Luc Renaud pour contrôle tensionnel et bilan biologique (CRP/VS).",
            manipulations:
              "Aucune manipulation cervicale réalisée ce jour (drapeau rouge à exclure au préalable). Relâchement très léger des épaules uniquement.",
            conseilsPostSeance:
              "Consulter rapidement le Dr Renaud avec le courrier d'orientation remis ce jour. En cas de trouble visuel ou majoration brutale : 15.",
            reevaluationPrevue: "Reprise envisageable uniquement après feu vert médical.",
            durationMinutes: 30,
            fee: 0,
          },
        ],
      },
    ],
    appointments: [
      {
        id: "apt-1",
        patientId: "pat-camille",
        patientName: "Camille Laurent",
        date: today,
        startTime: "09:15",
        durationMinutes: 40,
        consultationType: "Suivi",
        sphere: "vertebrale",
        reason: "Consolidation lombalgie L5-S1 (Séance 3)",
        status: "completed",
        fee: 55,
      },
      {
        id: "apt-2",
        patientId: "pat-marc",
        patientName: "Marc Delacroix",
        date: today,
        startTime: "10:30",
        durationMinutes: 45,
        consultationType: "Suivi",
        sphere: "orl",
        reason: "Contrôle cervicalgie C1-C2 & vertiges mécaniques",
        status: "confirmed",
        fee: 55,
      },
      {
        id: "apt-3",
        patientId: "pat-sophie",
        patientName: "Sophie Bernard",
        date: today,
        startTime: "14:00",
        durationMinutes: 45,
        consultationType: "Adulte",
        sphere: "gyneco",
        reason: "Suivi grossesse 26 SA — bassin & reflux",
        status: "confirmed",
        fee: 60,
      },
      {
        id: "apt-4",
        patientId: "pat-antoine",
        patientName: "Antoine Girard",
        date: today,
        startTime: "16:00",
        durationMinutes: 40,
        consultationType: "Suivi",
        sphere: "vertebrale",
        reason: "Bilan biomécanique préventif pré-semi-marathon",
        status: "confirmed",
        fee: 55,
      },
      {
        id: "apt-5",
        patientId: "pat-leo",
        patientName: "Léo Mercier",
        date: tomorrow,
        startTime: "09:30",
        durationMinutes: 40,
        consultationType: "Nourrisson / Enfant",
        sphere: "nourrisson",
        reason: "Contrôle nourrisson — digestion & mobilité cervicale",
        status: "confirmed",
        fee: 50,
      },
      {
        id: "apt-6",
        patientId: "pat-jeanne",
        patientName: "Jeanne Moreau-Vidal",
        date: dayPlus2,
        startTime: "11:00",
        durationMinutes: 45,
        consultationType: "Adulte",
        sphere: "orl",
        reason: "Point post-avis médecin traitant (à confirmer)",
        status: "confirmed",
        fee: 60,
      },
      {
        id: "apt-7",
        patientId: "pat-antoine",
        patientName: "Antoine Girard",
        date: dayMinus1,
        startTime: "17:30",
        durationMinutes: 45,
        consultationType: "Adulte",
        sphere: "vertebrale",
        reason: "Bilan cheville gauche & bassin",
        status: "completed",
        fee: 60,
      },
    ],
    invoices: [
      {
        id: "inv-1",
        number: "NH-2026-0148",
        date: today,
        patientId: "pat-camille",
        patientName: "Camille Laurent",
        patientAddress: "28 boulevard Gabriel Guist'hau, 44000 Nantes",
        serviceLabel: "Consultation d'étiopathie — Séance de suivi",
        amount: 55,
        paymentMethod: "cb",
        paid: true,
        sessionId: "ses-cam-3",
      },
      {
        id: "inv-2",
        number: "NH-2026-0147",
        date: dayMinus7,
        patientId: "pat-leo",
        patientName: "Léo Mercier (Rep. légal : Marine Mercier)",
        patientAddress: "11 rue de la Commune, 44400 Rezé",
        serviceLabel: "Consultation d'étiopathie — Nourrisson / Enfant",
        amount: 50,
        paymentMethod: "cb",
        paid: true,
        sessionId: "ses-leo-2",
      },
      {
        id: "inv-3",
        number: "NH-2026-0146",
        date: dayMinus14,
        patientId: "pat-marc",
        patientName: "Marc Delacroix",
        patientAddress: "42 rue des Hauts Pavés, 44000 Nantes",
        serviceLabel: "Consultation d'étiopathie — Adulte",
        amount: 60,
        paymentMethod: "cheque",
        paid: true,
        sessionId: "ses-marc-1",
      },
      {
        id: "inv-4",
        number: "NH-2026-0145",
        date: dayMinus14,
        patientId: "pat-camille",
        patientName: "Camille Laurent",
        patientAddress: "28 boulevard Gabriel Guist'hau, 44000 Nantes",
        serviceLabel: "Consultation d'étiopathie — Séance de suivi",
        amount: 55,
        paymentMethod: "cb",
        paid: true,
        sessionId: "ses-cam-2",
      },
      {
        id: "inv-5",
        number: "NH-2026-0144",
        date: dayMinus21,
        patientId: "pat-sophie",
        patientName: "Sophie Bernard",
        patientAddress: "7 avenue des Thébaudières, 44800 Saint-Herblain",
        serviceLabel: "Consultation d'étiopathie — Suivi Grossesse",
        amount: 60,
        paymentMethod: "especes",
        paid: true,
        sessionId: "ses-sop-1",
      },
      {
        id: "inv-6",
        number: "NH-2026-0143",
        date: dayMinus21,
        patientId: "pat-antoine",
        patientName: "Antoine Girard",
        patientAddress: "19 rue de la Ferrière, 44700 Orvault",
        serviceLabel: "Consultation d'étiopathie — Séance de suivi",
        amount: 55,
        paymentMethod: "cb",
        paid: true,
        sessionId: "ses-ant-2",
      },
    ],
    tasks: [
      {
        id: "tsk-1",
        title: "Recontacter Marine Mercier (contrôle J+10 pour Léo — coliques & sommeil)",
        patientId: "pat-leo",
        patientName: "Léo Mercier",
        dueDate: today,
        priority: "haute",
        completed: false,
        category: "relance",
      },
      {
        id: "tsk-2",
        title: "Vérifier retour bilan médical Dr Renaud avant prochaine séance",
        patientId: "pat-jeanne",
        patientName: "Jeanne Moreau-Vidal",
        dueDate: today,
        priority: "haute",
        completed: false,
        category: "clinique",
      },
      {
        id: "tsk-3",
        title: "Exporter le journal des encaissements du mois (CSV comptable)",
        dueDate: tomorrow,
        priority: "normale",
        completed: false,
        category: "admin",
      },
      {
        id: "tsk-4",
        title: "Envoyer fiche conseils post-séance à Camille Laurent",
        patientId: "pat-camille",
        patientName: "Camille Laurent",
        dueDate: today,
        priority: "normale",
        completed: true,
        category: "relance",
      },
    ],
    bookingRequests: [
      {
        id: "req-demo-1",
        createdAt: new Date(Date.now() - 1000 * 60 * 95).toISOString(),
        fullName: "Thomas Chevalier",
        email: "t.chevalier@exemple.fr",
        phone: "06 64 23 18 90",
        profile: "Adulte",
        sphere: "digestive",
        reason: "Reflux gastro-œsophagien (RGO), brûlures ou digestion lourde",
        preferredSlot: "Fin de journée (17h – 19h)",
        message: "Bonjour, je souhaiterais convenir d'une première consultation en fin de journée cette semaine.",
        status: "nouveau",
      },
    ],
    templates: [
      {
        id: "tpl-post-adulte",
        title: "Conseils post-séance — Adulte (Rachis & Articulations)",
        category: "post_seance",
        channel: "Email",
        subject: "Conseils suite à votre séance d'étiopathie — Cabinet Claire Moreau",
        body: `Bonjour {{prenom}},

Suite à notre consultation du {{date}}, voici quelques repères simples pour optimiser l'intégration de la séance au cours des prochaines 48 à 72 heures :

• Hydratation : buvez régulièrement (environ 1,5 L d'eau/jour) pour accompagner la récupération tissulaire.
• Mouvement doux : privilégiez la marche calme et évitez les efforts brusques, le sport intense ou le port de charges lourdes pendant 48h.
• Réactions transitoires : une légère fatigue ou une sensation de courbature passagère peut survenir dans les 24–48h, c'est une réaction d'adaptation normale.
• Note personnalisée : {{conseils}}

Votre note d'honoraires pour votre mutuelle vous a été remise au cabinet. En cas de question ou d'apparition d'un signe inhabituel, n'hésitez pas à contacter le cabinet au 02 40 89 34 12.

Bien cordialement,
Claire Moreau — Étiopathe D.E. (Nantes)`,
      },
      {
        id: "tpl-post-bebe",
        title: "Conseils post-séance — Nourrisson & Parents",
        category: "post_seance",
        channel: "Email",
        subject: "Suite à la consultation de {{prenom}} — Cabinet d'étiopathie",
        body: `Bonjour,

Merci pour votre venue avec {{prenom}} le {{date}}.

Dans les 48 heures qui suivent la séance, il est fréquent d'observer un bébé soit plus fatigué que d'habitude (sommeil plus profond), soit légèrement plus agité le premier soir : ces réactions sont bénignes et transitoires.

Repères à la maison :
• Maintenez un environnement calme et des temps de portage vertical après les repas.
• Suivi spécifique convenu ensemble : {{conseils}}
• Cette séance complète mais ne remplace jamais le suivi pédiatrique habituel ; en cas de fièvre ou de doute, contactez votre pédiatre.

N'hésitez pas à me donner des nouvelles d'ici quelques jours.

Bien chaleureusement,
Claire Moreau — Étiopathe D.E. (Nantes)`,
      },
      {
        id: "tpl-rappel-24h",
        title: "Rappel de rendez-vous (J-1)",
        category: "rappel",
        channel: "SMS",
        body: "Bonjour {{prenom}}, rappel de votre RDV d'étiopathie demain {{date}} avec Claire Moreau au 14 rue Crébillon, Nantes (RDC, accès PMR). Tenue souple conseillée. En cas d'empêchement, merci de prévenir au 02 40 89 34 12.",
      },
      {
        id: "tpl-relance-j15",
        title: "Prise de nouvelles & contrôle (J+15)",
        category: "suivi",
        channel: "SMS",
        body: "Bonjour {{prenom}}, comment évolue votre confort depuis notre séance du {{date}} ? N'hésitez pas à me faire un court retour ou à planifier une séance de contrôle si une gêne persiste. Claire Moreau, Étiopathe Nantes.",
      },
    ],
  };
}
