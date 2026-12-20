"use client";

import type { SessionRecord } from "@/types/practice";

interface EvaChartProps {
  sessions: SessionRecord[];
  activeSessionId?: string;
  onSelectSession?: (sessionId: string) => void;
  darkMode?: boolean;
}

function formatShortDate(iso: string): string {
  const parts = iso.split("-");
  if (parts.length !== 3) return iso;
  return `${parts[2]}/${parts[1]}`;
}

function evaColor(eva: number): string {
  if (eva <= 3) return "#1F4238";
  if (eva <= 6) return "#B08948";
  return "#B66A4B";
}

export function EvaChart({
  sessions,
  activeSessionId,
  onSelectSession,
  darkMode = false,
}: EvaChartProps) {
  const sorted = [...sessions].sort((a, b) => a.date.localeCompare(b.date));

  if (sorted.length === 0) {
    return (
      <div
        className={`rounded-xl border p-4 text-xs ${
          darkMode
            ? "border-neutral-800 bg-neutral-900 text-neutral-400"
            : "border-stone-border bg-stone-canvas text-ink-muted"
        }`}
      >
        Aucune séance enregistrée pour afficher la courbe d&apos;évolution EVA.
      </div>
    );
  }

  const width = 460;
  const height = 165;
  const padLeft = 34;
  const padRight = 24;
  const padTop = 18;
  const padBottom = 30;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const points = sorted.map((s, idx) => {
    const x =
      sorted.length === 1
        ? padLeft + plotW / 2
        : padLeft + (idx / (sorted.length - 1)) * plotW;
    const y = padTop + ((10 - Math.max(0, Math.min(10, s.eva))) / 10) * plotH;
    return { ...s, x, y, index: idx + 1 };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");

  const areaPath =
    points.length > 1
      ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(
          padTop + plotH
        ).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} Z`
      : "";

  const firstEva = sorted[0].eva;
  const latestEva = sorted[sorted.length - 1].eva;
  const delta = latestEva - firstEva;

  return (
    <div
      className={`rounded-xl border p-4 ${
        darkMode
          ? "border-neutral-800 bg-neutral-900/80"
          : "border-stone-border bg-stone-canvas/80"
      }`}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4
            className={`text-xs font-semibold uppercase tracking-wider ${
              darkMode ? "text-neutral-300" : "text-ink"
            }`}
          >
            Évolution de la douleur (EVA 0–10)
          </h4>
          <p
            className={`text-[11px] ${
              darkMode ? "text-neutral-400" : "text-ink-muted"
            }`}
          >
            {sorted.length} séance{sorted.length > 1 ? "s" : ""} enregistrée
            {sorted.length > 1 ? "s" : ""}
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span
            className={`rounded-full px-2.5 py-0.5 font-medium ${
              delta < 0
                ? "bg-forest-soft text-forest"
                : delta > 0
                ? "bg-terracotta-soft text-terracotta"
                : darkMode
                ? "bg-neutral-800 text-neutral-300"
                : "bg-stone-muted text-ink-muted"
            }`}
          >
            {sorted.length > 1
              ? `EVA ${firstEva} → ${latestEva} (${delta > 0 ? "+" : ""}${delta})`
              : `EVA actuelle : ${latestEva}/10`}
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-40 w-full overflow-visible"
        role="img"
        aria-label={`Graphique d'évolution de la douleur EVA de ${firstEva} à ${latestEva} sur 10`}
      >
        <defs>
          <linearGradient id="evaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1F4238" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#1F4238" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {/* Horizontal grid lines */}
        {[0, 2, 5, 8, 10].map((val) => {
          const y = padTop + ((10 - val) / 10) * plotH;
          return (
            <g key={val}>
              <line
                x1={padLeft}
                x2={width - padRight}
                y1={y}
                y2={y}
                stroke={darkMode ? "#2e3532" : "#E4E0D8"}
                strokeDasharray={val === 0 ? undefined : "3 3"}
              />
              <text
                x={padLeft - 8}
                y={y + 3.5}
                textAnchor="end"
                fontSize="10"
                className="font-mono"
                fill={darkMode ? "#9ca3af" : "#505D58"}
              >
                {val}
              </text>
            </g>
          );
        })}

        {/* Area */}
        {areaPath && <path d={areaPath} fill="url(#evaFill)" />}

        {/* Curve */}
        {points.length > 1 && (
          <path
            d={linePath}
            fill="none"
            stroke="#1F4238"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* Session dots */}
        {points.map((p) => {
          const isCurrent = p.id === activeSessionId;
          const color = evaColor(p.eva);
          return (
            <g
              key={p.id}
              onClick={() => onSelectSession?.(p.id)}
              className="cursor-pointer"
            >
              {isCurrent && (
                <circle
                  cx={p.x}
                  cy={p.y}
                  r="10"
                  fill={color}
                  fillOpacity="0.18"
                />
              )}
              <circle
                cx={p.x}
                cy={p.y}
                r={isCurrent ? "6" : "5"}
                fill={color}
                stroke={darkMode ? "#171717" : "#FFFFFF"}
                strokeWidth="2"
              />
              <text
                x={p.x}
                y={p.y - 10}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="600"
                className="font-mono"
                fill={darkMode ? "#f3f4f6" : "#1C2321"}
              >
                {p.eva}
              </text>
              <text
                x={p.x}
                y={height - 8}
                textAnchor="middle"
                fontSize="10"
                className="font-mono"
                fill={darkMode ? "#9ca3af" : "#505D58"}
              >
                S{p.index} · {formatShortDate(p.date)}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
