"use client";

import { useState } from "react";
import { Check, Copy, Mail, MessageSquare, Send } from "lucide-react";
import type { MessageTemplate, Patient } from "@/types/practice";

interface AutomationsViewProps {
  templates: MessageTemplate[];
  patients: Patient[];
  darkMode: boolean;
}

export function AutomationsView({
  templates,
  patients,
  darkMode,
}: AutomationsViewProps) {
  const [selectedTemplateId, setSelectedTemplateId] = useState(
    templates[0]?.id ?? ""
  );
  const [selectedPatientId, setSelectedPatientId] = useState(
    patients[0]?.id ?? ""
  );
  const [copied, setCopied] = useState(false);
  const [sentLog, setSentLog] = useState<
    { id: string; to: string; channel: string; title: string; time: string }[]
  >([]);

  const template =
    templates.find((t) => t.id === selectedTemplateId) ?? templates[0];
  const patient =
    patients.find((p) => p.id === selectedPatientId) ?? patients[0];

  const latestSession = patient?.sessions[patient.sessions.length - 1];

  const renderPreview = (raw: string): string => {
    if (!patient) return raw;
    return raw
      .replaceAll("{{prenom}}", patient.firstName)
      .replaceAll(
        "{{date}}",
        latestSession?.date ?? new Date().toISOString().slice(0, 10)
      )
      .replaceAll(
        "{{conseils}}",
        latestSession?.conseilsPostSeance ||
          "Repos relatif 48h et hydratation régulière."
      );
  };

  const renderedBody = template ? renderPreview(template.body) : "";
  const renderedSubject = template?.subject
    ? renderPreview(template.subject)
    : undefined;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        renderedSubject ? `${renderedSubject}\n\n${renderedBody}` : renderedBody
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore
    }
  };

  const handleSimulateSend = () => {
    if (!patient || !template) return;
    setSentLog((prev) => [
      {
        id: `log-${Date.now()}`,
        to: `${patient.firstName} ${patient.lastName} (${
          template.channel === "SMS" ? patient.phone : patient.email
        })`,
        channel: template.channel,
        title: template.title,
        time: new Intl.DateTimeFormat("fr-FR", {
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date()),
      },
      ...prev,
    ]);
  };

  const cardBg = darkMode
    ? "border-neutral-800 bg-neutral-900 text-neutral-100"
    : "border-stone-border bg-stone-surface text-ink";
  const subBg = darkMode
    ? "border-neutral-800 bg-neutral-950/70 text-neutral-100"
    : "border-stone-border bg-stone-canvas text-ink";

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold tracking-wider text-terracotta uppercase">
          Automatisations &amp; Suivi patient
        </p>
        <h2 className="mt-1 font-serif text-2xl font-normal sm:text-3xl">
          Modèles post-séance &amp; rappels de rendez-vous
        </h2>
        <p className="mt-1 text-xs opacity-75">
          Messages personnalisés automatiquement à partir du dossier patient et des
          conseils de sa dernière séance.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Template list */}
        <div className={`rounded-2xl border p-4 space-y-2 lg:col-span-5 ${cardBg}`}>
          <p className="px-1 text-xs font-semibold uppercase tracking-wider opacity-65">
            Modèles disponibles ({templates.length})
          </p>
          {templates.map((tpl) => {
            const isActive = tpl.id === template?.id;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => setSelectedTemplateId(tpl.id)}
                className={`w-full rounded-xl border p-3.5 text-left transition-colors ${
                  isActive
                    ? "border-forest bg-forest text-stone-canvas"
                    : `${subBg} hover:border-forest/40`
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold">{tpl.title}</span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      isActive
                        ? "bg-stone-canvas/15 text-stone-canvas"
                        : "bg-forest-soft text-forest"
                    }`}
                  >
                    {tpl.channel === "Email" ? (
                      <Mail className="h-3 w-3" />
                    ) : (
                      <MessageSquare className="h-3 w-3" />
                    )}
                    {tpl.channel}
                  </span>
                </div>
              </button>
            );
          })}

          {sentLog.length > 0 && (
            <div className="mt-4 border-t border-current/10 pt-4">
              <p className="px-1 text-[11px] font-semibold uppercase tracking-wider opacity-65">
                Envois simulés de la session
              </p>
              <ul className="mt-2 space-y-1.5 text-[11px]">
                {sentLog.map((item) => (
                  <li
                    key={item.id}
                    className={`rounded-lg border p-2.5 ${subBg}`}
                  >
                    <span className="font-mono text-forest">{item.time}</span> ·{" "}
                    <strong>{item.channel}</strong> → {item.to}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Dynamic Preview */}
        <div className={`rounded-2xl border p-5 space-y-4 lg:col-span-7 ${cardBg}`}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-current/10 pb-4">
            <div className="flex items-center gap-2 text-xs">
              <label htmlFor="tpl-patient" className="font-semibold">
                Patient cible :
              </label>
              <select
                id="tpl-patient"
                value={patient?.id ?? ""}
                onChange={(e) => setSelectedPatientId(e.target.value)}
                className={`rounded-xl border px-3 py-1.5 text-xs ${subBg}`}
              >
                {patients.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.firstName} {p.lastName}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold hover:border-forest ${subBg}`}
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
                onClick={handleSimulateSend}
                className="inline-flex items-center gap-1.5 rounded-full bg-forest px-4 py-1.5 text-xs font-semibold text-stone-canvas hover:bg-forest-dark"
              >
                <Send className="h-3.5 w-3.5" />
                Envoyer ({template?.channel})
              </button>
            </div>
          </div>

          {renderedSubject && (
            <div className={`rounded-xl border px-3.5 py-2 text-xs ${subBg}`}>
              <span className="font-semibold opacity-65">Objet : </span>
              <span>{renderedSubject}</span>
            </div>
          )}

          <div
            className={`whitespace-pre-line rounded-xl border p-4 text-xs leading-relaxed ${subBg}`}
          >
            {renderedBody}
          </div>
        </div>
      </div>
    </div>
  );
}
