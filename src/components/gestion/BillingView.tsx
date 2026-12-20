"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Download,
  FilePlus2,
  Printer,
  X,
} from "lucide-react";
import { PRACTITIONER } from "@/config/practitioner";
import { exportInvoicesToCsv, nextInvoiceNumber } from "@/lib/practice-store";
import type { Invoice, Patient, PaymentMethod } from "@/types/practice";

interface BillingViewProps {
  invoices: Invoice[];
  patients: Patient[];
  darkMode: boolean;
  initialPreviewInvoiceId?: string | null;
  onAddInvoice: (invoice: Invoice) => void;
  onUpdateInvoice: (invoice: Invoice) => void;
}

const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  cb: "Carte bancaire",
  cheque: "Chèque",
  especes: "Espèces",
  virement: "Virement",
};

export function BillingView({
  invoices,
  patients,
  darkMode,
  initialPreviewInvoiceId,
  onAddInvoice,
  onUpdateInvoice,
}: BillingViewProps) {
  const [previewInvoiceId, setPreviewInvoiceId] = useState<string | null>(
    initialPreviewInvoiceId ?? invoices[0]?.id ?? null
  );
  const [showNewModal, setShowNewModal] = useState(false);

  // Quick invoice form
  const [patientId, setPatientId] = useState(patients[0]?.id ?? "");
  const [serviceLabel, setServiceLabel] = useState(
    "Consultation d'étiopathie — Adulte"
  );
  const [amount, setAmount] = useState(60);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cb");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  const previewInvoice =
    invoices.find((i) => i.id === previewInvoiceId) ?? invoices[0] ?? null;

  const totals = {
    all: invoices.filter((i) => i.paid).reduce((s, i) => s + i.amount, 0),
    cb: invoices
      .filter((i) => i.paid && i.paymentMethod === "cb")
      .reduce((s, i) => s + i.amount, 0),
    cheque: invoices
      .filter((i) => i.paid && i.paymentMethod === "cheque")
      .reduce((s, i) => s + i.amount, 0),
    especes: invoices
      .filter((i) => i.paid && i.paymentMethod === "especes")
      .reduce((s, i) => s + i.amount, 0),
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const p = patients.find((x) => x.id === patientId);
    if (!p) return;

    const created: Invoice = {
      id: `inv-${Date.now()}`,
      number: nextInvoiceNumber(invoices),
      date,
      patientId: p.id,
      patientName: `${p.firstName} ${p.lastName}`,
      patientAddress: p.address || `${PRACTITIONER.postalCode} ${PRACTITIONER.city}`,
      serviceLabel,
      amount,
      paymentMethod,
      paid: true,
    };

    onAddInvoice(created);
    setPreviewInvoiceId(created.id);
    setShowNewModal(false);
  };

  const cardBg = darkMode
    ? "border-neutral-800 bg-neutral-900 text-neutral-100"
    : "border-stone-border bg-stone-surface text-ink";
  const subBg = darkMode
    ? "border-neutral-800 bg-neutral-950/70 text-neutral-100"
    : "border-stone-border bg-stone-canvas text-ink";

  return (
    <div className="space-y-6">
      {/* Header & Totals (no-print) */}
      <div className="no-print space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-terracotta uppercase">
              Facturation &amp; Comptabilité
            </p>
            <h2 className="mt-1 font-serif text-2xl font-normal sm:text-3xl">
              Notes d&apos;honoraires &amp; Encaissements
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => exportInvoicesToCsv(invoices)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold hover:border-forest ${cardBg}`}
            >
              <Download className="h-3.5 w-3.5 text-forest" />
              Export CSV comptable
            </button>
            <button
              type="button"
              onClick={() => setShowNewModal(true)}
              className="inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2 text-xs font-semibold text-stone-canvas hover:bg-forest-dark"
            >
              <FilePlus2 className="h-3.5 w-3.5" />
              Nouvelle note d&apos;honoraires
            </button>
          </div>
        </div>

        {/* Payment Summary */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className={`rounded-2xl border p-4 ${cardBg}`}>
            <p className="text-xs opacity-65">Total encaissé</p>
            <p className="mt-1 font-serif text-2xl">{totals.all} €</p>
          </div>
          <div className={`rounded-2xl border p-4 ${cardBg}`}>
            <p className="text-xs opacity-65">Carte bancaire</p>
            <p className="mt-1 font-serif text-2xl">{totals.cb} €</p>
          </div>
          <div className={`rounded-2xl border p-4 ${cardBg}`}>
            <p className="text-xs opacity-65">Chèques</p>
            <p className="mt-1 font-serif text-2xl">{totals.cheque} €</p>
          </div>
          <div className={`rounded-2xl border p-4 ${cardBg}`}>
            <p className="text-xs opacity-65">Espèces</p>
            <p className="mt-1 font-serif text-2xl">{totals.especes} €</p>
          </div>
        </div>
      </div>

      {/* Invoices List + Printable A4 Mutuelle Note */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Table */}
        <div className={`no-print rounded-2xl border p-5 xl:col-span-6 ${cardBg}`}>
          <h3 className="font-serif text-lg font-medium">
            Historique des notes ({invoices.length})
          </h3>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[480px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-current/10 text-[11px] uppercase tracking-wider opacity-60">
                  <th className="py-2.5 pr-3">N°</th>
                  <th className="py-2.5 pr-3">Date</th>
                  <th className="py-2.5 pr-3">Patient</th>
                  <th className="py-2.5 pr-3">Règlement</th>
                  <th className="py-2.5 text-right">Montant</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-current/10">
                {invoices.map((inv) => {
                  const isSelected = inv.id === previewInvoice?.id;
                  return (
                    <tr
                      key={inv.id}
                      onClick={() => setPreviewInvoiceId(inv.id)}
                      className={`cursor-pointer transition-colors ${
                        isSelected
                          ? darkMode
                            ? "bg-forest/25"
                            : "bg-forest-soft/70"
                          : darkMode
                          ? "hover:bg-neutral-800/70"
                          : "hover:bg-stone-canvas"
                      }`}
                    >
                      <td className="whitespace-nowrap py-3 pr-3 font-mono font-semibold text-forest">
                        {inv.number}
                      </td>
                      <td className="whitespace-nowrap py-3 pr-3 font-mono opacity-75">
                        {inv.date}
                      </td>
                      <td className="py-3 pr-3 font-medium">
                        {inv.patientName}
                      </td>
                      <td className="py-3 pr-3">
                        <select
                          aria-label={`Mode de règlement ${inv.number}`}
                          value={inv.paymentMethod}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) =>
                            onUpdateInvoice({
                              ...inv,
                              paymentMethod: e.target.value as PaymentMethod,
                            })
                          }
                          className={`rounded-md border px-2 py-1 text-[11px] ${subBg}`}
                        >
                          <option value="cb">CB</option>
                          <option value="cheque">Chèque</option>
                          <option value="especes">Espèces</option>
                          <option value="virement">Virement</option>
                        </select>
                      </td>
                      <td className="whitespace-nowrap py-3 text-right font-mono font-semibold">
                        {inv.amount} €
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Printable Official Mutuelle Invoice Preview */}
        <div className="xl:col-span-6">
          {previewInvoice && (
            <div className="space-y-3">
              <div className="no-print flex items-center justify-between">
                <p className="text-xs font-semibold opacity-75">
                  Aperçu conforme mutuelle (format A4 imprimable / PDF)
                </p>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-full bg-forest px-4 py-2 text-xs font-semibold text-stone-canvas hover:bg-forest-dark"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Imprimer / Enregistrer en PDF
                </button>
              </div>

              {/* Clean White A4 Document (always crisp light background for PDF printing) */}
              <div className="print-only-invoice rounded-2xl border border-stone-border bg-white p-7 text-[#1C2321] shadow-sm sm:p-9">
                <div className="flex items-start justify-between gap-4 border-b border-[#E4E0D8] pb-6">
                  <div>
                    <p className="font-serif text-2xl font-medium text-[#1F4238]">
                      {PRACTITIONER.fullName}
                    </p>
                    <p className="text-xs font-semibold text-[#1C2321]">
                      {PRACTITIONER.title}
                    </p>
                    <p className="mt-1 text-[11px] text-[#505D58]">
                      Diplômée de la {PRACTITIONER.faculty}
                      <br />
                      Registre National des Étiopathes : {PRACTITIONER.rneNumber}
                      <br />
                      SIRET : {PRACTITIONER.siret}
                    </p>
                  </div>
                  <div className="text-right text-[11px] text-[#505D58]">
                    <p className="font-semibold text-[#1C2321]">
                      {PRACTITIONER.addressLine1}
                    </p>
                    <p>
                      {PRACTITIONER.postalCode} {PRACTITIONER.city}
                    </p>
                    <p className="mt-1">Tél. {PRACTITIONER.phoneDisplay}</p>
                    <p>{PRACTITIONER.email}</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold tracking-wider text-[#B66A4B] uppercase">
                      Note d&apos;honoraires acquittée
                    </p>
                    <p className="mt-1 font-mono text-sm font-semibold">
                      N° {previewInvoice.number}
                    </p>
                    <p className="text-xs text-[#505D58]">
                      Établie à {PRACTITIONER.city}, le {previewInvoice.date}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#E4E0D8] bg-[#F8F7F4] p-3.5 text-xs">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#505D58]">
                      Patient(e)
                    </p>
                    <p className="mt-1 font-semibold text-[#1C2321]">
                      {previewInvoice.patientName}
                    </p>
                    <p className="text-[11px] text-[#505D58]">
                      {previewInvoice.patientAddress}
                    </p>
                  </div>
                </div>

                <table className="mt-7 w-full border-collapse text-xs">
                  <thead>
                    <tr className="border-y border-[#1F4238]/25 bg-[#F1EFEA] text-left text-[11px] font-semibold text-[#1F4238]">
                      <th className="px-3 py-2.5">Désignation de l&apos;acte</th>
                      <th className="px-3 py-2.5 text-center">Date</th>
                      <th className="px-3 py-2.5 text-right">Honoraires</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-[#E4E0D8]">
                      <td className="px-3 py-4 font-medium">
                        {previewInvoice.serviceLabel}
                      </td>
                      <td className="px-3 py-4 text-center font-mono text-[#505D58]">
                        {previewInvoice.date}
                      </td>
                      <td className="px-3 py-4 text-right font-mono font-semibold">
                        {previewInvoice.amount.toFixed(2)} €
                      </td>
                    </tr>
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colSpan={2} className="px-3 pt-4 text-right font-semibold">
                        Total net à payer (net de taxe)
                      </td>
                      <td className="px-3 pt-4 text-right font-mono text-base font-bold text-[#1F4238]">
                        {previewInvoice.amount.toFixed(2)} €
                      </td>
                    </tr>
                  </tfoot>
                </table>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#1F4238]/20 bg-[#E9F0EC]/60 p-4 text-xs">
                  <div className="flex items-center gap-2 font-semibold text-[#1F4238]">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>
                      Note acquittée par{" "}
                      {PAYMENT_LABELS[previewInvoice.paymentMethod]} le{" "}
                      {previewInvoice.date}
                    </span>
                  </div>
                  <div className="text-right text-[11px] text-[#505D58]">
                    Cachet &amp; Signature :{" "}
                    <span className="font-serif italic text-sm text-[#1F4238]">
                      {PRACTITIONER.fullName}
                    </span>
                  </div>
                </div>

                <p className="mt-6 border-t border-[#E4E0D8] pt-4 text-[10px] leading-relaxed text-[#505D58]">
                  {PRACTITIONER.tvaNotice} Document destiné à être transmis à votre
                  complémentaire santé (mutuelle) pour la prise en charge selon votre
                  contrat. Membre d&apos;une association de gestion agréée, le règlement
                  des honoraires par chèque ou carte bancaire est accepté.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Create Invoice Modal */}
      {showNewModal && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Émettre une note d'honoraires"
        >
          <div className={`w-full max-w-md rounded-2xl border p-6 shadow-xl ${cardBg}`}>
            <div className="flex items-center justify-between border-b border-current/10 pb-4">
              <h3 className="font-serif text-xl font-medium">
                Émettre une note d&apos;honoraires
              </h3>
              <button
                type="button"
                onClick={() => setShowNewModal(false)}
                aria-label="Fermer"
                className="rounded-lg p-1 opacity-70 hover:opacity-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="mt-4 space-y-4 text-xs">
              <div>
                <label className="block font-semibold">Patient</label>
                <select
                  value={patientId}
                  onChange={(e) => setPatientId(e.target.value)}
                  className={`mt-1 w-full rounded-xl border px-3 py-2 ${subBg}`}
                >
                  {patients.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.firstName} {p.lastName}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold">Prestation</label>
                <select
                  value={serviceLabel}
                  onChange={(e) => {
                    setServiceLabel(e.target.value);
                    if (e.target.value.includes("Nourrisson")) setAmount(50);
                    else if (e.target.value.includes("suivi")) setAmount(55);
                    else if (e.target.value.includes("Urgence")) setAmount(65);
                    else setAmount(60);
                  }}
                  className={`mt-1 w-full rounded-xl border px-3 py-2 ${subBg}`}
                >
                  <option value="Consultation d'étiopathie — Adulte">
                    Consultation d&apos;étiopathie — Adulte (60 €)
                  </option>
                  <option value="Consultation d'étiopathie — Nourrisson / Enfant">
                    Consultation d&apos;étiopathie — Nourrisson / Enfant (50 €)
                  </option>
                  <option value="Consultation d'étiopathie — Séance de suivi">
                    Consultation d&apos;étiopathie — Séance de suivi (55 €)
                  </option>
                  <option value="Consultation d'étiopathie — Urgence">
                    Consultation d&apos;étiopathie — Urgence (65 €)
                  </option>
                </select>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold">Date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className={`mt-1 w-full rounded-xl border px-2.5 py-2 ${subBg}`}
                  />
                </div>
                <div>
                  <label className="block font-semibold">Montant (€)</label>
                  <input
                    type="number"
                    min={0}
                    max={300}
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    className={`mt-1 w-full rounded-xl border px-2.5 py-2 font-mono ${subBg}`}
                  />
                </div>
                <div>
                  <label className="block font-semibold">Règlement</label>
                  <select
                    value={paymentMethod}
                    onChange={(e) =>
                      setPaymentMethod(e.target.value as PaymentMethod)
                    }
                    className={`mt-1 w-full rounded-xl border px-2.5 py-2 ${subBg}`}
                  >
                    <option value="cb">CB</option>
                    <option value="cheque">Chèque</option>
                    <option value="especes">Espèces</option>
                    <option value="virement">Virement</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewModal(false)}
                  className="rounded-full border border-stone-border px-4 py-2 font-semibold opacity-80"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-forest px-5 py-2 font-semibold text-stone-canvas hover:bg-forest-dark"
                >
                  Générer la note
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
