"use client";

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  Quote,
  ShieldCheck,
  Star,
} from "lucide-react";
import { PATIENT_REVIEWS } from "@/data/site-content";
import { PRACTITIONER } from "@/config/practitioner";

export function CredibilityAndReviews() {
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((i) => (i === 0 ? PATIENT_REVIEWS.length - 1 : i - 1));
  const next = () =>
    setIndex((i) => (i === PATIENT_REVIEWS.length - 1 ? 0 : i + 1));

  const visibleReviews = [
    PATIENT_REVIEWS[index],
    PATIENT_REVIEWS[(index + 1) % PATIENT_REVIEWS.length],
  ];

  return (
    <section
      aria-labelledby="credibility-title"
      className="border-b border-stone-border/70 bg-stone-surface py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-terracotta uppercase">
              Confiance &amp; Transparence
            </p>
            <h2
              id="credibility-title"
              className="mt-2 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl"
            >
              Retours de patients &amp; garanties professionnelles
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Avis précédent"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-border bg-stone-canvas text-ink transition-colors hover:border-forest hover:text-forest"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Avis suivant"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-border bg-stone-canvas text-ink transition-colors hover:border-forest hover:text-forest"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Sober Reviews Carousel */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-stone-border bg-stone-canvas p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div
                    className="flex items-center gap-0.5 text-terracotta"
                    aria-label={`Note ${review.rating} sur 5`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-terracotta text-terracotta"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <Quote
                    className="h-5 w-5 text-linen"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink sm:text-base">
                  « {review.text} »
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-stone-border pt-4 text-xs">
                <div>
                  <span className="font-semibold text-ink">{review.author}</span>
                  <span className="mx-1.5 text-stone-border">·</span>
                  <span className="text-ink-muted">{review.context}</span>
                </div>
                <span className="text-ink-muted">{review.date}</span>
              </div>
            </article>
          ))}
        </div>

        {/* Indicator dots */}
        <div className="mt-5 flex justify-center gap-2">
          {PATIENT_REVIEWS.map((r, i) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Afficher l'avis ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-7 bg-forest" : "w-2 bg-stone-border hover:bg-linen"
              }`}
            />
          ))}
        </div>

        {/* Credentials + Mutuelle Reimbursement */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-stone-border bg-stone-canvas p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-forest-soft text-forest">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-serif text-xl font-medium text-ink">
                  Registre National des Étiopathes (RNE)
                </h3>
                <p className="text-xs text-ink-muted">
                  Inscription vérifiable · {PRACTITIONER.rneNumber}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              Le titre d&apos;étiopathe issu des quatre Facultés Libres d&apos;Étiopathie
              (Paris, Rennes, Lyon, Toulouse) sanctionne six années de formation
              clinique et anatomique. L&apos;inscription au RNE garantit le respect d&apos;un
              code de déontologie strict et une assurance responsabilité civile
              professionnelle à jour.
            </p>
          </div>

          <div className="rounded-2xl border border-forest/20 bg-forest-soft/50 p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-forest text-stone-canvas">
                <FileCheck2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-serif text-xl font-medium text-ink">
                  Remboursement par votre mutuelle
                </h3>
                <p className="text-xs text-forest">
                  Note d&apos;honoraires conforme délivrée en fin de séance
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ink">
              Les séances d&apos;étiopathie ne sont{" "}
              <strong>pas remboursées par la Sécurité sociale</strong>. En revanche,
              de nombreuses complémentaires santé (Alan, Harmonie Mutuelle, MGEN, AXA,
              SwissLife, MAIF, Malakoff Humanis…) remboursent tout ou partie de vos
              séances sur présentation de la{" "}
              <strong>note d&apos;honoraires acquittée</strong> remise au cabinet.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
