"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Check,
  Copy,
  FileCheck2,
  Mic,
  MicOff,
  Printer,
  ShieldAlert,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import type { Patient } from "@/types/practice";
import {
  generateDoctorReferralLetter,
  generateSessionDraftFromRawNotes,
  type StructuredSessionDraft,
} from "@/lib/copilot-engine";

interface CopilotPanelProps {
  patients: Patient[];
  initialPatientId?: string;
  initialMode?: "session" | "referral";
  darkMode: boolean;
  onApplyDraftToLatestSession: (
    patientId: string,
    draft: StructuredSessionDraft
  ) => void;
}

const SAMPLE_DICTATIONS = [
  {
    label: "Exemple 1 : Lombalgie aiguë",
    text: "Patient reçu pour lombalgie droite aiguë depuis 48h après jardinage. EVA 7/10, pas de fièvre ni perte de force, Lasègue négatif. Hypomobilité nette L4-L5 droite et sacro-iliaque droite. Normalisation douce sacro-iliaque et détente psoas bien tolérées. Conseils : hydratation, marche douce 15 min, éviter le port de charges 48h. Contrôle prévu à J+10.",
  },
  {
    label: "Exemple 2 : Nourrisson RGO",
    text: "Nourrisson de 2 mois amené pour régurgitations après tétées et pleurs le soir. Inconfort estimé 6/10 par les parents. Prise de poids normale, suivi pédiatre OK. Tension douce C0-C1 et diaphragme. Relâchement très doux de la base du crâne et du cadre colique. Conseils : portage vertical 20 min après tétée. Revoir à J+14.",
  },
];

export function CopilotPanel({
  patients,
  initialPatientId,
  initialMode = "session",
  darkMode,
  onApplyDraftToLatestSession,
}: CopilotPanelProps) {
  const [mode, setMode] = useState<"session" | "referral">(initialMode);
  const [selectedPatientId, setSelectedPatientId] = useState<string>(
    initialPatientId || patients[0]?.id || ""
  );
  const [rawNotes, setRawNotes] = useState("");
  const [draft, setDraft] = useState<StructuredSessionDraft | null>(null);
  const [referralExtra, setReferralExtra] = useState("");
  const [letterText, setLetterText] = useState("");
  const [copied, setCopied] = useState(false);
  const [applied, setApplied] = useState(false);
  const [listening, setListening] = useState(false);
  const [speechMsg, setSpeechMsg] = useState<string | null>(null);

  const selectedPatient =
    patients.find((p) => p.id === selectedPatientId) ?? patients[0];

  const handleGenerateSession = () => {
    if (!rawNotes.trim()) return;
    const generated = generateSessionDraftFromRawNotes(rawNotes, selectedPatient);
    setDraft(generated);
    setApplied(false);
  };

  const handleGenerateLetter = () => {
    if (!selectedPatient) return;
    setLetterText(generateDoctorReferralLetter(selectedPatient, referralExtra));
    setCopied(false);
  };

  const handleToggleDictation = () => {
    setSpeechMsg(null);
    if (typeof window === "undefined") return;
    const w = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        continuous: boolean;
        interimResults: boolean;
        onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
        onerror: (() => void) | null;
        onend: (() => void) | null;
        start: () => void;
        stop: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        continuous: boolean;
        interimResults: boolean;
        onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
        onerror: (() => void) | null;
        onend: (() => void) | null;
        start: () => void;
        stop: () => void;
      };
    };

    const SpeechCtor = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SpeechCtor) {
      setSpeechMsg(
        "La dictée vocale directe dépend du navigateur (Chrome/Edge). Utilisez la saisie libre ou un exemple de dictée ci-dessous."
      );
      return;
    }

    if (listening) {
      setListening(false);
      return;
    }

    try {
      const rec = new SpeechCtor();
      rec.lang = "fr-FR";
      rec.continuous = false;
      rec.interimResults = false;
      rec.onresult = (event) => {
        const transcript = event.results[0]?.[0]?.transcript ?? "";
        if (transcript) {
          setRawNotes((prev) => (prev ? `${prev} ${transcript}` : transcript));
        }
      };
      rec.onerror = () => {
        setListening(false);
        setSpeechMsg("Microphone indisponible dans cet environnement.");
      };
      rec.onend = () => setListening(false);
      setListening(true);
      rec.start();
    } catch {
      setListening(false);
      setSpeechMsg("Impossible d'activer la dictée vocale ici.");
    }
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const cardBg = darkMode
    ? "border-neutral-800 bg-neutral-900 text-neutral-100"
    : "border-stone-border bg-stone-surface text-ink";
  const inputBg = darkMode
    ? "border-neutral-700 bg-neutral-950 text-neutral-100 placeholder:text-neutral-500"
    : "border-stone-border bg-stone-canvas text-ink placeholder:text-ink-muted/60";

  return (
    <div className="space-y-6">
      {/* Strict Clinical Guardrail Banner */}
      <div
        role="note"
        className={`flex items-start gap-3 rounded-2xl border p-4 text-xs leading-relaxed ${
          darkMode
            ? "border-terracotta/40 bg-terracotta/15 text-neutral-100"
            : "border-terracotta/35 bg-terracotta-soft/75 text-ink"
        }`}
      >
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" />
        <div>
          <p className="font-semibold">
            Garde-fou clinique strict — Assistant rédactionnel uniquement
          </p>
          <p className="mt-1 opacity-85">
            Le Copilote IA (v5.0) produit exclusivement des{" "}
            <strong>brouillons à relire, corriger et valider par le praticien</strong>.
            Il ne formule aucun diagnostic médical autonome, aucune prescription et ne
            remplace jamais le jugement clinique de l&apos;étiopathe ni l&apos;avis du
            médecin traitant.
          </p>
        </div>
      </div>

      {/* Mode Switcher + Patient Selector */}
      <div className={`rounded-2xl border p-5 ${cardBg}`}>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="inline-flex rounded-full border border-stone-border/60 p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setMode("session")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 transition-colors ${
                mode === "session"
                  ? "bg-forest text-stone-canvas"
                  : "opacity-70 hover:opacity-100"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Synthèse structurée de séance
            </button>
            <button
              type="button"
              onClick={() => setMode("referral")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 transition-colors ${
                mode === "referral"
                  ? "bg-forest text-stone-canvas"
                  : "opacity-70 hover:opacity-100"
              }`}
            >
              <Stethoscope className="h-3.5 w-3.5" />
              Courrier d&apos;orientation médecin
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <label htmlFor="copilot-patient" className="font-semibold opacity-80">
              Dossier patient :
            </label>
            <select
              id="copilot-patient"
              value={selectedPatient?.id ?? ""}
              onChange={(e) => {
                setSelectedPatientId(e.target.value);
                setLetterText("");
                setApplied(false);
              }}
              className={`rounded-xl border px-3 py-2 text-xs font-medium focus:border-forest focus:outline-none ${inputBg}`}
            >
              {patients.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.firstName} {p.lastName}
                  {p.redFlags.length > 0 ? " (⚠ Drapeau rouge)" : ""}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {mode === "session" ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Input notes */}
          <div className={`rounded-2xl border p-5 space-y-4 lg:col-span-5 ${cardBg}`}>
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-serif text-xl font-medium">
                Notes brutes ou dictée
              </h3>
              <button
                type="button"
                onClick={handleToggleDictation}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  listening
                    ? "border-terracotta bg-terracotta text-white"
                    : "border-forest/30 bg-forest-soft/50 text-forest hover:bg-forest-soft"
                }`}
              >
                {listening ? (
                  <>
                    <MicOff className="h-3.5 w-3.5" />
                    Écoute…
                  </>
                ) : (
                  <>
                    <Mic className="h-3.5 w-3.5" />
                    Dicter
                  </>
                )}
              </button>
            </div>

            {speechMsg && (
              <p className="text-[11px] text-terracotta">{speechMsg}</p>
            )}

            <div className="flex flex-wrap gap-2">
              {SAMPLE_DICTATIONS.map((sample) => (
                <button
                  key={sample.label}
                  type="button"
                  onClick={() => setRawNotes(sample.text)}
                  className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    darkMode
                      ? "border-neutral-700 bg-neutral-800 hover:border-forest"
                      : "border-stone-border bg-stone-canvas hover:border-forest/50"
                  }`}
                >
                  {sample.label}
                </button>
              ))}
            </div>

            <textarea
              rows={8}
              value={rawNotes}
              onChange={(e) => setRawNotes(e.target.value)}
              placeholder="Saisissez ou dictez vos observations en vrac (ex. douleur lombaire EVA 6/10, hypomobilité L5-S1, normalisation douce, conseils hydratation, contrôle J+14)..."
              className={`w-full rounded-xl border p-3.5 text-sm leading-relaxed focus:border-forest focus:outline-none ${inputBg}`}
            />

            <button
              type="button"
              onClick={handleGenerateSession}
              disabled={!rawNotes.trim()}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-stone-canvas transition-colors hover:bg-forest-dark disabled:opacity-40"
            >
              <Sparkles className="h-4 w-4" />
              Structurer le compte rendu (brouillon)
            </button>
          </div>

          {/* Structured Output */}
          <div className={`rounded-2xl border p-5 space-y-4 lg:col-span-7 ${cardBg}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-serif text-xl font-medium">
                Brouillon structuré (à valider)
              </h3>
              {draft && selectedPatient && (
                <button
                  type="button"
                  onClick={() => {
                    onApplyDraftToLatestSession(selectedPatient.id, draft);
                    setApplied(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-forest px-4 py-2 text-xs font-semibold text-stone-canvas hover:bg-forest-dark"
                >
                  {applied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Appliqué à la dernière séance
                    </>
                  ) : (
                    <>
                      <FileCheck2 className="h-3.5 w-3.5" />
                      Insérer dans la fiche de {selectedPatient.firstName}
                    </>
                  )}
                </button>
              )}
            </div>

            {!draft ? (
              <div
                className={`rounded-xl border border-dashed p-8 text-center text-xs opacity-70 ${
                  darkMode ? "border-neutral-700" : "border-stone-border"
                }`}
              >
                Saisissez des notes brutes ou chargez un exemple de dictée puis cliquez
                sur « Structurer le compte rendu » pour générer automatiquement la chaîne
                causale et les 4 blocs de suivi.
              </div>
            ) : (
              <div className="space-y-3 text-xs">
                {draft.redFlagWarning && (
                  <div className="flex items-start gap-2 rounded-xl border border-terracotta/50 bg-terracotta-soft/80 p-3 text-ink">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                    <span className="font-medium">{draft.redFlagWarning}</span>
                  </div>
                )}

                {draft.evaSuggested !== null && (
                  <div className="inline-flex items-center gap-2 rounded-full bg-forest-soft px-3 py-1 font-mono font-semibold text-forest">
                    EVA détectée : {draft.evaSuggested}/10
                  </div>
                )}

                <div className={`rounded-xl border p-3.5 ${inputBg}`}>
                  <p className="font-semibold uppercase tracking-wider text-forest text-[10px]">
                    Chaîne causale proposée
                  </p>
                  <p className="mt-1.5">
                    <strong>Cause primaire :</strong> {draft.primaryCause}
                  </p>
                  <p className="mt-1">
                    <strong>Mécanisme :</strong> {draft.intermediateMechanism}
                  </p>
                </div>

                <div className={`rounded-xl border p-3.5 ${inputBg}`}>
                  <p className="font-semibold uppercase tracking-wider text-forest text-[10px]">
                    1. Bilan causal
                  </p>
                  <p className="mt-1 whitespace-pre-line leading-relaxed">
                    {draft.bilanCausal}
                  </p>
                </div>

                <div className={`rounded-xl border p-3.5 ${inputBg}`}>
                  <p className="font-semibold uppercase tracking-wider text-forest text-[10px]">
                    2. Manipulations réalisées
                  </p>
                  <p className="mt-1 leading-relaxed">{draft.manipulations}</p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className={`rounded-xl border p-3.5 ${inputBg}`}>
                    <p className="font-semibold uppercase tracking-wider text-forest text-[10px]">
                      3. Conseils post-séance
                    </p>
                    <p className="mt-1 leading-relaxed">
                      {draft.conseilsPostSeance}
                    </p>
                  </div>
                  <div className={`rounded-xl border p-3.5 ${inputBg}`}>
                    <p className="font-semibold uppercase tracking-wider text-forest text-[10px]">
                      4. Réévaluation prévue
                    </p>
                    <p className="mt-1 leading-relaxed">
                      {draft.reevaluationPrevue}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Doctor Referral Letter Mode */
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className={`rounded-2xl border p-5 space-y-4 lg:col-span-5 ${cardBg}`}>
            <h3 className="font-serif text-xl font-medium">
              Paramètres du courrier d&apos;orientation
            </h3>
            {selectedPatient && (
              <div className={`rounded-xl border p-3.5 text-xs space-y-1.5 ${inputBg}`}>
                <p>
                  <strong>Patient :</strong> {selectedPatient.firstName}{" "}
                  {selectedPatient.lastName}
                </p>
                <p>
                  <strong>Médecin traitant :</strong>{" "}
                  {selectedPatient.gpName || "Non renseigné"}
                </p>
                {selectedPatient.redFlags.length > 0 ? (
                  <div className="mt-2 rounded-lg bg-terracotta-soft/80 p-2.5 text-ink">
                    <p className="font-semibold text-terracotta">
                      Drapeaux rouges au dossier :
                    </p>
                    <ul className="mt-1 list-disc pl-4 space-y-0.5">
                      {selectedPatient.redFlags.map((flag) => (
                        <li key={flag}>{flag}</li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p className="opacity-70">
                    Aucun drapeau rouge enregistré : indiquez ci-dessous le motif
                    d&apos;orientation médicale.
                  </p>
                )}
              </div>
            )}

            <div>
              <label
                htmlFor="referral-extra"
                className="block text-xs font-semibold"
              >
                Observations complémentaires du jour
              </label>
              <textarea
                id="referral-extra"
                rows={4}
                value={referralExtra}
                onChange={(e) => setReferralExtra(e.target.value)}
                placeholder="Ex. Apparition d'une douleur nocturne inflammatoire non calmée par le repos, suspicion de fissure ou besoin d'imagerie..."
                className={`mt-1.5 w-full rounded-xl border p-3 text-xs leading-relaxed focus:border-forest focus:outline-none ${inputBg}`}
              />
            </div>

            <button
              type="button"
              onClick={handleGenerateLetter}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-stone-canvas hover:bg-forest-dark"
            >
              <Stethoscope className="h-4 w-4" />
              Générer le brouillon de courrier
            </button>
          </div>

          <div className={`rounded-2xl border p-5 space-y-4 lg:col-span-7 ${cardBg}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-serif text-xl font-medium">
                Brouillon confraternel (éditable)
              </h3>
              {letterText && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(letterText)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-stone-border px-3.5 py-1.5 text-xs font-semibold hover:border-forest"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-forest" />
                        Copié
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copier
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 rounded-full bg-forest px-3.5 py-1.5 text-xs font-semibold text-stone-canvas hover:bg-forest-dark"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    Imprimer
                  </button>
                </div>
              )}
            </div>

            <textarea
              rows={18}
              value={letterText}
              onChange={(e) => setLetterText(e.target.value)}
              placeholder="Cliquez sur « Générer le brouillon de courrier » pour rédiger un courrier confraternel prêt à être relu et signé."
              className={`w-full rounded-xl border p-4 font-sans text-xs leading-relaxed focus:border-forest focus:outline-none ${inputBg}`}
            />
          </div>
        </div>
      )}
    </div>
  );
}
