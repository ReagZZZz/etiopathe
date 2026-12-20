"use client";

import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Circle,
  Clock,
  Euro,
  FilePlus2,
  Inbox,
  PhoneCall,
  Plus,
  Users,
} from "lucide-react";
import type {
  Appointment,
  AppointmentStatus,
  BookingRequest,
  Invoice,
  Patient,
  PracticeTask,
} from "@/types/practice";

interface DashboardViewProps {
  patients: Patient[];
  appointments: Appointment[];
  invoices: Invoice[];
  tasks: PracticeTask[];
  bookingRequests: BookingRequest[];
  darkMode: boolean;
  onOpenPatient: (patientId: string) => void;
  onUpdateAppointmentStatus: (id: string, status: AppointmentStatus) => void;
  onCreateInvoiceFromAppointment: (apt: Appointment) => void;
  onToggleTask: (taskId: string) => void;
  onAddTask: (title: string) => void;
  onConvertBookingRequest: (req: BookingRequest) => void;
}

const STATUS_BADGE: Record<AppointmentStatus, { label: string; cls: string }> = {
  confirmed: { label: "Confirmé", cls: "bg-forest-soft text-forest" },
  completed: { label: "Effectué", cls: "bg-emerald-100 text-emerald-900" },
  cancelled: { label: "Annulé", cls: "bg-stone-muted text-ink-muted" },
  no_show: { label: "Absent", cls: "bg-terracotta-soft text-terracotta" },
};

export function DashboardView({
  patients,
  appointments,
  invoices,
  tasks,
  bookingRequests,
  darkMode,
  onOpenPatient,
  onUpdateAppointmentStatus,
  onCreateInvoiceFromAppointment,
  onToggleTask,
  onAddTask,
  onConvertBookingRequest,
}: DashboardViewProps) {
  const [newTaskTitle, setNewTaskTitle] = useState("");

  const todayIso = new Date().toISOString().slice(0, 10);
  const todayLabel = new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  const todayAppointments = appointments
    .filter((a) => a.date === todayIso)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  const paidRevenue = invoices
    .filter((i) => i.paid)
    .reduce((sum, i) => sum + i.amount, 0);

  const followUpPatients = patients.filter(
    (p) =>
      p.followUpStatus === "a_recontacter" ||
      p.followUpStatus === "oriente_medecin"
  );

  const pendingRequests = bookingRequests.filter((r) => r.status === "nouveau");
  const openTasksCount = tasks.filter((t) => !t.completed).length;

  const cardBg = darkMode
    ? "border-neutral-800 bg-neutral-900 text-neutral-100"
    : "border-stone-border bg-stone-surface text-ink";
  const subBg = darkMode
    ? "border-neutral-800 bg-neutral-950/70"
    : "border-stone-border bg-stone-canvas";

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    onAddTask(newTaskTitle.trim());
    setNewTaskTitle("");
  };

  return (
    <div className="space-y-6">
      {/* Header Date */}
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold tracking-wider text-terracotta uppercase">
            Tableau de bord · Ma journée
          </p>
          <h2 className="mt-1 font-serif text-2xl font-normal capitalize sm:text-3xl">
            {todayLabel}
          </h2>
        </div>
        <p className="text-xs opacity-70">
          {todayAppointments.length} rendez-vous planifié
          {todayAppointments.length > 1 ? "s" : ""} aujourd&apos;hui · {openTasksCount}{" "}
          tâche{openTasksCount > 1 ? "s" : ""} en attente
        </p>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className={`rounded-2xl border p-5 ${cardBg}`}>
          <div className="flex items-center justify-between text-xs opacity-70">
            <span>RDV aujourd&apos;hui</span>
            <Calendar className="h-4 w-4 text-forest" />
          </div>
          <p className="mt-2 font-serif text-3xl font-normal">
            {todayAppointments.length}
          </p>
          <p className="mt-1 text-[11px] opacity-65">
            {todayAppointments.filter((a) => a.status === "completed").length}{" "}
            effectué(s) ·{" "}
            {todayAppointments.filter((a) => a.status === "confirmed").length} à venir
          </p>
        </div>

        <div className={`rounded-2xl border p-5 ${cardBg}`}>
          <div className="flex items-center justify-between text-xs opacity-70">
            <span>Encaissements période</span>
            <Euro className="h-4 w-4 text-forest" />
          </div>
          <p className="mt-2 font-serif text-3xl font-normal">
            {paidRevenue} €
          </p>
          <p className="mt-1 text-[11px] opacity-65">
            {invoices.length} notes d&apos;honoraires émises
          </p>
        </div>

        <div className={`rounded-2xl border p-5 ${cardBg}`}>
          <div className="flex items-center justify-between text-xs opacity-70">
            <span>Dossiers actifs</span>
            <Users className="h-4 w-4 text-forest" />
          </div>
          <p className="mt-2 font-serif text-3xl font-normal">
            {patients.length}
          </p>
          <p className="mt-1 text-[11px] text-terracotta">
            {patients.filter((p) => p.redFlags.length > 0).length} dossier(s) avec
            drapeau rouge
          </p>
        </div>

        <div className={`rounded-2xl border p-5 ${cardBg}`}>
          <div className="flex items-center justify-between text-xs opacity-70">
            <span>Patients à recontacter</span>
            <PhoneCall className="h-4 w-4 text-terracotta" />
          </div>
          <p className="mt-2 font-serif text-3xl font-normal">
            {followUpPatients.length}
          </p>
          <p className="mt-1 text-[11px] opacity-65">
            {pendingRequests.length} demande(s) web à traiter
          </p>
        </div>
      </div>

      {/* Incoming Public Booking Requests */}
      {pendingRequests.length > 0 && (
        <div
          className={`rounded-2xl border p-5 ${
            darkMode
              ? "border-forest/50 bg-forest/15 text-neutral-100"
              : "border-forest/25 bg-forest-soft/50 text-ink"
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-forest uppercase">
            <Inbox className="h-4 w-4" />
            <span>
              Demandes reçues depuis le site public ({pendingRequests.length})
            </span>
          </div>
          <div className="mt-3 space-y-2.5">
            {pendingRequests.map((req) => (
              <div
                key={req.id}
                className={`flex flex-col justify-between gap-3 rounded-xl border p-3.5 sm:flex-row sm:items-center ${cardBg}`}
              >
                <div className="text-xs">
                  <p className="font-semibold text-sm">
                    {req.fullName}{" "}
                    <span className="font-normal opacity-70">
                      · {req.phone} · {req.profile}
                    </span>
                  </p>
                  <p className="mt-0.5 opacity-80">
                    Motif : {req.reason} · Préférence :{" "}
                    <span className="font-medium">{req.preferredSlot}</span>
                  </p>
                  {req.message && (
                    <p className="mt-1 italic opacity-70">« {req.message} »</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => onConvertBookingRequest(req)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-forest px-4 py-2 text-xs font-semibold text-stone-canvas hover:bg-forest-dark"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Ajouter au planning &amp; dossier
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main 2-column grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Today's Appointments */}
        <div className={`rounded-2xl border p-5 lg:col-span-7 ${cardBg}`}>
          <div className="flex items-center justify-between border-b border-current/10 pb-4">
            <h3 className="font-serif text-xl font-medium">
              Prochains rendez-vous du jour
            </h3>
            <span className="font-mono text-xs opacity-70">{todayIso}</span>
          </div>

          {todayAppointments.length === 0 ? (
            <p className="py-8 text-center text-xs opacity-65">
              Aucun rendez-vous programmé aujourd&apos;hui.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {todayAppointments.map((apt) => {
                const badge = STATUS_BADGE[apt.status];
                return (
                  <div
                    key={apt.id}
                    className={`rounded-xl border p-4 transition-colors ${subBg}`}
                  >
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <div className="flex items-start gap-3">
                        <div className="rounded-lg bg-forest px-2.5 py-1.5 text-center font-mono text-xs font-semibold text-stone-canvas">
                          {apt.startTime}
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => onOpenPatient(apt.patientId)}
                              className="text-sm font-semibold hover:text-forest hover:underline"
                            >
                              {apt.patientName}
                            </button>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${badge.cls}`}
                            >
                              {badge.label}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs opacity-75">
                            {apt.reason}
                          </p>
                          <p className="mt-1 flex items-center gap-2 font-mono text-[11px] opacity-65">
                            <Clock className="h-3 w-3" />
                            {apt.durationMinutes} min · {apt.consultationType} ·{" "}
                            {apt.fee} €
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          aria-label={`Statut du rendez-vous de ${apt.patientName}`}
                          value={apt.status}
                          onChange={(e) =>
                            onUpdateAppointmentStatus(
                              apt.id,
                              e.target.value as AppointmentStatus
                            )
                          }
                          className={`rounded-lg border px-2 py-1 text-xs focus:border-forest focus:outline-none ${cardBg}`}
                        >
                          <option value="confirmed">Confirmé</option>
                          <option value="completed">Effectué</option>
                          <option value="cancelled">Annulé</option>
                          <option value="no_show">Absent</option>
                        </select>

                        <button
                          type="button"
                          onClick={() => onOpenPatient(apt.patientId)}
                          className="inline-flex items-center gap-1 rounded-lg border border-forest/30 px-2.5 py-1 text-xs font-semibold text-forest hover:bg-forest-soft"
                        >
                          Dossier
                          <ArrowRight className="h-3 w-3" />
                        </button>

                        {apt.status === "completed" && (
                          <button
                            type="button"
                            onClick={() => onCreateInvoiceFromAppointment(apt)}
                            className="inline-flex items-center gap-1 rounded-lg bg-forest px-2.5 py-1 text-xs font-semibold text-stone-canvas hover:bg-forest-dark"
                          >
                            <FilePlus2 className="h-3 w-3" />
                            Facturer
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Tasks & Patients to recontact */}
        <div className="space-y-6 lg:col-span-5">
          {/* Tasks */}
          <div className={`rounded-2xl border p-5 ${cardBg}`}>
            <h3 className="font-serif text-xl font-medium">
              Tâches en attente
            </h3>
            <form onSubmit={handleAddTask} className="mt-3 flex gap-2">
              <input
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="Ajouter une tâche ou relance..."
                className={`w-full rounded-xl border px-3 py-2 text-xs focus:border-forest focus:outline-none ${subBg}`}
              />
              <button
                type="submit"
                aria-label="Ajouter la tâche"
                className="inline-flex shrink-0 items-center justify-center rounded-xl bg-forest px-3 py-2 text-xs font-semibold text-stone-canvas hover:bg-forest-dark"
              >
                <Plus className="h-4 w-4" />
              </button>
            </form>

            <ul className="mt-4 space-y-2">
              {tasks.map((task) => (
                <li
                  key={task.id}
                  className={`flex items-start gap-2.5 rounded-xl border p-3 text-xs ${subBg}`}
                >
                  <button
                    type="button"
                    onClick={() => onToggleTask(task.id)}
                    aria-label={
                      task.completed
                        ? "Marquer comme non terminée"
                        : "Marquer comme terminée"
                    }
                    className="mt-0.5 shrink-0 text-forest"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <Circle className="h-4 w-4 opacity-50" />
                    )}
                  </button>
                  <div className="min-w-0 flex-1">
                    <p
                      className={`leading-snug ${
                        task.completed ? "line-through opacity-55" : "font-medium"
                      }`}
                    >
                      {task.title}
                    </p>
                    <div className="mt-1 flex items-center gap-2 text-[10px] opacity-65">
                      <span className="font-mono">{task.dueDate}</span>
                      {task.priority === "haute" && !task.completed && (
                        <span className="rounded-full bg-terracotta-soft px-1.5 py-0.5 font-semibold text-terracotta">
                          Prioritaire
                        </span>
                      )}
                      {task.patientId && (
                        <button
                          type="button"
                          onClick={() => onOpenPatient(task.patientId!)}
                          className="font-semibold text-forest hover:underline"
                        >
                          Ouvrir fiche
                        </button>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Patients to recontact / medical follow-up */}
          <div className={`rounded-2xl border p-5 ${cardBg}`}>
            <h3 className="font-serif text-xl font-medium">
              Patients à recontacter / vigilance
            </h3>
            <div className="mt-4 space-y-2.5">
              {followUpPatients.map((p) => (
                <div
                  key={p.id}
                  className={`flex items-center justify-between gap-3 rounded-xl border p-3 text-xs ${subBg}`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 font-semibold">
                      <span>
                        {p.firstName} {p.lastName}
                      </span>
                      {p.redFlags.length > 0 && (
                        <AlertTriangle className="h-3.5 w-3.5 text-terracotta" />
                      )}
                    </div>
                    <p className="mt-0.5 truncate opacity-70">
                      {p.followUpStatus === "oriente_medecin"
                        ? "Orienté médecin traitant — retour à vérifier"
                        : `Contrôle post-séance · ${p.phone}`}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenPatient(p.id)}
                    className="shrink-0 rounded-full border border-forest/30 px-3 py-1 text-[11px] font-semibold text-forest hover:bg-forest-soft"
                  >
                    Voir
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
