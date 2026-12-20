"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CalendarPlus,
  FilePlus2,
  GitBranch,
  Plus,
  Search,
  Sparkles,
  Stethoscope,
  UserPlus,
  X,
} from "lucide-react";
import type {
  AnatomicalZoneEntry,
  Patient,
  SessionRecord,
  SphereId,
} from "@/types/practice";
import { CONSULTATION_SPHERES } from "@/data/site-content";
import { EvaChart } from "./EvaChart";
import { AnatomicalMap } from "./AnatomicalMap";

interface PatientsViewProps {
  patients: Patient[];
  selectedPatientId: string;
  darkMode: boolean;
  externalNewPatientOpen?: boolean;
  onExternalNewPatientClose?: () => void;
  onSelectPatient: (id: string) => void;
  onUpdatePatient: (updated: Patient) => void;
  onCreatePatient: (newPatient: Patient) => void;
  onOpenCopilotForPatient: (
    patientId: string,
    mode: "session" | "referral"
  ) => void;
  onCreateInvoiceForSession: (patient: Patient, session: SessionRecord) => void;
}

function calcAgeLabel(birthDate: string): string {
  const b = new Date(birthDate);
  if (Number.isNaN(b.getTime())) return "";
  const now = new Date();
  const months =
    (now.getFullYear() - b.getFullYear()) * 12 +
    (now.getMonth() - b.getMonth());
  if (months < 24) {
    return `${Math.max(1, months)} mois`;
  }
  return `${Math.floor(months / 12)} ans`;
}

export function PatientsView({
  patients,
  selectedPatientId,
  darkMode,
  externalNewPatientOpen = false,
  onExternalNewPatientClose,
  onSelectPatient,
  onUpdatePatient,
  onCreatePatient,
  onOpenCopilotForPatient,
  onCreateInvoiceForSession,
}: PatientsViewProps) {
  const [search, setSearch] = useState("");
  const [sphereFilter, setSphereFilter] = useState<string>("all");
  const [activeSessionId, setActiveSessionId] = useState<string>("");
  const [localNewPatientModal, setLocalNewPatientModal] = useState(false);
  const [newRedFlagText, setNewRedFlagText] = useState("");

  const showNewPatientModal = localNewPatientModal || externalNewPatientOpen;
  const closeNewPatientModal = () => {
    setLocalNewPatientModal(false);
    onExternalNewPatientClose?.();
  };

  // New patient form fields
  const [npFirst, setNpFirst] = useState("");
  const [npLast, setNpLast] = useState("");
  const [npBirth, setNpBirth] = useState("1990-01-01");
  const [npPhone, setNpPhone] = useState("");
  const [npEmail, setNpEmail] = useState("");
  const [npSphere, setNpSphere] = useState<SphereId>("vertebrale");
  const [npReason, setNpReason] = useState("");

  const filteredPatients = useMemo(() => {
    const q = search.trim().toLowerCase();
    return patients.filter((p) => {
      if (sphereFilter !== "all" && p.primarySphere !== sphereFilter) {
        return false;
      }
      if (!q) return true;
      return `${p.firstName} ${p.lastName} ${p.phone} ${p.profession} ${p.redFlags.join(
        " "
      )}`
        .toLowerCase()
        .includes(q);
    });
  }, [patients, search, sphereFilter]);

  const patient =
    patients.find((p) => p.id === selectedPatientId) ?? patients[0];

  const activeSession =
    patient?.sessions.find((s) => s.id === activeSessionId) ??
    patient?.sessions[patient.sessions.length - 1] ??
    null;

  const updateActiveSession = (patch: Partial<SessionRecord>) => {
    if (!patient || !activeSession) return;
    const nextSessions = patient.sessions.map((s) =>
      s.id === activeSession.id ? { ...s, ...patch } : s
    );
    onUpdatePatient({ ...patient, sessions: nextSessions });
  };

  const handleAddSession = () => {
    if (!patient) return;
    const prev = patient.sessions[patient.sessions.length - 1];
    const todayIso = new Date().toISOString().slice(0, 10);
    const created: SessionRecord = {
      id: `ses-${Date.now()}`,
      date: todayIso,
      reason: prev ? `Suivi — ${prev.reason.slice(0, 55)}` : "Nouvelle consultation",
      chronology: "",
      eva: prev ? Math.max(0, prev.eva - 2) : 5,
      causalChain: {
        primaryCause: prev?.causalChain.primaryCause ?? "",
        intermediateMechanism: prev?.causalChain.intermediateMechanism ?? "",
        symptom: "",
      },
      anatomicalZones: prev ? [...prev.anatomicalZones] : [],
      bilanCausal: "",
      manipulations: "",
      conseilsPostSeance: "",
      reevaluationPrevue: "Réévaluation à J+14.",
      durationMinutes: 40,
      fee: prev ? 55 : 60,
    };
    onUpdatePatient({
      ...patient,
      sessions: [...patient.sessions, created],
    });
    setActiveSessionId(created.id);
  };

  const handleAddRedFlag = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patient || !newRedFlagText.trim()) return;
    onUpdatePatient({
      ...patient,
      redFlags: [...patient.redFlags, newRedFlagText.trim()],
    });
    setNewRedFlagText("");
  };

  const handleRemoveRedFlag = (flag: string) => {
    if (!patient) return;
    onUpdatePatient({
      ...patient,
      redFlags: patient.redFlags.filter((f) => f !== flag),
    });
  };

  const handleCreateNewPatient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!npFirst.trim() || !npLast.trim()) return;
    const todayIso = new Date().toISOString().slice(0, 10);
    const firstSession: SessionRecord = {
      id: `ses-${Date.now()}`,
      date: todayIso,
      reason: npReason.trim() || "Première consultation d'étiopathie",
      chronology: "",
      eva: 5,
      causalChain: {
        primaryCause: "",
        intermediateMechanism: "",
        symptom: npReason.trim(),
      },
      anatomicalZones: [],
      bilanCausal: "",
      manipulations: "",
      conseilsPostSeance: "",
      reevaluationPrevue: "Réévaluation à J+14",
      durationMinutes: 45,
      fee: npSphere === "nourrisson" ? 50 : 60,
    };

    const created: Patient = {
      id: `pat-${Date.now()}`,
      firstName: npFirst.trim(),
      lastName: npLast.trim(),
      birthDate: npBirth,
      gender: "F",
      phone: npPhone.trim() || "06 00 00 00 00",
      email: npEmail.trim(),
      address: "Nantes (44000)",
      profession: "",
      activity: "",
      gpName: "",
      mutuelle: "",
      primarySphere: npSphere,
      medicalHistory: [],
      surgicalHistory: [],
      currentTreatments: [],
      redFlags: [],
      followUpStatus: "en_cours",
      consentGiven: true,
      createdAt: todayIso,
      sessions: [firstSession],
    };

    onCreatePatient(created);
    onSelectPatient(created.id);
    setActiveSessionId(firstSession.id);
    closeNewPatientModal();
    setNpFirst("");
    setNpLast("");
    setNpPhone("");
    setNpEmail("");
    setNpReason("");
  };

  const cardBg = darkMode
    ? "border-neutral-800 bg-neutral-900 text-neutral-100"
    : "border-stone-border bg-stone-surface text-ink";
  const subBg = darkMode
    ? "border-neutral-800 bg-neutral-950/70 text-neutral-100"
    : "border-stone-border bg-stone-canvas text-ink";

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
      {/* Left Patient Directory */}
      <aside className={`rounded-2xl border p-4 xl:col-span-3 ${cardBg}`}>
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-serif text-lg font-medium">
            Patients ({filteredPatients.length})
          </h2>
          <button
            type="button"
            onClick={() => setLocalNewPatientModal(true)}
            className="inline-flex items-center gap-1 rounded-full bg-forest px-3 py-1.5 text-xs font-semibold text-stone-canvas hover:bg-forest-dark"
          >
            <UserPlus className="h-3.5 w-3.5" />
            Nouveau
          </button>
        </div>

        <div className="mt-3 space-y-2">
          <div className="relative">
            <Search className="pointer-events-none absolute top-2.5 left-3 h-3.5 w-3.5 opacity-55" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher un dossier..."
              className={`w-full rounded-xl border py-2 pr-3 pl-8 text-xs focus:border-forest focus:outline-none ${subBg}`}
            />
          </div>
          <select
            aria-label="Filtrer par sphère"
            value={sphereFilter}
            onChange={(e) => setSphereFilter(e.target.value)}
            className={`w-full rounded-xl border px-3 py-1.5 text-xs focus:border-forest focus:outline-none ${subBg}`}
          >
            <option value="all">Toutes les sphères</option>
            {CONSULTATION_SPHERES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-4 max-h-[68vh] space-y-1.5 overflow-y-auto pr-1">
          {filteredPatients.map((p) => {
            const isSelected = p.id === patient?.id;
            const last = p.sessions[p.sessions.length - 1];
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectPatient(p.id)}
                className={`w-full rounded-xl border p-3 text-left transition-colors ${
                  isSelected
                    ? "border-forest bg-forest text-stone-canvas"
                    : darkMode
                    ? "border-neutral-800 bg-neutral-950/60 hover:border-neutral-600"
                    : "border-stone-border bg-stone-canvas/70 hover:border-forest/40"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold">
                    {p.firstName} {p.lastName}
                  </span>
                  {p.redFlags.length > 0 && (
                    <AlertTriangle
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isSelected ? "text-linen" : "text-terracotta"
                      }`}
                    />
                  )}
                </div>
                <p
                  className={`mt-1 truncate text-[11px] ${
                    isSelected ? "text-stone-canvas/80" : "opacity-70"
                  }`}
                >
                  {last?.reason ?? p.profession}
                </p>
                <div
                  className={`mt-1.5 flex items-center justify-between font-mono text-[10px] ${
                    isSelected ? "text-stone-canvas/75" : "opacity-60"
                  }`}
                >
                  <span>{calcAgeLabel(p.birthDate)}</span>
                  <span>
                    {p.sessions.length} séance{p.sessions.length > 1 ? "s" : ""} ·
                    EVA {last?.eva ?? "-"}/10
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Right Full Patient Dossier */}
      {patient && (
        <div className="space-y-6 xl:col-span-9">
          {/* Identity & Clinical Summary Card */}
          <div className={`rounded-2xl border p-5 sm:p-6 ${cardBg}`}>
            <div className="flex flex-col justify-between gap-4 border-b border-current/10 pb-5 sm:flex-row sm:items-start">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="font-serif text-2xl font-normal sm:text-3xl">
                    {patient.firstName} {patient.lastName}
                  </h2>
                  <span className="rounded-full bg-forest-soft px-2.5 py-0.5 font-mono text-xs font-semibold text-forest">
                    {calcAgeLabel(patient.birthDate)}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      patient.followUpStatus === "oriente_medecin"
                        ? "bg-terracotta-soft text-terracotta"
                        : "bg-stone-muted text-ink-muted"
                    }`}
                  >
                    {patient.followUpStatus === "en_cours" && "Suivi en cours"}
                    {patient.followUpStatus === "a_recontacter" && "À recontacter"}
                    {patient.followUpStatus === "termine" && "Suivi clôturé"}
                    {patient.followUpStatus === "oriente_medecin" &&
                      "Orienté médecin traitant"}
                  </span>
                </div>
                <p className="mt-1.5 text-xs opacity-75">
                  {patient.profession || "Profession non renseignée"} ·{" "}
                  {patient.phone} · {patient.email}
                </p>
                <p className="mt-1 text-xs opacity-70">
                  Médecin traitant :{" "}
                  <strong className="opacity-100">
                    {patient.gpName || "Non renseigné"}
                  </strong>{" "}
                  · Mutuelle : {patient.mutuelle || "Non renseignée"}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onOpenCopilotForPatient(patient.id, "session")}
                  className="inline-flex items-center gap-1.5 rounded-full border border-forest/35 bg-forest-soft/60 px-3.5 py-2 text-xs font-semibold text-forest hover:bg-forest-soft"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Copilote IA
                </button>
                <button
                  type="button"
                  onClick={() => onOpenCopilotForPatient(patient.id, "referral")}
                  className="inline-flex items-center gap-1.5 rounded-full border border-terracotta/40 bg-terracotta-soft/60 px-3.5 py-2 text-xs font-semibold text-terracotta hover:bg-terracotta-soft"
                >
                  <Stethoscope className="h-3.5 w-3.5" />
                  Courrier médecin
                </button>
              </div>
            </div>

            {/* Medical History, Treatments, Red Flags */}
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className={`rounded-xl border p-3.5 text-xs ${subBg}`}>
                <p className="font-semibold uppercase tracking-wider text-[10px] opacity-65">
                  Antécédents médicaux &amp; chirurgicaux
                </p>
                <ul className="mt-2 space-y-1">
                  {[...patient.medicalHistory, ...patient.surgicalHistory]
                    .length === 0 ? (
                    <li className="opacity-60">Aucun antécédent majeur déclaré</li>
                  ) : (
                    [...patient.medicalHistory, ...patient.surgicalHistory].map(
                      (item) => <li key={item}>• {item}</li>
                    )
                  )}
                </ul>
              </div>

              <div className={`rounded-xl border p-3.5 text-xs ${subBg}`}>
                <p className="font-semibold uppercase tracking-wider text-[10px] opacity-65">
                  Traitements en cours &amp; Activité
                </p>
                <ul className="mt-2 space-y-1">
                  {patient.currentTreatments.length === 0 ? (
                    <li className="opacity-60">Aucun traitement en cours</li>
                  ) : (
                    patient.currentTreatments.map((t) => (
                      <li key={t}>• {t}</li>
                    ))
                  )}
                </ul>
                {patient.activity && (
                  <p className="mt-2 border-t border-current/10 pt-2 opacity-75">
                    Activité : {patient.activity}
                  </p>
                )}
              </div>

              <div
                className={`rounded-xl border p-3.5 text-xs ${
                  patient.redFlags.length > 0
                    ? "border-terracotta/50 bg-terracotta-soft/75 text-ink"
                    : subBg
                }`}
              >
                <div className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[10px] text-terracotta">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>Drapeaux rouges / Contre-indications</span>
                </div>
                {patient.redFlags.length === 0 ? (
                  <p className="mt-2 opacity-70">
                    Aucun drapeau rouge actif (à réévaluer à chaque séance).
                  </p>
                ) : (
                  <ul className="mt-2 space-y-1.5">
                    {patient.redFlags.map((flag) => (
                      <li
                        key={flag}
                        className="flex items-start justify-between gap-2"
                      >
                        <span className="font-medium">• {flag}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveRedFlag(flag)}
                          aria-label="Retirer ce drapeau rouge"
                          className="shrink-0 opacity-60 hover:opacity-100"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                <form onSubmit={handleAddRedFlag} className="mt-2.5 flex gap-1.5">
                  <input
                    type="text"
                    value={newRedFlagText}
                    onChange={(e) => setNewRedFlagText(e.target.value)}
                    placeholder="Ajouter un point de vigilance..."
                    className={`w-full rounded-lg border px-2 py-1 text-[11px] focus:border-terracotta focus:outline-none ${
                      darkMode && patient.redFlags.length === 0
                        ? "border-neutral-700 bg-neutral-900"
                        : "border-stone-border bg-white text-ink"
                    }`}
                  />
                  <button
                    type="submit"
                    aria-label="Ajouter le drapeau rouge"
                    className="rounded-lg bg-terracotta px-2 py-1 text-[11px] font-semibold text-white"
                  >
                    +
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* EVA Chart + Sessions Switcher */}
          <div className={`rounded-2xl border p-5 sm:p-6 space-y-5 ${cardBg}`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold tracking-wider text-forest uppercase">
                  Module Anamnèse &amp; Chaîne causale
                </p>
                <h3 className="font-serif text-xl font-medium">
                  Suivi des séances (sauvegarde automatique)
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleAddSession}
                  className="inline-flex items-center gap-1.5 rounded-full bg-forest px-4 py-2 text-xs font-semibold text-stone-canvas hover:bg-forest-dark"
                >
                  <CalendarPlus className="h-3.5 w-3.5" />
                  Nouvelle séance
                </button>
                {activeSession && (
                  <button
                    type="button"
                    onClick={() =>
                      onCreateInvoiceForSession(patient, activeSession)
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-stone-border px-3.5 py-2 text-xs font-semibold hover:border-forest hover:text-forest"
                  >
                    <FilePlus2 className="h-3.5 w-3.5" />
                    Note d&apos;honoraires ({activeSession.fee} €)
                  </button>
                )}
              </div>
            </div>

            {/* Session Tabs */}
            <div className="flex flex-wrap gap-2">
              {patient.sessions.map((s, idx) => {
                const isActive = s.id === activeSession?.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveSessionId(s.id)}
                    className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                      isActive
                        ? "border-forest bg-forest text-stone-canvas"
                        : darkMode
                        ? "border-neutral-700 bg-neutral-800 text-neutral-300"
                        : "border-stone-border bg-stone-canvas text-ink-muted hover:text-ink"
                    }`}
                  >
                    Séance {idx + 1} · {s.date} · EVA {s.eva}
                  </button>
                );
              })}
            </div>

            {/* EVA Chart */}
            <EvaChart
              sessions={patient.sessions}
              activeSessionId={activeSession?.id}
              onSelectSession={setActiveSessionId}
              darkMode={darkMode}
            />

            {/* Active Session Editor */}
            {activeSession && (
              <div className="space-y-6 pt-2">
                {/* Motif, Chronology, EVA slider */}
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                  <div className="space-y-3 lg:col-span-8">
                    <div>
                      <label className="block text-xs font-semibold">
                        Motif de consultation
                      </label>
                      <input
                        type="text"
                        value={activeSession.reason}
                        onChange={(e) =>
                          updateActiveSession({ reason: e.target.value })
                        }
                        className={`mt-1 w-full rounded-xl border px-3.5 py-2 text-sm focus:border-forest focus:outline-none ${subBg}`}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold">
                        Chronologie des symptômes &amp; facteurs déclenchants
                      </label>
                      <textarea
                        rows={2}
                        value={activeSession.chronology}
                        onChange={(e) =>
                          updateActiveSession({ chronology: e.target.value })
                        }
                        className={`mt-1 w-full rounded-xl border px-3.5 py-2 text-xs leading-relaxed focus:border-forest focus:outline-none ${subBg}`}
                      />
                    </div>
                  </div>

                  <div className={`rounded-xl border p-4 lg:col-span-4 ${subBg}`}>
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="eva-slider"
                        className="text-xs font-semibold"
                      >
                        Douleur / Gêne (EVA)
                      </label>
                      <span className="font-mono text-lg font-bold text-forest">
                        {activeSession.eva} / 10
                      </span>
                    </div>
                    <input
                      id="eva-slider"
                      type="range"
                      min={0}
                      max={10}
                      value={activeSession.eva}
                      onChange={(e) =>
                        updateActiveSession({ eva: Number(e.target.value) })
                      }
                      className="mt-3 w-full accent-forest"
                    />
                    <div className="mt-1 flex justify-between font-mono text-[10px] opacity-60">
                      <span>0 Aucune</span>
                      <span>5 Modérée</span>
                      <span>10 Intense</span>
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-current/10 pt-3 text-xs">
                      <label className="opacity-70">Tarif (€)</label>
                      <input
                        type="number"
                        min={0}
                        max={200}
                        value={activeSession.fee}
                        onChange={(e) =>
                          updateActiveSession({ fee: Number(e.target.value) })
                        }
                        className={`w-20 rounded-lg border px-2 py-1 text-right font-mono text-xs ${cardBg}`}
                      />
                    </div>
                  </div>
                </div>

                {/* Causal Chain 3-Step Builder */}
                <div className={`rounded-xl border p-4 ${subBg}`}>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest">
                    <GitBranch className="h-4 w-4" />
                    <span>Schéma de chaîne causale étiopathique</span>
                  </div>

                  <div className="mt-3 grid grid-cols-1 items-stretch gap-3 lg:grid-cols-11">
                    <div className={`rounded-xl border p-3 lg:col-span-3 ${cardBg}`}>
                      <label className="block text-[10px] font-semibold uppercase tracking-wider text-forest">
                        1. Cause mécanique primaire
                      </label>
                      <textarea
                        rows={3}
                        value={activeSession.causalChain.primaryCause}
                        onChange={(e) =>
                          updateActiveSession({
                            causalChain: {
                              ...activeSession.causalChain,
                              primaryCause: e.target.value,
                            },
                          })
                        }
                        placeholder="Ex. Restriction L5-S1 gauche..."
                        className="mt-1.5 w-full bg-transparent text-xs leading-relaxed focus:outline-none"
                      />
                    </div>

                    <div className="hidden items-center justify-center lg:flex lg:col-span-1">
                      <ArrowRight className="h-4 w-4 text-terracotta" />
                    </div>

                    <div className={`rounded-xl border p-3 lg:col-span-3 ${cardBg}`}>
                      <label className="block text-[10px] font-semibold uppercase tracking-wider text-terracotta">
                        2. Mécanisme intermédiaire
                      </label>
                      <textarea
                        rows={3}
                        value={activeSession.causalChain.intermediateMechanism}
                        onChange={(e) =>
                          updateActiveSession({
                            causalChain: {
                              ...activeSession.causalChain,
                              intermediateMechanism: e.target.value,
                            },
                          })
                        }
                        placeholder="Ex. Irritation radiculaire S1 / spasme..."
                        className="mt-1.5 w-full bg-transparent text-xs leading-relaxed focus:outline-none"
                      />
                    </div>

                    <div className="hidden items-center justify-center lg:flex lg:col-span-1">
                      <ArrowRight className="h-4 w-4 text-terracotta" />
                    </div>

                    <div className={`rounded-xl border p-3 lg:col-span-3 ${cardBg}`}>
                      <label className="block text-[10px] font-semibold uppercase tracking-wider opacity-70">
                        3. Symptôme exprimé
                      </label>
                      <textarea
                        rows={3}
                        value={activeSession.causalChain.symptom}
                        onChange={(e) =>
                          updateActiveSession({
                            causalChain: {
                              ...activeSession.causalChain,
                              symptom: e.target.value,
                            },
                          })
                        }
                        placeholder="Ex. Sciatalgie postérieure gauche..."
                        className="mt-1.5 w-full bg-transparent text-xs leading-relaxed focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Anatomical Map */}
                <AnatomicalMap
                  zones={activeSession.anatomicalZones}
                  onChange={(nextZones: AnatomicalZoneEntry[]) =>
                    updateActiveSession({ anatomicalZones: nextZones })
                  }
                  darkMode={darkMode}
                />

                {/* 4 Structured Follow-up Notes */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-forest">
                      1. Bilan causal &amp; examen clinique
                    </label>
                    <textarea
                      rows={4}
                      value={activeSession.bilanCausal}
                      onChange={(e) =>
                        updateActiveSession({ bilanCausal: e.target.value })
                      }
                      className={`mt-1.5 w-full rounded-xl border p-3 text-xs leading-relaxed focus:border-forest focus:outline-none ${subBg}`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-forest">
                      2. Manipulations &amp; gestes réalisés
                    </label>
                    <textarea
                      rows={4}
                      value={activeSession.manipulations}
                      onChange={(e) =>
                        updateActiveSession({ manipulations: e.target.value })
                      }
                      className={`mt-1.5 w-full rounded-xl border p-3 text-xs leading-relaxed focus:border-forest focus:outline-none ${subBg}`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-forest">
                      3. Conseils post-séance
                    </label>
                    <textarea
                      rows={3}
                      value={activeSession.conseilsPostSeance}
                      onChange={(e) =>
                        updateActiveSession({
                          conseilsPostSeance: e.target.value,
                        })
                      }
                      className={`mt-1.5 w-full rounded-xl border p-3 text-xs leading-relaxed focus:border-forest focus:outline-none ${subBg}`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-forest">
                      4. Réévaluation prévue
                    </label>
                    <textarea
                      rows={3}
                      value={activeSession.reevaluationPrevue}
                      onChange={(e) =>
                        updateActiveSession({
                          reevaluationPrevue: e.target.value,
                        })
                      }
                      className={`mt-1.5 w-full rounded-xl border p-3 text-xs leading-relaxed focus:border-forest focus:outline-none ${subBg}`}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* New Patient Modal */}
      {showNewPatientModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Créer un nouveau dossier patient"
        >
          <div className={`w-full max-w-lg rounded-2xl border p-6 shadow-xl ${cardBg}`}>
            <div className="flex items-center justify-between border-b border-current/10 pb-4">
              <h3 className="font-serif text-xl font-medium">
                Nouveau dossier patient
              </h3>
              <button
                type="button"
                onClick={() => closeNewPatientModal()}
                aria-label="Fermer"
                className="rounded-lg p-1 opacity-70 hover:opacity-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateNewPatient} className="mt-4 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold">Prénom *</label>
                  <input
                    required
                    type="text"
                    value={npFirst}
                    onChange={(e) => setNpFirst(e.target.value)}
                    className={`mt-1 w-full rounded-xl border px-3 py-2 ${subBg}`}
                  />
                </div>
                <div>
                  <label className="block font-semibold">Nom *</label>
                  <input
                    required
                    type="text"
                    value={npLast}
                    onChange={(e) => setNpLast(e.target.value)}
                    className={`mt-1 w-full rounded-xl border px-3 py-2 ${subBg}`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold">Date de naissance</label>
                  <input
                    type="date"
                    value={npBirth}
                    onChange={(e) => setNpBirth(e.target.value)}
                    className={`mt-1 w-full rounded-xl border px-3 py-2 ${subBg}`}
                  />
                </div>
                <div>
                  <label className="block font-semibold">Sphère principale</label>
                  <select
                    value={npSphere}
                    onChange={(e) => setNpSphere(e.target.value as SphereId)}
                    className={`mt-1 w-full rounded-xl border px-3 py-2 ${subBg}`}
                  >
                    {CONSULTATION_SPHERES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold">Téléphone</label>
                  <input
                    type="tel"
                    value={npPhone}
                    onChange={(e) => setNpPhone(e.target.value)}
                    placeholder="06 00 00 00 00"
                    className={`mt-1 w-full rounded-xl border px-3 py-2 ${subBg}`}
                  />
                </div>
                <div>
                  <label className="block font-semibold">E-mail</label>
                  <input
                    type="email"
                    value={npEmail}
                    onChange={(e) => setNpEmail(e.target.value)}
                    className={`mt-1 w-full rounded-xl border px-3 py-2 ${subBg}`}
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold">Motif initial</label>
                <input
                  type="text"
                  value={npReason}
                  onChange={(e) => setNpReason(e.target.value)}
                  placeholder="Ex. Lombalgie basse depuis 5 jours"
                  className={`mt-1 w-full rounded-xl border px-3 py-2 ${subBg}`}
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => closeNewPatientModal()}
                  className="rounded-full border border-stone-border px-4 py-2 font-semibold opacity-80"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-full bg-forest px-5 py-2 font-semibold text-stone-canvas hover:bg-forest-dark"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Créer la fiche
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
