import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PRACTITIONER } from "@/config/practitioner";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: `Mentions légales du cabinet d'étiopathie de ${PRACTITIONER.fullName} à ${PRACTITIONER.city}.`,
};

export default function MentionsLegalesPage() {
  return (
    <div className="min-h-screen bg-stone-canvas py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-forest hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour au site du cabinet
        </Link>

        <article className="mt-8 rounded-2xl border border-stone-border bg-stone-surface p-6 sm:p-10 space-y-8">
          <header className="border-b border-stone-border pb-6">
            <p className="text-xs font-semibold tracking-wider text-terracotta uppercase">
              Informations réglementaires
            </p>
            <h1 className="mt-2 font-serif text-3xl font-normal text-ink sm:text-4xl">
              Mentions légales
            </h1>
          </header>

          <section className="space-y-2 text-sm leading-relaxed text-ink-muted">
            <h2 className="font-serif text-xl font-medium text-ink">
              1. Éditeur du site
            </h2>
            <p>
              Le présent site est édité par{" "}
              <strong className="text-ink">{PRACTITIONER.fullName}</strong>,{" "}
              {PRACTITIONER.title}, exerçant en profession libérale au :
            </p>
            <p className="text-ink font-medium">
              {PRACTITIONER.fullAddress}
              <br />
              Téléphone : {PRACTITIONER.phoneDisplay} · E-mail : {PRACTITIONER.email}
            </p>
            <p>
              SIRET : {PRACTITIONER.siret} · Code APE : {PRACTITIONER.apeCode}
              <br />
              Diplôme : {PRACTITIONER.faculty} · Inscrite au Registre National des
              Étiopathes ({PRACTITIONER.rneNumber}).
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-ink-muted">
            <h2 className="font-serif text-xl font-medium text-ink">
              2. Hébergement &amp; données de santé (HDS)
            </h2>
            <p>
              Le site vitrine public est hébergé dans l&apos;Union européenne
              conformément aux exigences du RGPD. En environnement de production,
              l&apos;espace métier de gestion des dossiers patients (
              <code className="font-mono text-xs text-ink">/gestion</code>) requiert
              impérativement un hébergement certifié{" "}
              <strong className="text-ink">
                Hébergeur de Données de Santé (HDS — article L.1111-8 du Code de la
                santé publique)
              </strong>{" "}
              avec chiffrement en transit et au repos et authentification forte (2FA).
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-ink-muted">
            <h2 className="font-serif text-xl font-medium text-ink">
              3. Nature des informations &amp; responsabilité médicale
            </h2>
            <p>
              Les contenus éditoriaux présentés sur ce site ont une vocation purement
              informative sur la pratique de l&apos;étiopathie. Ils ne constituent en
              aucun cas un diagnostic médical, une prescription ou un substitut à une
              consultation auprès d&apos;un médecin. En cas d&apos;urgence médicale,
              contactez immédiatement le <strong className="text-ink">15 (SAMU)</strong>{" "}
              ou le <strong className="text-ink">112</strong>.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-ink-muted">
            <h2 className="font-serif text-xl font-medium text-ink">
              4. Propriété intellectuelle &amp; Médiation
            </h2>
            <p>
              L&apos;ensemble des textes, éléments graphiques et structure du site
              sont la propriété exclusive du cabinet. Toute reproduction non autorisée
              est interdite. Conformément aux articles L.616-1 et R.616-1 du Code de
              la consommation, le patient peut recourir gratuitement à un dispositif de
              médiation de la consommation en cas de litige non résolu à l&apos;amiable.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
