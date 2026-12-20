"use client";

import { useState } from "react";
import type { AnatomicalZoneEntry, AnatomicalZoneId } from "@/types/practice";

interface ZoneMeta {
  id: AnatomicalZoneId;
  label: string;
  short: string;
  x: number;
  y: number;
  r: number;
  view: "anterior" | "posterior" | "both";
}

export const ANATOMICAL_ZONES: ZoneMeta[] = [
  { id: "crane_orl", label: "Crâne / Sphère ORL", short: "ORL", x: 100, y: 30, r: 16, view: "both" },
  { id: "cervical", label: "Rachis cervical (C0–C7)", short: "Cervical", x: 100, y: 60, r: 13, view: "posterior" },
  { id: "epaules", label: "Épaules / Ceinture scapulaire", short: "Épaules", x: 64, y: 80, r: 14, view: "both" },
  { id: "thoracique", label: "Rachis thoracique / Côtes (T1–T12)", short: "Thoracique", x: 100, y: 102, r: 17, view: "posterior" },
  { id: "digestif", label: "Diaphragme / Sphère digestive", short: "Digestif", x: 100, y: 124, r: 19, view: "anterior" },
  { id: "lombaire", label: "Rachis lombaire (L1–L5)", short: "Lombaire", x: 100, y: 146, r: 16, view: "posterior" },
  { id: "bassin", label: "Bassin / Sacrum / Sacro-iliaques", short: "Bassin", x: 100, y: 174, r: 18, view: "both" },
  { id: "membres_sup", label: "Membres supérieurs (coude, poignet)", short: "M. Sup.", x: 46, y: 138, r: 13, view: "both" },
  { id: "membres_inf", label: "Membres inférieurs (genou, cheville)", short: "M. Inf.", x: 82, y: 244, r: 16, view: "both" },
];

interface AnatomicalMapProps {
  zones: AnatomicalZoneEntry[];
  onChange: (nextZones: AnatomicalZoneEntry[]) => void;
  darkMode?: boolean;
}

export function AnatomicalMap({
  zones,
  onChange,
  darkMode = false,
}: AnatomicalMapProps) {
  const [view, setView] = useState<"posterior" | "anterior">("posterior");
  const [editingZoneId, setEditingZoneId] = useState<AnatomicalZoneId | null>(null);

  const getEntry = (id: AnatomicalZoneId) => zones.find((z) => z.zoneId === id);

  const toggleZone = (id: AnatomicalZoneId) => {
    const existing = getEntry(id);
    if (!existing) {
      onChange([...zones, { zoneId: id, status: "restriction", note: "" }]);
      setEditingZoneId(id);
      return;
    }
    if (existing.status === "restriction") {
      onChange(
        zones.map((z) => (z.zoneId === id ? { ...z, status: "both" } : z))
      );
      setEditingZoneId(id);
      return;
    }
    if (existing.status === "both") {
      onChange(
        zones.map((z) => (z.zoneId === id ? { ...z, status: "treated" } : z))
      );
      setEditingZoneId(id);
      return;
    }
    // treated -> remove
    onChange(zones.filter((z) => z.zoneId !== id));
    if (editingZoneId === id) setEditingZoneId(null);
  };

  const updateZoneNote = (id: AnatomicalZoneId, note: string) => {
    onChange(zones.map((z) => (z.zoneId === id ? { ...z, note } : z)));
  };

  const statusColor = (status?: AnatomicalZoneEntry["status"]) => {
    if (status === "restriction") return "#B66A4B";
    if (status === "treated") return "#1F4238";
    if (status === "both") return "#7B4B3A";
    return darkMode ? "#3f4744" : "#D6D1C7";
  };

  const statusLabel = (status: AnatomicalZoneEntry["status"]) => {
    if (status === "restriction") return "Restriction mécanique";
    if (status === "treated") return "Geste effectué / normalisé";
    return "Restriction + Geste effectué";
  };

  return (
    <div
      className={`rounded-xl border p-4 ${
        darkMode
          ? "border-neutral-800 bg-neutral-900/80"
          : "border-stone-border bg-stone-canvas/80"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4
            className={`text-xs font-semibold uppercase tracking-wider ${
              darkMode ? "text-neutral-200" : "text-ink"
            }`}
          >
            Cartographie anatomique interactive
          </h4>
          <p
            className={`text-[11px] ${
              darkMode ? "text-neutral-400" : "text-ink-muted"
            }`}
          >
            Cliquez sur une zone : Restriction → Restriction + Geste → Normalisé → Effacer
          </p>
        </div>

        <div
          className={`inline-flex rounded-full border p-0.5 text-[11px] font-medium ${
            darkMode
              ? "border-neutral-700 bg-neutral-800"
              : "border-stone-border bg-stone-surface"
          }`}
        >
          <button
            type="button"
            onClick={() => setView("posterior")}
            className={`rounded-full px-3 py-1 transition-colors ${
              view === "posterior"
                ? "bg-forest text-stone-canvas"
                : darkMode
                ? "text-neutral-300"
                : "text-ink-muted"
            }`}
          >
            Vue postérieure
          </button>
          <button
            type="button"
            onClick={() => setView("anterior")}
            className={`rounded-full px-3 py-1 transition-colors ${
              view === "anterior"
                ? "bg-forest text-stone-canvas"
                : darkMode
                ? "text-neutral-300"
                : "text-ink-muted"
            }`}
          >
            Vue antérieure
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12">
        {/* SVG Silhouette */}
        <div className="flex flex-col items-center justify-center md:col-span-5">
          <svg
            viewBox="0 0 200 310"
            className="h-64 w-auto select-none"
            role="img"
            aria-label={`Schéma anatomique interactif — ${
              view === "posterior" ? "vue postérieure" : "vue antérieure"
            }`}
          >
            {/* Clean anatomical silhouette */}
            <g
              fill={darkMode ? "#262c29" : "#EBE7DF"}
              stroke={darkMode ? "#4b5551" : "#BFB8AC"}
              strokeWidth="1.5"
            >
              {/* Head */}
              <ellipse cx="100" cy="30" rx="18" ry="22" />
              {/* Neck */}
              <rect x="91" y="50" width="18" height="16" rx="6" />
              {/* Torso */}
              <path d="M64 72 C64 66 136 66 136 72 L129 156 C128 168 126 178 122 186 L78 186 C74 178 72 168 71 156 Z" />
              {/* Left Arm */}
              <path d="M62 74 L46 136 L40 176 L51 178 L60 138 L71 86 Z" />
              {/* Right Arm */}
              <path d="M138 74 L154 136 L160 176 L149 178 L140 138 L129 86 Z" />
              {/* Left Leg */}
              <path d="M78 186 L74 252 L72 296 L87 296 L94 248 L98 188 Z" />
              {/* Right Leg */}
              <path d="M122 186 L126 252 L128 296 L113 296 L106 248 L102 188 Z" />
            </g>

            {/* Spine indicator on posterior view */}
            {view === "posterior" && (
              <line
                x1="100"
                y1="56"
                x2="100"
                y2="176"
                stroke={darkMode ? "#5d6964" : "#A69E92"}
                strokeWidth="2"
                strokeDasharray="3 4"
              />
            )}

            {/* Clickable interactive zones */}
            {ANATOMICAL_ZONES.filter(
              (z) => z.view === "both" || z.view === view
            ).map((zone) => {
              const entry = getEntry(zone.id);
              const active = Boolean(entry);
              const fill = statusColor(entry?.status);
              return (
                <g
                  key={zone.id}
                  onClick={() => toggleZone(zone.id)}
                  className="cursor-pointer transition-opacity hover:opacity-90"
                  role="button"
                  tabIndex={0}
                  aria-label={`${zone.label}${
                    entry ? ` — ${statusLabel(entry.status)}` : " — non marquée"
                  }`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleZone(zone.id);
                    }
                  }}
                >
                  {active && (
                    <circle
                      cx={zone.x}
                      cy={zone.y}
                      r={zone.r + 4}
                      fill={fill}
                      fillOpacity="0.22"
                    />
                  )}
                  <circle
                    cx={zone.x}
                    cy={zone.y}
                    r={zone.r}
                    fill={fill}
                    fillOpacity={active ? "0.9" : "0.55"}
                    stroke={
                      entry?.status === "both"
                        ? "#1F4238"
                        : darkMode
                        ? "#171717"
                        : "#FFFFFF"
                    }
                    strokeWidth={entry?.status === "both" ? "2.5" : "1.5"}
                  />
                  <text
                    x={zone.x}
                    y={zone.y + 3}
                    textAnchor="middle"
                    fontSize="7.5"
                    fontWeight="600"
                    fill={active ? "#FFFFFF" : darkMode ? "#e5e7eb" : "#1C2321"}
                  >
                    {zone.short}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="mt-2 flex flex-wrap justify-center gap-3 text-[10px]">
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-terracotta" />
              Restriction
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-[#7B4B3A] ring-1 ring-forest" />
              Restriction + Geste
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-forest" />
              Normalisé
            </span>
          </div>
        </div>

        {/* Zone Quick Select & Notes */}
        <div className="space-y-3 md:col-span-7">
          <div className="flex flex-wrap gap-1.5">
            {ANATOMICAL_ZONES.map((z) => {
              const entry = getEntry(z.id);
              return (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => toggleZone(z.id)}
                  className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    entry?.status === "restriction"
                      ? "border-terracotta bg-terracotta text-white"
                      : entry?.status === "both"
                      ? "border-forest bg-[#7B4B3A] text-white"
                      : entry?.status === "treated"
                      ? "border-forest bg-forest text-white"
                      : darkMode
                      ? "border-neutral-700 bg-neutral-800 text-neutral-300 hover:border-neutral-500"
                      : "border-stone-border bg-stone-surface text-ink-muted hover:border-forest/40 hover:text-ink"
                  }`}
                >
                  {z.short}
                </button>
              );
            })}
          </div>

          <div className="space-y-2">
            {zones.length === 0 ? (
              <p
                className={`rounded-lg border border-dashed p-3 text-xs ${
                  darkMode
                    ? "border-neutral-700 text-neutral-400"
                    : "border-stone-border text-ink-muted"
                }`}
              >
                Cliquez sur une zone du schéma ou un bouton ci-dessus pour localiser une
                restriction mécanique ou un geste effectué.
              </p>
            ) : (
              zones.map((entry) => {
                const meta = ANATOMICAL_ZONES.find((z) => z.id === entry.zoneId);
                return (
                  <div
                    key={entry.zoneId}
                    className={`rounded-lg border p-2.5 text-xs ${
                      darkMode
                        ? "border-neutral-800 bg-neutral-950/60"
                        : "border-stone-border bg-stone-surface"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-semibold ${
                          darkMode ? "text-neutral-100" : "text-ink"
                        }`}
                      >
                        {meta?.label ?? entry.zoneId}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          entry.status === "treated"
                            ? "bg-forest-soft text-forest"
                            : "bg-terracotta-soft text-terracotta"
                        }`}
                      >
                        {statusLabel(entry.status)}
                      </span>
                    </div>
                    <input
                      type="text"
                      value={entry.note ?? ""}
                      onChange={(e) => updateZoneNote(entry.zoneId, e.target.value)}
                      placeholder="Préciser l'étage ou le geste (ex. L5-S1 gauche, C1-C2)..."
                      className={`mt-2 w-full rounded-md border px-2.5 py-1.5 text-xs focus:border-forest focus:outline-none ${
                        darkMode
                          ? "border-neutral-700 bg-neutral-900 text-neutral-100 placeholder:text-neutral-500"
                          : "border-stone-border bg-stone-canvas text-ink placeholder:text-ink-muted/60"
                      }`}
                    />
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
