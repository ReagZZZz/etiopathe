"use client";

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  FilePlus2,
  Plus,
  X,
} from "lucide-react";
import type {
  Appointment,
  AppointmentStatus,
  Patient,
  SphereId,
} from "@/types/practice";

interface AgendaViewProps {
  appointments: Appointment[];
  patients: Patient[];
  darkMode: boolean;
  externalCreateOpen?: boolean;
  onExternalCreateClose?: () => void;
  onAddAppointment: (apt: Appointment) => void;
  onUpdateStatus: (id: string, status: AppointmentStatus) => void;
  onOpenPatient: (patientId: string) => void;
  onCreateInvoice: (apt: Appointment) => void;
}

const FEE_BY_TYPE: Record<Appointment["consultationType"], number> = {
  Adulte: 60,
  "Nourrisson / Enfant": 50,
  Suivi: 55,
  Urgence: 65,
};

function addDays(iso: string, delta: number): string {
  const d = new Date(`${iso}T12:00:00`);
  d.setDate(d.getDate() + delta);
  return d.toISOString().slice(0, 10);
}

function formatDayHeader(iso: string): string {
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(new Date(`${iso}T12:00:00`));
}

export function AgendaView({
  appointments,
  patients,
  darkMode,
  externalCreateOpen = false,
  onExternalCreateClose,
  onAddAppointment,
  onUpdateStatus,
  onOpenPatient,
  onCreateInvoice,
}: AgendaViewProps) {
  const todayIso = new Date().toISOString().slice(0, 10);
  const [viewMode, setViewMode] = useState<"week" | "day">("week");
  const [anchorDate, setAnchorDate] = useState(todayIso);
  const [localShowCreate, setLocalShowCreate] = useState(false);

  const showCreate = localShowCreate || externalCreateOpen;
  const closeCreate = () => {
    setLocalShowCreate(false);
    onExternalCreateClose?.();
  };

  // Create form
  const [patientId, setPatientId] = useState(patients[0]?.id ?? "");
  const [date, setDate] = useState(todayIso);
  const [startTime, setStartTime] = useState("11:15");
  const [consultationType, setConsultationType] =
    useState<Appointment["consultationType"]>("Adulte");
  const [reason, setReason] = useState("");

  const visibleDays =
    viewMode === "day"
      ? [anchorDate]
      : Array.from({ length: 5 }, (_, i) => addDays(anchorDate, i));

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const p = patients.find((x) => x.id === patientId);
    if (!p) return;

    const apt: Appointment = {
      id: `apt-${Date.now()}`,
      patientId: p.id,
      patientName: `${p.firstName} ${p.lastName}`,
      date,
      startTime,
      durationMinutes: consultationType === "Suivi" ? 40 : 45,
      consultationType,
      sphere: p.primarySphere as SphereId,
      reason: reason.trim() || `Consultation ${consultationType}`,
      status: "confirmed",
      fee: FEE_BY_TYPE[consultationType],
    };
    onAddAppointment(apt);
    closeCreate();
    setReason("");
  };

  const cardBg = darkMode
    ? "border-neutral-800 bg-neutral-900 text-neutral-100"
    : "border-stone-border bg-stone-surface text-ink";
  const subBg = darkMode
    ? "border-neutral-800 bg-neutral-950/70 text-neutral-100"
    : "border-stone-border bg-stone-canvas text-ink";

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className={`flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-4 ${cardBg}`}>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setAnchorDate((d) => addDays(d, viewMode === "week" ? -5 : -1))
            }
            aria-label="Période précédente"
            className={`rounded-lg border p-2 hover:border-forest ${subBg}`}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setAnchorDate(todayIso)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold hover:border-forest ${subBg}`}
          >
            Aujourd&apos;hui
          </button>
          <button
            type="button"
            onClick={() =>
              setAnchorDate((d) => addDays(d, viewMode === "week" ? 5 : 1))
            }
            aria-label="Période suivante"
            className={`rounded-lg border p-2 hover:border-forest ${subBg}`}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <div className={`inline-flex rounded-full border p-0.5 text-xs font-semibold ${subBg}`}>
            <button
              type="button"
              onClick={() => setViewMode("day")}
              className={`rounded-full px-3.5 py-1.5 ${
                viewMode === "day"
                  ? "bg-forest text-stone-canvas"
                  : "opacity-70"
              }`}
            >
              Vue Jour
            </button>
            <button
              type="button"
              onClick={() => setViewMode("week")}
              className={`rounded-full px-3.5 py-1.5 ${
                viewMode === "week"
                  ? "bg-forest text-stone-canvas"
                  : "opacity-70"
              }`}
            >
              Vue 5 jours
            </button>
          </div>

          <button
            type="button"
            onClick={() => setLocalShowCreate(true)}
            className="inline-flex items-center gap-1.5 rounded-full bg-forest px-4 py-2 text-xs font-semibold text-stone-canvas hover:bg-forest-dark"
          >
            <Plus className="h-3.5 w-3.5" />
            Nouveau créneau
          </button>
        </div>
      </div>

      {/* Calendar Columns */}
      <div
        className={`grid grid-cols-1 gap-4 ${
          viewMode === "week" ? "md:grid-cols-2 lg:grid-cols-5" : ""
        }`}
      >
        {visibleDays.map((dayIso) => {
          const dayApts = appointments
            .filter((a) => a.date === dayIso)
            .sort((a, b) => a.startTime.localeCompare(b.startTime));
          const isToday = dayIso === todayIso;
          return (
            <div
              key={dayIso}
              className={`flex flex-col rounded-2xl border p-4 ${cardBg} ${
                isToday ? "ring-1 ring-forest/50" : ""
              }`}
            >
              <div className="flex items-center justify-between border-b border-current/10 pb-3">
                <span className="font-serif text-base font-medium capitalize">
                  {formatDayHeader(dayIso)}
                </span>
                {isToday && (
                  <span className="rounded-full bg-forest px-2 py-0.5 text-[10px] font-semibold text-stone-canvas">
                    Aujourd&apos;hui
                  </span>
                )}
              </div>

              <div className="mt-3 flex-1 space-y-2.5">
                {dayApts.length === 0 ? (
                  <p className="py-6 text-center text-[11px] opacity-55">
                    Créneaux disponibles
                  </p>
                ) : (
                  dayApts.map((apt) => (
                    <div
                      key={apt.id}
                      className={`rounded-xl border p-3 text-xs space-y-2 ${subBg}`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono font-semibold text-forest">
                          {apt.startTime}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] opacity-65">
                          <Clock className="h-3 w-3" />
                          {apt.durationMinutes}m
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenPatient(apt.patientId)}
                        className="block text-left font-semibold hover:text-forest hover:underline"
                      >
                        {apt.patientName}
                      </button>

                      <p className="text-[11px] leading-snug opacity-75">
                        {apt.reason}
                      </p>

                      <div className="flex items-center justify-between gap-2 pt-1">
                        <select
                          aria-label={`Statut RDV ${apt.patientName}`}
                          value={apt.status}
                          onChange={(e) =>
                            onUpdateStatus(
                              apt.id,
                              e.target.value as AppointmentStatus
                            )
                          }
                          className={`rounded-md border px-1.5 py-1 text-[11px] focus:border-forest focus:outline-none ${cardBg}`}
                        >
                          <option value="confirmed">Confirmé</option>
                          <option value="completed">Effectué</option>
                          <option value="cancelled">Annulé</option>
                          <option value="no_show">Absent</option>
                        </select>

                        {apt.status === "completed" && (
                          <button
                            type="button"
                            onClick={() => onCreateInvoice(apt)}
                            title="Émettre note d'honoraires"
                            className="inline-flex items-center gap-1 rounded-md bg-forest px-2 py-1 text-[10px] font-semibold text-stone-canvas"
                          >
                            <FilePlus2 className="h-3 w-3" />
                            Note
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Appointment Modal */}
      {showCreate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Créer un créneau dans l'agenda"
        >
          <div className={`w-full max-w-md rounded-2xl border p-6 shadow-xl ${cardBg}`}>
            <div className="flex items-center justify-between border-b border-current/10 pb-4">
              <h3 className="font-serif text-xl font-medium">
                Nouveau rendez-vous
              </h3>
              <button
                type="button"
                onClick={closeCreate}
                aria-label="Fermer"
                className="rounded-lg p-1 opacity-70 hover:opacity-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="mt-4 space-y-4 text-xs">
              <div>
                <label className="block font-semibold">Patient</label>
                <select
                  value={patientId}
                  onChange={(e) => setPatientId(e.target.value)}
                  className={`mt-1 w-full rounded-xl border px-3 py-2 ${subBg}`}
                >
                  {patients.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.firstName} {p.lastName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold">Date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className={`mt-1 w-full rounded-xl border px-3 py-2 ${subBg}`}
                  />
                </div>
                <div>
                  <label className="block font-semibold">Heure</label>
                  <input
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className={`mt-1 w-full rounded-xl border px-3 py-2 ${subBg}`}
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold">Type de séance</label>
                <select
                  value={consultationType}
                  onChange={(e) =>
                    setConsultationType(
                      e.target.value as Appointment["consultationType"]
                    )
                  }
                  className={`mt-1 w-full rounded-xl border px-3 py-2 ${subBg}`}
                >
                  <option value="Adulte">Adulte (60 € · 45 min)</option>
                  <option value="Nourrisson / Enfant">
                    Nourrisson / Enfant (50 € · 45 min)
                  </option>
                  <option value="Suivi">Suivi (55 € · 40 min)</option>
                  <option value="Urgence">Urgence (65 € · 45 min)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold">Motif</label>
                <input
                  type="text"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Ex. Contrôle cervicalgie / bilan bassin"
                  className={`mt-1 w-full rounded-xl border px-3 py-2 ${subBg}`}
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={closeCreate}
                  className="rounded-full border border-stone-border px-4 py-2 font-semibold opacity-80"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-forest px-5 py-2 font-semibold text-stone-canvas hover:bg-forest-dark"
                >
                  Enregistrer le créneau
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
