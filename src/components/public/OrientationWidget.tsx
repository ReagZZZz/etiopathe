"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Compass, RotateCcw } from "lucide-react";
import { ORIENTATION_CHOICES } from "@/data/site-content";
import type { SphereId } from "@/types/practice";

export interface OrientationSelection {
  sphere: SphereId;
  profile: string;
  reason: string;
}

interface OrientationWidgetProps {
  onSelectForBooking: (selection: OrientationSelection) => void;
}

export function OrientationWidget({ onSelectForBooking }: OrientationWidgetProps) {
  const [selectedZoneId, setSelectedZoneId] = useState<string | null>(null);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);

  const selectedZone = ORIENTATION_CHOICES.find((z) => z.id === selectedZoneId) ?? null;
  const selectedOption =
    selectedZone?.options.find((o) => o.id === selectedOptionId) ?? null;

  const handleBookClick = () => {
    if (!selectedOption) return;
    onSelectForBooking({
      sphere: selectedOption.sphere,
      profile: selectedOption.profile,
      reason: selectedOption.label,
    });
    const el = document.getElementById("rendez-vous");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      aria-labelledby="orientation-title"
      className="border-b border-stone-border/70 bg-stone-surface py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-stone-border bg-stone-canvas p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-stone-border pb-6 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-forest uppercase">
                <Compass className="h-4 w-4 text-terracotta" aria-hidden="true" />
                <span>Orientation rapide en 2 clics</span>
              </div>
              <h2
                id="orientation-title"
                className="mt-2 font-serif text-2xl font-normal tracking-tight text-ink sm:text-3xl"
              >
                Où ressentez-vous une gêne ?
              </h2>
              <p className="mt-1.5 text-sm text-ink-muted">
                Sélectionnez une zone ou un profil pour identifier immédiatement la sphère
                étiopathique concernée et le motif de rendez-vous adapté.
              </p>
            </div>
            {(selectedZoneId || selectedOptionId) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedZoneId(null);
                  setSelectedOptionId(null);
                }}
                className="inline-flex items-center gap-1.5 self-start rounded-full border border-stone-border bg-stone-surface px-3.5 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-ink sm:self-auto"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Recommencer
              </button>
            )}
          </div>

          {/* Step 1 */}
          <div className="mt-6">
            <p className="mb-3 text-xs font-semibold tracking-wider text-ink-muted uppercase">
              Étape 1 · Choisissez la zone ou la situation
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {ORIENTATION_CHOICES.map((zone) => {
                const isActive = zone.id === selectedZoneId;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => {
                      setSelectedZoneId(zone.id);
                      setSelectedOptionId(null);
                    }}
                    aria-pressed={isActive}
                    className={`group rounded-xl border p-4 text-left transition-all ${
                      isActive
                        ? "border-forest bg-forest text-stone-canvas shadow-sm"
                        : "border-stone-border bg-stone-surface text-ink hover:border-forest/40 hover:bg-forest-soft/40"
                    }`}
                  >
                    <div className="text-sm font-semibold">{zone.zoneLabel}</div>
                    <div
                      className={`mt-1 text-xs ${
                        isActive ? "text-stone-canvas/80" : "text-ink-muted"
                      }`}
                    >
                      {zone.zoneHint}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2 */}
          {selectedZone && (
            <div className="mt-7 border-t border-stone-border pt-6">
              <p className="mb-3 text-xs font-semibold tracking-wider text-ink-muted uppercase">
                Étape 2 · Précisez votre motif principal
              </p>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {selectedZone.options.map((opt) => {
                  const isSelected = opt.id === selectedOptionId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedOptionId(opt.id)}
                      aria-pressed={isSelected}
                      className={`flex items-start justify-between gap-3 rounded-xl border p-4 text-left transition-all ${
                        isSelected
                          ? "border-terracotta bg-terracotta-soft/70 text-ink"
                          : "border-stone-border bg-stone-surface text-ink hover:border-forest/40"
                      }`}
                    >
                      <span className="text-sm font-medium leading-snug">
                        {opt.label}
                      </span>
                      <CheckCircle2
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          isSelected ? "text-terracotta" : "text-stone-border"
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Result */}
          {selectedOption && (
            <div
              role="region"
              aria-live="polite"
              className="mt-7 rounded-xl border border-forest/25 bg-forest-soft/70 p-5 sm:p-6"
            >
              <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold tracking-wider text-forest uppercase">
                    Orientation recommandée · {selectedOption.recommendedConsultation}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink">
                    {selectedOption.causalInsight}
                  </p>
                  <p className="mt-2.5 text-xs font-medium text-ink-muted">
                    Durée estimée :{" "}
                    <span className="font-mono text-ink">
                      {selectedOption.estimatedDuration}
                    </span>{" "}
                    · Tarif indicatif :{" "}
                    <span className="font-mono text-ink">
                      {selectedOption.estimatedFee}
                    </span>{" "}
                    (sans ordonnance)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleBookClick}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-stone-canvas shadow-sm transition-all hover:bg-forest-dark"
                >
                  <span>Réserver ce motif</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
