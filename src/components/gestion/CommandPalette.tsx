"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  Calendar,
  FileText,
  LayoutDashboard,
  MessageSquare,
  Moon,
  Search,
  Sparkles,
  Sun,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import type { Patient } from "@/types/practice";

export type GestionTab =
  | "dashboard"
  | "patients"
  | "agenda"
  | "billing"
  | "automations"
  | "copilot";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  patients: Patient[];
  darkMode: boolean;
  onToggleDark: () => void;
  onNavigate: (tab: GestionTab) => void;
  onSelectPatient: (patientId: string) => void;
  onQuickNewPatient: () => void;
  onQuickNewAppointment: () => void;
}

export function CommandPalette(props: CommandPaletteProps) {
  if (!props.open) return null;
  return <CommandPaletteDialog {...props} />;
}

function CommandPaletteDialog({
  onClose,
  patients,
  darkMode,
  onToggleDark,
  onNavigate,
  onSelectPatient,
  onQuickNewPatient,
  onQuickNewAppointment,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const filteredPatients = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return patients;
    return patients.filter((p) =>
      `${p.firstName} ${p.lastName} ${p.primarySphere} ${p.profession} ${p.redFlags.join(" ")}`
        .toLowerCase()
        .includes(q)
    );
  }, [patients, query]);

  const navActions: {
    id: string;
    label: string;
    hint: string;
    icon: typeof LayoutDashboard;
    run: () => void;
  }[] = [
    {
      id: "nav-dashboard",
      label: "Aller à Ma journée",
      hint: "Tableau de bord",
      icon: LayoutDashboard,
      run: () => onNavigate("dashboard"),
    },
    {
      id: "nav-patients",
      label: "Ouvrir Dossiers patients",
      hint: "CRM & Analyse causale",
      icon: Users,
      run: () => onNavigate("patients"),
    },
    {
      id: "nav-agenda",
      label: "Ouvrir l'Agenda",
      hint: "Vue jour / semaine",
      icon: Calendar,
      run: () => onNavigate("agenda"),
    },
    {
      id: "nav-billing",
      label: "Ouvrir Facturation & Notes d'honoraires",
      hint: "PDF mutuelle & CSV",
      icon: FileText,
      run: () => onNavigate("billing"),
    },
    {
      id: "nav-automations",
      label: "Modèles post-séance & Rappels",
      hint: "Automatisations",
      icon: MessageSquare,
      run: () => onNavigate("automations"),
    },
    {
      id: "nav-copilot",
      label: "Ouvrir Copilote IA (v5.0)",
      hint: "Synthèse & Courrier médecin",
      icon: Sparkles,
      run: () => onNavigate("copilot"),
    },
    {
      id: "act-new-patient",
      label: "Créer un nouveau dossier patient",
      hint: "Action rapide",
      icon: UserPlus,
      run: onQuickNewPatient,
    },
    {
      id: "act-new-rdv",
      label: "Planifier un nouveau rendez-vous",
      hint: "Action rapide",
      icon: Calendar,
      run: onQuickNewAppointment,
    },
    {
      id: "act-theme",
      label: darkMode ? "Passer en mode clair" : "Passer en mode sombre",
      hint: "Apparence",
      icon: darkMode ? Sun : Moon,
      run: onToggleDark,
    },
  ].filter((a) =>
    !query.trim()
      ? true
      : `${a.label} ${a.hint}`.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-16 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Barre de commande rapide"
      onClick={onClose}
    >
      <div
        className={`w-full max-w-xl overflow-hidden rounded-2xl border shadow-2xl ${
          darkMode
            ? "border-neutral-700 bg-neutral-900 text-neutral-100"
            : "border-stone-border bg-stone-surface text-ink"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={`flex items-center gap-3 border-b px-4 py-3.5 ${
            darkMode ? "border-neutral-800" : "border-stone-border"
          }`}
        >
          <Search className="h-4 w-4 text-forest" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un patient, un motif, une action..."
            className="w-full bg-transparent text-sm focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la palette de commande"
            className="rounded-md p-1 opacity-70 hover:opacity-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-3 space-y-4">
          {filteredPatients.length > 0 && (
            <div>
              <p className="px-2 pb-1.5 text-[11px] font-semibold tracking-wider uppercase opacity-60">
                Patients ({filteredPatients.length})
              </p>
              <div className="space-y-1">
                {filteredPatients.map((p) => {
                  const last = p.sessions[p.sessions.length - 1];
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        onSelectPatient(p.id);
                        onClose();
                      }}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                        darkMode
                          ? "hover:bg-neutral-800"
                          : "hover:bg-forest-soft/60"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 font-semibold">
                          <span>
                            {p.firstName} {p.lastName}
                          </span>
                          {p.redFlags.length > 0 && (
                            <AlertTriangle
                              className="h-3.5 w-3.5 text-terracotta"
                              aria-label="Drapeau rouge"
                            />
                          )}
                        </div>
                        <p className="truncate text-xs opacity-70">
                          {last?.reason ?? p.profession}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-xs opacity-70">
                        {last ? `EVA ${last.eva}/10` : "Nouveau"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {navActions.length > 0 && (
            <div>
              <p className="px-2 pb-1.5 text-[11px] font-semibold tracking-wider uppercase opacity-60">
                Actions &amp; Navigation
              </p>
              <div className="space-y-1">
                {navActions.map((act) => {
                  const Icon = act.icon;
                  return (
                    <button
                      key={act.id}
                      type="button"
                      onClick={() => {
                        act.run();
                        onClose();
                      }}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                        darkMode
                          ? "hover:bg-neutral-800"
                          : "hover:bg-stone-muted"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="h-4 w-4 text-forest" />
                        <span>{act.label}</span>
                      </span>
                      <span className="text-xs opacity-60">{act.hint}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {filteredPatients.length === 0 && navActions.length === 0 && (
            <p className="py-6 text-center text-xs opacity-60">
              Aucun résultat pour « {query} ».
            </p>
          )}
        </div>

        <div
          className={`flex items-center justify-between border-t px-4 py-2 text-[11px] opacity-65 ${
            darkMode ? "border-neutral-800" : "border-stone-border"
          }`}
        >
          <span>Échap pour fermer</span>
          <span className="font-mono">⌘K / Ctrl+K</span>
        </div>
      </div>
    </div>
  );
}
