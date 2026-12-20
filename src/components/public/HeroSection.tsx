import Image from "next/image";
import { ArrowDownRight, Calendar, MapPin, ShieldCheck, Clock } from "lucide-react";
import { PRACTITIONER } from "@/config/practitioner";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden border-b border-stone-border/70 bg-stone-canvas"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-24">
        <div className="lg:col-span-6">
          <p className="mb-4 text-xs font-semibold tracking-[0.16em] text-terracotta uppercase">
            Cabinet d&apos;étiopathie · {PRACTITIONER.city} ({PRACTITIONER.postalCode})
          </p>

          <h1
            id="hero-title"
            className="font-serif text-4xl leading-[1.12] font-normal tracking-tight text-ink sm:text-5xl lg:text-[3.35rem]"
          >
            Identifier la cause mécanique, soulager durablement.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Cabinet d&apos;étiopathie à{" "}
            <strong className="font-semibold text-ink">{PRACTITIONER.city}</strong> —
            Thérapie manuelle mécaniste et causale pour{" "}
            <span className="text-ink">
              nourrissons, enfants, adultes, femmes enceintes, sportifs et seniors
            </span>
            . Des gestes précis, doux et sans médicament pour traiter l&apos;origine de
            vos troubles plutôt que d&apos;en masquer les symptômes.
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href="#rendez-vous"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-forest px-7 py-3.5 text-sm font-semibold text-stone-canvas shadow-sm transition-all hover:bg-forest-dark active:scale-[0.99]"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Prendre rendez-vous</span>
            </a>
            <a
              href="#etiopathie"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-stone-border bg-stone-surface px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-forest/40 hover:bg-stone-muted"
            >
              <span>Comprendre l&apos;étiopathie</span>
              <ArrowDownRight className="h-4 w-4 text-forest" aria-hidden="true" />
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-1 gap-4 border-t border-stone-border pt-7 sm:grid-cols-3">
            <div className="flex items-start gap-2.5">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs font-semibold text-ink">Membre du RNE</dt>
                <dd className="text-xs text-ink-muted">
                  6 ans d&apos;études · Faculté de Rennes
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock
                className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs font-semibold text-ink">Séances ~45 min</dt>
                <dd className="text-xs text-ink-muted">
                  Sans ordonnance · Remboursement mutuelles
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs font-semibold text-ink">
                  {PRACTITIONER.neighborhood}
                </dt>
                <dd className="text-xs text-ink-muted">
                  Rez-de-chaussée · Accès PMR
                </dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-2xl border border-stone-border bg-stone-muted shadow-[0_24px_60px_-28px_rgba(28,35,33,0.22)]">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/images/cabinet-hero.jpg"
                alt={`Salle de consultation lumineuse du cabinet d'étiopathie de ${PRACTITIONER.fullName} à ${PRACTITIONER.city}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-border bg-stone-surface/95 px-5 py-3.5 text-xs text-ink-muted">
              <span className="font-medium text-ink">
                {PRACTITIONER.addressLine1}, {PRACTITIONER.postalCode}{" "}
                {PRACTITIONER.city}
              </span>
              <span>Lun–Ven 8h30–19h30 · Sam 9h–13h</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
