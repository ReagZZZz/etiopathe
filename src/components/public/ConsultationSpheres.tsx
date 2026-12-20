"use client";

import { useState } from "react";
import {
  Activity,
  Baby,
  Check,
  Ear,
  HeartHandshake,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { CONSULTATION_SPHERES } from "@/data/site-content";
import type { SphereId } from "@/types/practice";
import type { OrientationSelection } from "./OrientationWidget";

const SPHERE_ICONS: Record<SphereId, typeof Activity> = {
  vertebrale: Activity,
  digestive: Sparkles,
  orl: Ear,
  gyneco: HeartHandshake,
  nourrisson: Baby,
};

interface ConsultationSpheresProps {
  onSelectForBooking: (selection: OrientationSelection) => void;
}

export function ConsultationSpheres({
  onSelectForBooking,
}: ConsultationSpheresProps) {
  const [activeId, setActiveId] = useState<SphereId>("vertebrale");
  const activeSphere =
    CONSULTATION_SPHERES.find((s) => s.id === activeId) ??
    CONSULTATION_SPHERES[0];

  const handleBookSphere = () => {
    onSelectForBooking({
      sphere: activeSphere.id,
      profile: activeSphere.id === "nourrisson" ? "Nourrisson / Enfant" : "Adulte",
      reason: `${activeSphere.title} — ${activeSphere.symptoms[0]}`,
    });
    const el = document.getElementById("rendez-vous");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="motifs"
      aria-labelledby="motifs-title"
      className="scroll-mt-20 border-b border-stone-border/70 bg-stone-canvas py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-terracotta uppercase">
            Champs d&apos;application
          </p>
          <h2
            id="motifs-title"
            className="mt-2 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl"
          >
            Pour quoi consulter un étiopathe ?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            L&apos;étiopathie intervient sur de nombreux troubles fonctionnels
            d&apos;origine mécanique, à tout âge de la vie. Sélectionnez une sphère
            pour découvrir les motifs pris en charge au cabinet.
          </p>
        </div>

        {/* Interactive Sphere Selector Cards */}
        <div
          role="tablist"
          aria-label="Sphères de consultation en étiopathie"
          className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5"
        >
          {CONSULTATION_SPHERES.map((sphere) => {
            const Icon = SPHERE_ICONS[sphere.id];
            const isSelected = sphere.id === activeId;
            return (
              <button
                key={sphere.id}
                role="tab"
                type="button"
                id={`tab-${sphere.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${sphere.id}`}
                onClick={() => setActiveId(sphere.id)}
                className={`flex flex-col items-start rounded-xl border p-4 text-left transition-all ${
                  isSelected
                    ? "border-forest bg-forest text-stone-canvas shadow-sm"
                    : "border-stone-border bg-stone-surface text-ink hover:border-forest/40 hover:bg-stone-muted/70"
                }`}
              >
                <span
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-lg ${
                    isSelected
                      ? "bg-stone-canvas/15 text-stone-canvas"
                      : "bg-forest-soft text-forest"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="mt-3 text-sm font-semibold leading-snug">
                  {sphere.title}
                </span>
                <span
                  className={`mt-1 text-xs leading-snug ${
                    isSelected ? "text-stone-canvas/75" : "text-ink-muted"
                  }`}
                >
                  {sphere.shortTitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Sphere Detail Panel */}
        <div
          role="tabpanel"
          id={`panel-${activeSphere.id}`}
          aria-labelledby={`tab-${activeSphere.id}`}
          className="mt-6 rounded-2xl border border-stone-border bg-stone-surface p-6 shadow-sm sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wider text-forest uppercase">
                {activeSphere.tagline}
              </p>
              <h3 className="mt-2 font-serif text-2xl font-normal text-ink sm:text-3xl">
                Sphère {activeSphere.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {activeSphere.summary}
              </p>

              <div className="mt-6 rounded-xl border border-stone-border bg-stone-canvas p-5">
                <h4 className="text-xs font-semibold tracking-wider text-terracotta uppercase">
                  Raisonnement causal étiopathique
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-ink">
                  {activeSphere.causalExplanation}
                </p>
              </div>

              <div className="mt-5 text-sm text-ink-muted">
                <span className="font-semibold text-ink">Approche manuelle : </span>
                {activeSphere.manualApproach}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-stone-border bg-stone-canvas/70 p-6 lg:col-span-5">
              <div>
                <h4 className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
                  Motifs fréquents au cabinet
                </h4>
                <ul className="mt-4 space-y-3">
                  {activeSphere.symptoms.map((symptom) => (
                    <li
                      key={symptom}
                      className="flex items-start gap-2.5 text-sm text-ink"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                        aria-hidden="true"
                      />
                      <span>{symptom}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 border-t border-stone-border pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                  <span>{activeSphere.recommendedTariff}</span>
                  <span className="font-medium text-forest">
                    {activeSphere.averageSessions}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleBookSphere}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-stone-canvas transition-colors hover:bg-forest-dark"
                >
                  <span>Consulter pour cette sphère</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
