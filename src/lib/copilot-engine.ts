import { PRACTITIONER } from "@/config/practitioner";
import type { Patient } from "@/types/practice";

export interface StructuredSessionDraft {
  evaSuggested: number | null;
  primaryCause: string;
  intermediateMechanism: string;
  symptom: string;
  bilanCausal: string;
  manipulations: string;
  conseilsPostSeance: string;
  reevaluationPrevue: string;
  redFlagWarning: string | null;
}

const RED_FLAG_PATTERNS = [
  { regex: /fi[eè]vre|hyperthermie|frissons/i, label: "Contexte fébrile évoqué" },
  { regex: /perte de force|paralysie|d[eé]ficit moteur|steppage/i, label: "Déficit moteur suspecté" },
  { regex: /sphinct[eé]r|incontinence|queue de cheval|anesth[eé]sie en selle/i, label: "Signe d'alerte sphinctérien / queue de cheval" },
  { regex: /traumatisme violent|chute violente|accident|fracture/i, label: "Traumatisme récent à imager" },
  { regex: /c[eé]phal[eé]e brutale|coup de tonnerre|trouble visuel|temporale/i, label: "Céphalée inhabituelle ou trouble visuel" },
  { regex: /anticoagulant|eliquis|xarelto|previscan|coumadine/i, label: "Traitement anticoagulant (prudence manipulatoire)" },
  { regex: /douleur thoracique|essoufflement aigu|malaise/i, label: "Symptôme cardio-respiratoire aigu" },
];

/**
 * Moteur Copilote IA (v5.0) — Structuration de notes brutes de consultation.
 * Garde-fou strict : produit uniquement un brouillon rédactionnel à relire et valider par le praticien.
 */
export function generateSessionDraftFromRawNotes(
  rawNotes: string,
  patient?: Patient | null
): StructuredSessionDraft {
  const text = rawNotes.trim();
  const lower = text.toLowerCase();

  // Extract EVA if mentioned (e.g., "EVA 6", "6/10", "douleur à 7")
  let evaSuggested: number | null = null;
  const evaMatch = text.match(/(?:eva\s*[:=]?\s*|douleur\s*(?:à|a)\s*|note\s*)(\d{1,2})(?:\s*\/\s*10)?|\b(\d{1,2})\s*\/\s*10\b/i);
  if (evaMatch) {
    const val = parseInt(evaMatch[1] || evaMatch[2], 10);
    if (!Number.isNaN(val) && val >= 0 && val <= 10) {
      evaSuggested = val;
    }
  }

  // Detect red flags in raw notes (respecting French negations like "pas de fièvre ni perte de force")
  const detectedFlags: string[] = [];
  for (const item of RED_FLAG_PATTERNS) {
    const match = item.regex.exec(text);
    if (match) {
      const prefix = text.slice(Math.max(0, match.index - 32), match.index);
      const isNegated = /\b(?:pas\s+de|aucun[e]?\s+|sans\s+|ni\s+|absence\s+de)\b[^.;,\n]*$/i.test(
        prefix
      );
      if (!isNegated) {
        detectedFlags.push(item.label);
      }
    }
  }
  if (patient && patient.redFlags.length > 0) {
    detectedFlags.push(...patient.redFlags);
  }

  // Heuristic anatomical & causal extraction
  const isLumbar = /lomb|l4|l5|s1|sciat|bassin|sacro|fess/i.test(lower);
  const isCervical = /cerv|cou|nuque|c1|c2|c5|c6|arnold|vertig|sinus/i.test(lower);
  const isDigestive = /digest|reflux|rgo|ballonn|ventre|coliqu|transit|diaphrag/i.test(lower);
  const isBaby = /b[eé]b[eé]|nourrisson|coliqu|r[eé]gurgit|t[eé]t[eé]e|ventouse/i.test(lower);
  const isPregnancy = /enceinte|grossesse|\bsa\b|post-partum/i.test(lower);
  const isLimb = /chevill|genou|achill|[eé]paule|coude|tendin|entorse|talus|fibula/i.test(lower);

  let primaryCause = "Restriction mécanique segmentaire identifiée à l'examen palpatoire (à préciser par le praticien).";
  let intermediateMechanism = "Perturbation biomécanique locale avec répercussion tissulaire ou neuro-végétative associée.";
  let symptom = text.split(/[.\n]/)[0]?.slice(0, 140) || "Motif rapporté en début de séance.";

  if (isBaby) {
    primaryCause = "Tension douce de la charnière occipito-cervicale (C0-C1) et/ou tension diaphragmatique fonctionnelle.";
    intermediateMechanism = "Perturbation fonctionnelle neuro-végétative retentissant sur la motilité digestive et le confort cervical.";
    symptom = "Inconfort digestif / régurgitations / pleurs vespéraux rapportés par les parents.";
  } else if (isPregnancy) {
    primaryCause = "Contraintes mécaniques gravidiques sur le bassin (sacro-iliaque) et la charnière dorso-lombaire.";
    intermediateMechanism = "Adaptation posturale liée à la grossesse avec mise en tension ligamentaire pelvienne et diaphragmatique.";
  } else if (isLumbar) {
    primaryCause = "Hypo-mobilité vertébrale lombaire basse (L4-L5 / L5-S1) et/ou restriction sacro-iliaque.";
    intermediateMechanism = "Irritation mécanique radiculaire / surcharge myofasciale paravertébrale réflexe.";
  } else if (isCervical) {
    primaryCause = "Restriction segmentaire cervicale (C1-C2 / C5-C6) et raideur de la charnière cervico-thoracique.";
    intermediateMechanism = "Perturbation proprioceptive ou neuro-vasculaire locale entretenant la raideur et les signes associés.";
  } else if (isDigestive) {
    primaryCause = "Tension diaphragmatique / attaches viscérales associée à une hypo-mobilité dorsale moyenne.";
    intermediateMechanism = "Altération mécanique de la motilité digestive fonctionnelle et de la régulation neuro-végétative.";
  } else if (isLimb) {
    primaryCause = "Défaut de centrage articulaire périphérique avec compensation en amont sur la chaîne mécanique.";
    intermediateMechanism = "Sursollicitation tendineuse ou ligamentaire secondaire à la perte d'amplitude articulaire.";
  }

  const sentences = text
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const adviceLines = sentences.filter((s) =>
    /conseil|hydrat|marche|repos|chaleur|sport|portage|[eé]cran|coussin|reprise/i.test(s)
  );
  const manipLines = sentences.filter(
    (s) =>
      !adviceLines.includes(s) &&
      /normalis|mobilis|d[eé]tente|geste|manipul|lib[eé]r|rel[aâ]ch|technique/i.test(s)
  );
  const followLines = sentences.filter((s) =>
    /revoir|contr[oô]le|j\+|semaine|mois|prochaine|cl[oô]tur|m[eé]decin/i.test(s)
  );

  const patientLabel = patient ? `${patient.firstName} ${patient.lastName}` : "le/la patient(e)";

  const bilanCausal = [
    `Synthèse issue des notes pour ${patientLabel} : ${text}`,
    `Hypothèse causale retenue (brouillon à valider) : ${primaryCause}`,
    detectedFlags.length > 0
      ? `Points de vigilance relevés : ${detectedFlags.join(" ; ")}.`
      : "Aucun drapeau rouge évident mentionné dans les notes brutes (à confirmer cliniquement).",
  ].join("\n\n");

  const manipulations =
    manipLines.length > 0
      ? manipLines.join(" ")
      : isBaby
      ? "Techniques manuelles ultra-douces adaptées au nourrisson (base du crâne et détente abdominale), parfaitement tolérées."
      : isPregnancy
      ? "Techniques douces en décubitus latéral avec coussin de grossesse : rééquilibrage pelvien et détente diaphragmatique."
      : "Normalisation articulaire douce et ciblée sur l'étage mécanique identifié, associée à un relâchement tissulaire local.";

  const conseilsPostSeance =
    adviceLines.length > 0
      ? adviceLines.join(" ")
      : isBaby
      ? "Portage vertical après les tétées/biberons, environnement calme pendant 48h, poursuite du suivi pédiatrique normal."
      : "Hydratation régulière (1,5 L/j), marche calme, éviter les efforts intenses et ports de charges durant 48h. Observer l'évolution sur 3 à 5 jours.";

  const reevaluationPrevue =
    followLines.length > 0
      ? followLines.join(" ")
      : detectedFlags.length > 0
      ? "Avis médecin traitant recommandé avant toute nouvelle manipulation."
      : "Réévaluation de l'évolution (EVA et mobilité) dans 10 à 15 jours.";

  return {
    evaSuggested,
    primaryCause,
    intermediateMechanism,
    symptom,
    bilanCausal,
    manipulations,
    conseilsPostSeance,
    reevaluationPrevue,
    redFlagWarning:
      detectedFlags.length > 0
        ? `Vigilance clinique détectée : ${detectedFlags.join(" · ")}. Vérifiez l'opportunité d'une orientation médicale.`
        : null,
  };
}

/**
 * Rédaction assistée d'un courrier confraternel d'orientation vers le médecin traitant.
 * Brouillon strictement soumis à la relecture et signature du praticien.
 */
export function generateDoctorReferralLetter(
  patient: Patient,
  additionalContext: string
): string {
  const todayFormatted = new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  const latestSession = patient.sessions[patient.sessions.length - 1];
  const birthFormatted = new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(patient.birthDate));

  const flagsText =
    patient.redFlags.length > 0
      ? patient.redFlags.map((f) => `  - ${f}`).join("\n")
      : "  - Signes cliniques nécessitant un avis médical ou des examens complémentaires hors du champ d'action de l'étiopathie.";

  const extra = additionalContext.trim()
    ? `\nObservations complémentaires relevées ce jour :\n${additionalContext.trim()}\n`
    : "";

  return `${PRACTITIONER.fullName} — ${PRACTITIONER.title}
${PRACTITIONER.fullAddress}
Tél. : ${PRACTITIONER.phoneDisplay} · ${PRACTITIONER.email}
Membre du Registre National des Étiopathes (${PRACTITIONER.rneNumber})

${PRACTITIONER.city}, le ${todayFormatted}

À l'attention de ${patient.gpName || "Madame, Monsieur le Docteur (Médecin traitant)"}

Objet : Orientation médicale — ${patient.firstName} ${patient.lastName} (né(e) le ${birthFormatted})

Cher Docteur,

J'ai reçu ce jour à mon cabinet votre patient(e), ${patient.firstName} ${patient.lastName}, qui consultait initialement pour : ${
    latestSession?.reason || "un motif fonctionnel"
  }.

Lors de l'anamnèse et de l'examen clinique préliminaire, les éléments suivants ont retenu mon attention et m'amènent, par principe de précaution et dans le respect strict des limites du champ d'application de l'étiopathie, à vous adresser votre patient(e) pour avis médical et éventuel bilan complémentaire :

${flagsText}
${extra}
Compte tenu de ces éléments (et de ses antécédents/traitements : ${
    patient.currentTreatments.length > 0
      ? patient.currentTreatments.join(", ")
      : "aucun traitement déclaré"
  }), j'ai volontairement suspendu toute manœuvre manipulatoire dans l'attente de votre évaluation.

Je reste naturellement à votre entière disposition pour tout échange confraternel au sujet de ce dossier.

Je vous prie d'agréer, Cher Docteur, l'expression de mes salutations respectueuses.

${PRACTITIONER.fullName}
${PRACTITIONER.title}

---
[BROUILLON GÉNÉRÉ PAR L'ASSISTANT RÉDACTIONNEL — À RELIRE, COMPLÉTER ET VALIDER PAR LE PRATICIEN AVANT REMISE AU PATIENT. NE CONSTITUE PAS UN DIAGNOSTIC MÉDICAL.]`;
}
