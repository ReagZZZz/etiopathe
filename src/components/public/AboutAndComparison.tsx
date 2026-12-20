import Image from "next/image";
import { Award, BookOpen, ShieldCheck } from "lucide-react";
import { PRACTITIONER } from "@/config/practitioner";
import { DISCIPLINE_COMPARISON } from "@/data/site-content";

export function AboutAndComparison() {
  return (
    <section
      id="etiopathie"
      aria-labelledby="etiopathie-title"
      className="scroll-mt-20 border-b border-stone-border/70 bg-stone-canvas py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Portrait + Credentials */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-stone-border bg-stone-surface shadow-sm">
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src="/images/praticienne.jpg"
                  alt={`Portrait de ${PRACTITIONER.fullName}, ${PRACTITIONER.title} à ${PRACTITIONER.city}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="space-y-3 p-6">
                <div>
                  <h3 className="font-serif text-xl font-medium text-ink">
                    {PRACTITIONER.fullName}
                  </h3>
                  <p className="text-sm text-forest font-medium">
                    {PRACTITIONER.title} · {PRACTITIONER.city}
                  </p>
                </div>
                <ul className="space-y-2 border-t border-stone-border pt-3 text-xs text-ink-muted">
                  <li className="flex items-start gap-2">
                    <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-terracotta" />
                    <span>
                      Diplômée de la {PRACTITIONER.faculty} ({PRACTITIONER.studyYears} années d&apos;études, promo {PRACTITIONER.graduationYear})
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" />
                    <span>
                      Inscrite au Registre National des Étiopathes ({PRACTITIONER.rneNumber})
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" />
                    <span>
                      Formation continue en pédiatrie manuelle et accompagnement périnatal
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Editorial explanation */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.16em] text-terracotta uppercase">
              À propos &amp; Approche
            </p>
            <h2
              id="etiopathie-title"
              className="mt-2 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl"
            >
              Qu&apos;est-ce que l&apos;étiopathie ?
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-muted">
              <p>
                Du grec <em className="font-serif text-ink">aïtia</em> (la cause) et{" "}
                <em className="font-serif text-ink">pathos</em> (la souffrance),
                l&apos;étiopathie est une thérapie manuelle mécaniste fondée sur une
                analyse précise de l&apos;anatomie et de la physiologie humaine.
              </p>
              <p>
                Face à une douleur ou un trouble fonctionnel récidivant, le symptôme
                n&apos;est pas la maladie : il est l&apos;alerte visible d&apos;une cause
                mécanique parfois située à distance. Mon rôle consiste à remonter cette{" "}
                <strong className="font-semibold text-ink">chaîne causale</strong> avec
                rigueur, puis à appliquer un geste manuel précis, doux et adapté pour
                permettre au corps de retrouver durablement son fonctionnement normal.
              </p>
              <p>
                Parce que l&apos;étiopathie connaît précisément ses limites, elle
                s&apos;inscrit en complémentarité respectueuse avec la médecine
                conventionnelle : dès qu&apos;un signe clinique nécessite un diagnostic
                médical, une imagerie ou un traitement médicamenteux, je vous réoriente
                immédiatement vers votre médecin traitant.
              </p>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-stone-border bg-stone-surface p-4">
                <p className="font-serif text-2xl text-forest">6 ans</p>
                <p className="mt-1 text-xs text-ink-muted">
                  d&apos;études supérieures en anatomie, physiologie et clinique
                </p>
              </div>
              <div className="rounded-xl border border-stone-border bg-stone-surface p-4">
                <p className="font-serif text-2xl text-forest">100 %</p>
                <p className="mt-1 text-xs text-ink-muted">
                  manuel, sans médicament et adapté à chaque âge
                </p>
              </div>
              <div className="rounded-xl border border-stone-border bg-stone-surface p-4">
                <p className="font-serif text-2xl text-forest">1 à 4</p>
                <p className="mt-1 text-xs text-ink-muted">
                  séances en moyenne pour lever un trouble fonctionnel
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Respectful Discipline Comparison */}
        <div className="mt-16 rounded-2xl border border-stone-border bg-stone-surface p-6 sm:p-8">
          <div className="max-w-3xl">
            <h3 className="font-serif text-2xl font-normal text-ink">
              Étiopathie, ostéopathie et kinésithérapie : quelles différences ?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Ces trois disciplines manuelles sont distinctes et souvent complémentaires.
              Voici des repères objectifs pour vous aider à choisir l&apos;interlocuteur
              le plus adapté à votre besoin.
            </p>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-stone-border text-xs uppercase tracking-wider text-ink-muted">
                  <th className="py-3.5 pr-4 font-semibold">Critère</th>
                  <th className="rounded-t-lg bg-forest-soft/70 px-4 py-3.5 font-semibold text-forest">
                    Étiopathie
                  </th>
                  <th className="px-4 py-3.5 font-semibold text-ink">Ostéopathie</th>
                  <th className="px-4 py-3.5 font-semibold text-ink">Kinésithérapie</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-border">
                {DISCIPLINE_COMPARISON.map((row) => (
                  <tr key={row.criterion} className="align-top">
                    <th
                      scope="row"
                      className="w-40 py-4 pr-4 font-semibold text-ink"
                    >
                      {row.criterion}
                    </th>
                    <td className="bg-forest-soft/35 px-4 py-4 text-ink leading-relaxed">
                      {row.etiopathie}
                    </td>
                    <td className="px-4 py-4 text-ink-muted leading-relaxed">
                      {row.osteopathie}
                    </td>
                    <td className="px-4 py-4 text-ink-muted leading-relaxed">
                      {row.kinesitherapie}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
