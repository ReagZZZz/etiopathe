import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { PRACTITIONER } from "@/config/practitioner";

export const metadata: Metadata = {
  title: "Politique de confidentialité & Données de santé",
  description: `Politique RGPD, protection des données de santé et exigences HDS du cabinet d'étiopathie de ${PRACTITIONER.fullName} à ${PRACTITIONER.city}.`,
};

export default function ConfidentialitePage() {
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
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-forest uppercase">
              <ShieldCheck className="h-4 w-4" />
              <span>RGPD &amp; Données de santé</span>
            </div>
            <h1 className="mt-2 font-serif text-3xl font-normal text-ink sm:text-4xl">
              Politique de confidentialité
            </h1>
          </header>

          <section className="space-y-2 text-sm leading-relaxed text-ink-muted">
            <h2 className="font-serif text-xl font-medium text-ink">
              1. Responsable du traitement
            </h2>
            <p>
              Le responsable du traitement des données personnelles collectées sur ce
              site et au cabinet est{" "}
              <strong className="text-ink">{PRACTITIONER.fullName}</strong>,{" "}
              {PRACTITIONER.title}, joignable à{" "}
              <a
                href={`mailto:${PRACTITIONER.email}`}
                className="text-forest underline"
              >
                {PRACTITIONER.email}
              </a>{" "}
              ou par courrier au {PRACTITIONER.fullAddress}.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-ink-muted">
            <h2 className="font-serif text-xl font-medium text-ink">
              2. Finalités et bases légales
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong className="text-ink">Prise de rendez-vous &amp; contact :</strong>{" "}
                nom, prénom, téléphone, e-mail et créneau souhaité (base légale :
                consentement et mesures précontractuelles).
              </li>
              <li>
                <strong className="text-ink">Suivi étiopathique au cabinet :</strong>{" "}
                anamnèse, antécédents, évolution de la gêne et notes de suivi
                recueillis avec le consentement explicite du patient (article 9.2.a du
                RGPD).
              </li>
              <li>
                <strong className="text-ink">Facturation et comptabilité :</strong>{" "}
                émission des notes d&apos;honoraires pour votre mutuelle et obligations
                fiscales légales.
              </li>
            </ul>
          </section>

          <section className="space-y-2 rounded-xl border border-forest/20 bg-forest-soft/50 p-5 text-sm leading-relaxed text-ink">
            <h2 className="font-serif text-xl font-medium text-forest">
              3. Hébergement HDS &amp; confidentialité des dossiers patients
            </h2>
            <p>
              Conformément à l&apos;article L.1111-8 du Code de la santé publique, toute
              mise en production de l&apos;outil de suivi patient (
              <code className="font-mono text-xs">/gestion</code>) avec des données
              réelles de patients doit obligatoirement reposer sur un{" "}
              <strong>Hébergeur certifié Données de Santé (HDS)</strong> situé en
              France ou dans l&apos;Espace économique européen. La version de
              démonstration présente dans cette application utilise exclusivement des
              données fictives stockées localement dans votre navigateur.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-ink-muted">
            <h2 className="font-serif text-xl font-medium text-ink">
              4. Durées de conservation et vos droits
            </h2>
            <p>
              Les demandes de contact non suivies de rendez-vous sont supprimées sous
              12 mois. Les justificatifs comptables (notes d&apos;honoraires) sont
              conservés 10 ans conformément au Code de commerce. Les fiches de suivi
              sont conservées pendant la durée de la relation de soin puis archivées
              conformément aux recommandations de la CNIL.
            </p>
            <p>
              Vous disposez d&apos;un droit d&apos;accès, de rectification,
              d&apos;effacement, de limitation et de portabilité de vos données, ainsi
              que du droit d&apos;introduire une réclamation auprès de la{" "}
              <strong className="text-ink">CNIL</strong> (www.cnil.fr).
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
