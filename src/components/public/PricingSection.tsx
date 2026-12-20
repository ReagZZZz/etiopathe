"use client";

import { Check, CreditCard } from "lucide-react";
import { PRICING_TIERS } from "@/data/site-content";
import { PRACTITIONER } from "@/config/practitioner";
import type { OrientationSelection } from "./OrientationWidget";

interface PricingSectionProps {
  onSelectForBooking: (selection: OrientationSelection) => void;
}

export function PricingSection({ onSelectForBooking }: PricingSectionProps) {
  const handleChooseTier = (tierId: string, tierName: string) => {
    onSelectForBooking({
      sphere: tierId === "nourrisson" ? "nourrisson" : "vertebrale",
      profile: tierName,
      reason: `Demande de ${tierName}`,
    });
    const el = document.getElementById("rendez-vous");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="tarifs"
      aria-labelledby="tarifs-title"
      className="scroll-mt-20 border-b border-stone-border/70 bg-stone-canvas py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-terracotta uppercase">
              Honoraires transparents
            </p>
            <h2
              id="tarifs-title"
              className="mt-2 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl"
            >
              Consultations &amp; Tarifs
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              Des honoraires clairs, sans dépassement caché. Chaque consultation inclut
              le bilan causal complet et la remise de votre note d&apos;honoraires pour
              votre mutuelle.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-stone-border bg-stone-surface px-4 py-2 text-xs text-ink-muted">
            <CreditCard className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
            <span>Règlement : {PRACTITIONER.paymentMethods.join(" · ")}</span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`flex flex-col justify-between rounded-2xl border p-6 transition-shadow hover:shadow-md ${
                tier.featured
                  ? "border-forest bg-forest text-stone-canvas"
                  : "border-stone-border bg-stone-surface text-ink"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-xs font-medium ${
                      tier.featured ? "text-stone-canvas/80" : "text-ink-muted"
                    }`}
                  >
                    ~ {tier.duration}
                  </span>
                  {tier.featured && (
                    <span className="rounded-full bg-stone-canvas/15 px-2.5 py-0.5 text-[11px] font-medium text-stone-canvas">
                      Plus fréquent
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-serif text-xl font-medium">
                  {tier.name}
                </h3>
                <p
                  className={`mt-1 text-xs ${
                    tier.featured ? "text-stone-canvas/75" : "text-ink-muted"
                  }`}
                >
                  {tier.audience}
                </p>

                <div className="mt-5 flex items-baseline gap-1">
                  <span className="font-serif text-4xl font-normal">
                    {tier.price} €
                  </span>
                  <span
                    className={`text-xs ${
                      tier.featured ? "text-stone-canvas/75" : "text-ink-muted"
                    }`}
                  >
                    / séance
                  </span>
                </div>

                <p
                  className={`mt-4 text-xs leading-relaxed ${
                    tier.featured ? "text-stone-canvas/85" : "text-ink-muted"
                  }`}
                >
                  {tier.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-current/15 pt-4">
                  {tier.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2 text-xs leading-snug"
                    >
                      <Check
                        className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                          tier.featured ? "text-linen" : "text-forest"
                        }`}
                        aria-hidden="true"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleChooseTier(tier.id, tier.name)}
                className={`mt-6 w-full rounded-full px-4 py-2.5 text-xs font-semibold transition-colors ${
                  tier.featured
                    ? "bg-stone-canvas text-forest hover:bg-stone-muted"
                    : "border border-stone-border bg-stone-canvas text-ink hover:border-forest hover:text-forest"
                }`}
              >
                Choisir ce créneau
              </button>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-ink-muted">
          {PRACTITIONER.tvaNotice} Merci de prévenir au moins 24h à l&apos;avance en cas
          d&apos;empêchement afin de libérer le créneau pour un autre patient.
        </p>
      </div>
    </section>
  );
}
