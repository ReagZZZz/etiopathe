import Image from "next/image";
import { Check } from "lucide-react";
import { METHOD_STEPS } from "@/data/site-content";
import { PRACTITIONER } from "@/config/practitioner";

export function MethodSteps() {
  return (
    <section
      id="methode"
      aria-labelledby="methode-title"
      className="scroll-mt-20 border-b border-stone-border/70 bg-stone-surface py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.16em] text-terracotta uppercase">
              Déroulé d&apos;une consultation
            </p>
            <h2
              id="methode-title"
              className="mt-2 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl"
            >
              Une méthode rigoureuse en 3 étapes
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              De l&apos;analyse causale jusqu&apos;au geste manuel et au suivi post-séance,
              chaque rendez-vous dure environ 45 minutes dans le calme et la clarté.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-stone-border bg-stone-muted">
              <Image
                src="/images/consultation.jpg"
                alt={`Examen manuel cervical doux lors d'une séance d'étiopathie au cabinet de ${PRACTITIONER.fullName}`}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {METHOD_STEPS.map((step) => (
            <li
              key={step.number}
              className="flex flex-col justify-between rounded-2xl border border-stone-border bg-stone-canvas p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between border-b border-stone-border pb-4">
                  <span className="font-mono text-2xl font-medium text-forest">
                    {step.number}
                  </span>
                  <span className="rounded-full bg-stone-surface px-3 py-1 text-xs font-medium text-ink-muted border border-stone-border">
                    {step.duration}
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-xl font-medium text-ink">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {step.description}
                </p>
              </div>

              <ul className="mt-6 space-y-2.5 border-t border-stone-border pt-5">
                {step.keyPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-xs leading-relaxed text-ink"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-terracotta"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
