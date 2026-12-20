"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  Calendar,
  CheckCircle2,
  ExternalLink,
  FileText,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Moon,
  RotateCcw,
  Search,
  Sparkles,
  Sun,
  Users,
} from "lucide-react";
import { PRACTITIONER } from "@/config/practitioner";
import {
  loadPracticeState,
  nextInvoiceNumber,
  resetPracticeState,
  savePracticeState,
} from "@/lib/practice-store";
import type { StructuredSessionDraft } from "@/lib/copilot-engine";
import type {
  Appointment,
  AppointmentStatus,
  BookingRequest,
  Invoice,
  Patient,
  PracticeState,
  SessionRecord,
} from "@/types/practice";
import { GestionLogin } from "./GestionLogin";
import { CommandPalette, type GestionTab } from "./CommandPalette";
import { DashboardView } from "./DashboardView";
import { PatientsView } from "./PatientsView";
import { AgendaView } from "./AgendaView";
import { BillingView } from "./BillingView";
import { AutomationsView } from "./AutomationsView";
import { CopilotPanel } from "./CopilotPanel";

const AUTH_SESSION_KEY = "etiopathe_gestion_auth_v1";
const emptySubscribe = () => () => {};

export function GestionApp() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!isClient) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-stone-canvas text-xs text-ink-muted">
        Chargement de l&apos;espace praticien…
      </div>
    );
  }

  return <GestionAppClient />;
}

function GestionAppClient() {
  const [authenticated, setAuthenticated] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(AUTH_SESSION_KEY) === "1";
    } catch {
      return false;
    }
  });
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState<GestionTab>("dashboard");
  const [state, setState] = useState<PracticeState>(() => loadPracticeState());
  const [selectedPatientId, setSelectedPatientId] = useState<string>(
    () => state.patients[0]?.id ?? ""
  );
  const [copilotPatientId, setCopilotPatientId] = useState<string>(
    () => state.patients[0]?.id ?? ""
  );
  const [copilotMode, setCopilotMode] = useState<"session" | "referral">("session");
  const [previewInvoiceId, setPreviewInvoiceId] = useState<string | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [externalNewPatientOpen, setExternalNewPatientOpen] = useState(false);
  const [externalNewAppointmentOpen, setExternalNewAppointmentOpen] =
    useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Keyboard shortcut Cmd+K / Ctrl+K
  useEffect(() => {
    if (!authenticated) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [authenticated]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const commitState = (updater: (prev: PracticeState) => PracticeState) => {
    setState((prev) => savePracticeState(updater(prev)));
  };

  const handleLogin = () => {
    setAuthenticated(true);
    try {
      window.sessionStorage.setItem(AUTH_SESSION_KEY, "1");
    } catch {
      // Ignore
    }
  };

  const handleLogout = () => {
    setAuthenticated(false);
    try {
      window.sessionStorage.removeItem(AUTH_SESSION_KEY);
    } catch {
      // Ignore
    }
  };

  if (!authenticated) {
    return <GestionLogin onAuthenticated={handleLogin} />;
  }

  const savedTimeLabel = new Intl.DateTimeFormat("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(state.lastSavedAt));

  // Handlers
  const openPatient = (patientId: string) => {
    setSelectedPatientId(patientId);
    setActiveTab("patients");
  };

  const updatePatient = (updated: Patient) => {
    commitState((prev) => ({
      ...prev,
      patients: prev.patients.map((p) => (p.id === updated.id ? updated : p)),
    }));
  };

  const createPatient = (created: Patient) => {
    commitState((prev) => ({
      ...prev,
      patients: [created, ...prev.patients],
    }));
    showToast(`Dossier de ${created.firstName} ${created.lastName} créé`);
  };

  const updateAppointmentStatus = (id: string, status: AppointmentStatus) => {
    commitState((prev) => ({
      ...prev,
      appointments: prev.appointments.map((a) =>
        a.id === id ? { ...a, status } : a
      ),
    }));
  };

  const addAppointment = (apt: Appointment) => {
    commitState((prev) => ({
      ...prev,
      appointments: [apt, ...prev.appointments],
    }));
    showToast(`Rendez-vous ajouté pour ${apt.patientName}`);
  };

  const createInvoiceFromAppointment = (apt: Appointment) => {
    const p = state.patients.find((x) => x.id === apt.patientId);
    const inv: Invoice = {
      id: `inv-${Date.now()}`,
      number: nextInvoiceNumber(state.invoices),
      date: apt.date,
      patientId: apt.patientId,
      patientName: apt.patientName,
      patientAddress:
        p?.address ?? `${PRACTITIONER.postalCode} ${PRACTITIONER.city}`,
      serviceLabel: `Consultation d'étiopathie — ${apt.consultationType}`,
      amount: apt.fee,
      paymentMethod: "cb",
      paid: true,
    };
    commitState((prev) => ({
      ...prev,
      invoices: [inv, ...prev.invoices],
    }));
    setPreviewInvoiceId(inv.id);
    setActiveTab("billing");
    showToast(`Note d'honoraires ${inv.number} générée`);
  };

  const createInvoiceForSession = (patient: Patient, session: SessionRecord) => {
    const inv: Invoice = {
      id: `inv-${Date.now()}`,
      number: nextInvoiceNumber(state.invoices),
      date: session.date,
      patientId: patient.id,
      patientName: `${patient.firstName} ${patient.lastName}`,
      patientAddress:
        patient.address || `${PRACTITIONER.postalCode} ${PRACTITIONER.city}`,
      serviceLabel: `Consultation d'étiopathie — ${session.reason.slice(0, 48)}`,
      amount: session.fee || 60,
      paymentMethod: "cb",
      paid: true,
      sessionId: session.id,
    };
    commitState((prev) => ({
      ...prev,
      invoices: [inv, ...prev.invoices],
    }));
    setPreviewInvoiceId(inv.id);
    setActiveTab("billing");
    showToast(`Note d'honoraires ${inv.number} prête à imprimer`);
  };

  const toggleTask = (taskId: string) => {
    commitState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      ),
    }));
  };

  const addTask = (title: string) => {
    commitState((prev) => ({
      ...prev,
      tasks: [
        {
          id: `tsk-${Date.now()}`,
          title,
          dueDate: new Date().toISOString().slice(0, 10),
          priority: "normale",
          completed: false,
          category: "admin",
        },
        ...prev.tasks,
      ],
    }));
  };

  const convertBookingRequest = (req: BookingRequest) => {
    const parts = req.fullName.trim().split(/\s+/);
    const firstName = parts[0] || req.fullName;
    const lastName = parts.slice(1).join(" ") || "Patient";
    const todayIso = new Date().toISOString().slice(0, 10);
    const newPatId = `pat-${Date.now()}`;

    const newPatient: Patient = {
      id: newPatId,
      firstName,
      lastName,
      birthDate: "1990-01-01",
      gender: "F",
      phone: req.phone,
      email: req.email,
      address: `${PRACTITIONER.postalCode} ${PRACTITIONER.city}`,
      profession: "",
      activity: "",
      gpName: "",
      mutuelle: "",
      primarySphere: req.sphere,
      medicalHistory: [],
      surgicalHistory: [],
      currentTreatments: [],
      redFlags: [],
      followUpStatus: "en_cours",
      consentGiven: true,
      createdAt: todayIso,
      sessions: [
        {
          id: `ses-${Date.now()}`,
          date: todayIso,
          reason: req.reason,
          chronology: req.message || "Demande reçue via le site web du cabinet.",
          eva: 5,
          causalChain: {
            primaryCause: "",
            intermediateMechanism: "",
            symptom: req.reason,
          },
          anatomicalZones: [],
          bilanCausal: "",
          manipulations: "",
          conseilsPostSeance: "",
          reevaluationPrevue: "À définir lors de la première séance.",
          durationMinutes: 45,
          fee: req.sphere === "nourrisson" ? 50 : 60,
        },
      ],
    };

    const newApt: Appointment = {
      id: `apt-${Date.now()}`,
      patientId: newPatId,
      patientName: req.fullName,
      date: todayIso,
      startTime: "17:30",
      durationMinutes: 45,
      consultationType:
        req.sphere === "nourrisson" ? "Nourrisson / Enfant" : "Adulte",
      sphere: req.sphere,
      reason: req.reason,
      status: "confirmed",
      fee: req.sphere === "nourrisson" ? 50 : 60,
    };

    commitState((prev) => ({
      ...prev,
      patients: [newPatient, ...prev.patients],
      appointments: [...prev.appointments, newApt],
      bookingRequests: prev.bookingRequests.map((r) =>
        r.id === req.id ? { ...r, status: "traite" } : r
      ),
    }));
    showToast(`${req.fullName} ajouté(e) à l'agenda et aux dossiers patients`);
  };

  const applyCopilotDraft = (
    patientId: string,
    draft: StructuredSessionDraft
  ) => {
    const p = state.patients.find((x) => x.id === patientId);
    if (!p || p.sessions.length === 0) return;
    const lastIdx = p.sessions.length - 1;
    const updatedSessions = p.sessions.map((s, idx) =>
      idx === lastIdx
        ? {
            ...s,
            eva: draft.evaSuggested ?? s.eva,
            causalChain: {
              primaryCause: draft.primaryCause,
              intermediateMechanism: draft.intermediateMechanism,
              symptom: draft.symptom,
            },
            bilanCausal: draft.bilanCausal,
            manipulations: draft.manipulations,
            conseilsPostSeance: draft.conseilsPostSeance,
            reevaluationPrevue: draft.reevaluationPrevue,
          }
        : s
    );
    updatePatient({ ...p, sessions: updatedSessions });
    showToast(`Brouillon inséré dans la fiche de ${p.firstName} ${p.lastName}`);
  };

  const navItems: {
    id: GestionTab;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: number;
  }[] = [
    {
      id: "dashboard",
      label: "Ma journée",
      icon: LayoutDashboard,
      badge: state.bookingRequests.filter((r) => r.status === "nouveau").length,
    },
    { id: "patients", label: "Dossiers patients", icon: Users },
    { id: "agenda", label: "Agenda", icon: Calendar },
    { id: "billing", label: "Facturation", icon: FileText },
    { id: "automations", label: "Automatisations", icon: MessageSquare },
    { id: "copilot", label: "Copilote IA", icon: Sparkles },
  ];

  return (
    <div
      className={`min-h-screen transition-colors ${
        darkMode
          ? "bg-neutral-950 text-neutral-100"
          : "bg-stone-canvas text-ink"
      }`}
    >
      {/* Top Bar */}
      <header
        className={`no-print sticky top-0 z-30 border-b backdrop-blur-md ${
          darkMode
            ? "border-neutral-800 bg-neutral-950/90"
            : "border-stone-border bg-stone-surface/90"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest font-serif text-sm font-medium text-stone-canvas">
              CM
            </span>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold leading-tight">
                Cabinet {PRACTITIONER.fullName}
              </p>
              <p className="text-[11px] opacity-65">
                Espace Praticien · Web App 5.0
              </p>
            </div>
          </div>

          {/* Cmd+K Search Button */}
          <button
            type="button"
            onClick={() => setCmdOpen(true)}
            className={`flex max-w-sm flex-1 items-center justify-between gap-3 rounded-full border px-4 py-2 text-xs transition-colors ${
              darkMode
                ? "border-neutral-700 bg-neutral-900 text-neutral-300 hover:border-forest"
                : "border-stone-border bg-stone-canvas text-ink-muted hover:border-forest/50"
            }`}
          >
            <span className="flex items-center gap-2 truncate">
              <Search className="h-3.5 w-3.5 text-forest" />
              <span className="truncate">
                Aller à un patient ou une action…
              </span>
            </span>
            <kbd className="hidden rounded border border-current/20 px-1.5 py-0.5 font-mono text-[10px] sm:inline">
              ⌘K
            </kbd>
          </button>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <span
              className="hidden items-center gap-1.5 font-mono text-[11px] text-forest lg:inline-flex"
              title="Sauvegarde automatique locale active"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Enregistré {savedTimeLabel}
            </span>

            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-label={
                darkMode ? "Activer le mode clair" : "Activer le mode sombre"
              }
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                darkMode
                  ? "border-neutral-700 bg-neutral-900 text-neutral-200 hover:border-forest"
                  : "border-stone-border bg-stone-canvas text-ink hover:border-forest"
              }`}
            >
              {darkMode ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                const fresh = resetPracticeState();
                setState(fresh);
                setSelectedPatientId(fresh.patients[0]?.id ?? "");
                showToast("Données de démonstration réinitialisées");
              }}
              title="Réinitialiser les données démo"
              aria-label="Réinitialiser les données de démonstration"
              className={`hidden h-9 w-9 items-center justify-center rounded-full border transition-colors sm:inline-flex ${
                darkMode
                  ? "border-neutral-700 bg-neutral-900 text-neutral-300 hover:border-terracotta"
                  : "border-stone-border bg-stone-canvas text-ink-muted hover:border-terracotta hover:text-ink"
              }`}
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>

            <Link
              href="/"
              className={`hidden items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium md:inline-flex ${
                darkMode
                  ? "border-neutral-700 hover:border-forest"
                  : "border-stone-border hover:border-forest"
              }`}
            >
              <span>Site public</span>
              <ExternalLink className="h-3 w-3" />
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              aria-label="Verrouiller l'espace praticien"
              title="Verrouiller la session"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-terracotta/30 text-terracotta hover:bg-terracotta-soft"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs Bar */}
        <nav
          aria-label="Modules de gestion du cabinet"
          className={`border-t ${
            darkMode ? "border-neutral-800" : "border-stone-border/70"
          }`}
        >
          <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 py-2 sm:px-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    isActive
                      ? "bg-forest text-stone-canvas"
                      : darkMode
                      ? "text-neutral-300 hover:bg-neutral-800"
                      : "text-ink-muted hover:bg-stone-muted hover:text-ink"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                  {item.badge ? (
                    <span className="rounded-full bg-terracotta px-1.5 py-0.5 font-mono text-[10px] text-white">
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-8">
        {activeTab === "dashboard" && (
          <DashboardView
            patients={state.patients}
            appointments={state.appointments}
            invoices={state.invoices}
            tasks={state.tasks}
            bookingRequests={state.bookingRequests}
            darkMode={darkMode}
            onOpenPatient={openPatient}
            onUpdateAppointmentStatus={updateAppointmentStatus}
            onCreateInvoiceFromAppointment={createInvoiceFromAppointment}
            onToggleTask={toggleTask}
            onAddTask={addTask}
            onConvertBookingRequest={convertBookingRequest}
          />
        )}

        {activeTab === "patients" && (
          <PatientsView
            patients={state.patients}
            selectedPatientId={selectedPatientId}
            darkMode={darkMode}
            externalNewPatientOpen={externalNewPatientOpen}
            onExternalNewPatientClose={() => setExternalNewPatientOpen(false)}
            onSelectPatient={setSelectedPatientId}
            onUpdatePatient={updatePatient}
            onCreatePatient={createPatient}
            onOpenCopilotForPatient={(pid, mode) => {
              setCopilotPatientId(pid);
              setCopilotMode(mode);
              setActiveTab("copilot");
            }}
            onCreateInvoiceForSession={createInvoiceForSession}
          />
        )}

        {activeTab === "agenda" && (
          <AgendaView
            appointments={state.appointments}
            patients={state.patients}
            darkMode={darkMode}
            externalCreateOpen={externalNewAppointmentOpen}
            onExternalCreateClose={() => setExternalNewAppointmentOpen(false)}
            onAddAppointment={addAppointment}
            onUpdateStatus={updateAppointmentStatus}
            onOpenPatient={openPatient}
            onCreateInvoice={createInvoiceFromAppointment}
          />
        )}

        {activeTab === "billing" && (
          <BillingView
            invoices={state.invoices}
            patients={state.patients}
            darkMode={darkMode}
            initialPreviewInvoiceId={previewInvoiceId}
            onAddInvoice={(inv) =>
              commitState((prev) => ({
                ...prev,
                invoices: [inv, ...prev.invoices],
              }))
            }
            onUpdateInvoice={(inv) =>
              commitState((prev) => ({
                ...prev,
                invoices: prev.invoices.map((x) => (x.id === inv.id ? inv : x)),
              }))
            }
          />
        )}

        {activeTab === "automations" && (
          <AutomationsView
            templates={state.templates}
            patients={state.patients}
            darkMode={darkMode}
          />
        )}

        {activeTab === "copilot" && (
          <CopilotPanel
            patients={state.patients}
            initialPatientId={copilotPatientId || selectedPatientId}
            initialMode={copilotMode}
            darkMode={darkMode}
            onApplyDraftToLatestSession={applyCopilotDraft}
          />
        )}
      </main>

      {/* Command Palette */}
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        patients={state.patients}
        darkMode={darkMode}
        onToggleDark={() => setDarkMode((d) => !d)}
        onNavigate={setActiveTab}
        onSelectPatient={openPatient}
        onQuickNewPatient={() => {
          setActiveTab("patients");
          setExternalNewPatientOpen(true);
        }}
        onQuickNewAppointment={() => {
          setActiveTab("agenda");
          setExternalNewAppointmentOpen(true);
        }}
      />

      {/* Toast Feedback */}
      {toast && (
        <div
          role="status"
          className="no-print fixed right-5 bottom-5 z-50 rounded-full bg-forest px-5 py-2.5 text-xs font-semibold text-stone-canvas shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
