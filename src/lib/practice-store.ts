import { createInitialPracticeState } from "@/data/demo-practice";
import type { BookingRequest, Invoice, PracticeState } from "@/types/practice";

const STORAGE_KEY = "etiopathe_cabinet_state_v1";

export function loadPracticeState(): PracticeState {
  if (typeof window === "undefined") {
    return createInitialPracticeState();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = createInitialPracticeState();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw) as PracticeState;
    if (!parsed || !Array.isArray(parsed.patients)) {
      const initial = createInitialPracticeState();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    return parsed;
  } catch {
    return createInitialPracticeState();
  }
}

export function savePracticeState(state: PracticeState): PracticeState {
  const stamped: PracticeState = {
    ...state,
    lastSavedAt: new Date().toISOString(),
  };
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stamped));
    } catch {
      // Ignore quota errors in restricted browsers
    }
  }
  return stamped;
}

export function resetPracticeState(): PracticeState {
  const fresh = createInitialPracticeState();
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore quota errors
    }
  }
  return fresh;
}

export function appendPublicBookingRequest(
  req: Omit<BookingRequest, "id" | "createdAt" | "status">
): BookingRequest {
  const current = loadPracticeState();
  const entry: BookingRequest = {
    ...req,
    id: `req-${Date.now()}`,
    createdAt: new Date().toISOString(),
    status: "nouveau",
  };
  savePracticeState({
    ...current,
    bookingRequests: [entry, ...current.bookingRequests],
  });
  return entry;
}

export function nextInvoiceNumber(invoices: Invoice[]): string {
  const year = new Date().getFullYear();
  let maxSeq = 148;
  for (const inv of invoices) {
    const match = inv.number.match(/(\d+)$/);
    if (match) {
      const n = parseInt(match[1], 10);
      if (!Number.isNaN(n) && n > maxSeq) maxSeq = n;
    }
  }
  return `NH-${year}-${String(maxSeq + 1).padStart(4, "0")}`;
}

export function exportInvoicesToCsv(invoices: Invoice[]): void {
  if (typeof window === "undefined") return;
  const headers = [
    "Numero",
    "Date",
    "Patient",
    "Prestation",
    "Montant_EUR",
    "TVA",
    "Mode_Reglement",
    "Statut_Encaissement",
  ];

  const paymentLabels: Record<string, string> = {
    cb: "Carte bancaire",
    cheque: "Chèque",
    especes: "Espèces",
    virement: "Virement",
  };

  const escape = (value: string | number) => {
    const str = String(value).replace(/"/g, '""');
    return `"${str}"`;
  };

  const rows = invoices.map((inv) =>
    [
      inv.number,
      inv.date,
      inv.patientName,
      inv.serviceLabel,
      inv.amount.toFixed(2).replace(".", ","),
      "Exonéré (art. 293 B CGI)",
      paymentLabels[inv.paymentMethod] ?? inv.paymentMethod,
      inv.paid ? "Encaissé" : "En attente",
    ]
      .map(escape)
      .join(";")
  );

  // UTF-8 BOM for direct Excel opening with French accents
  const csvContent = "\uFEFF" + [headers.join(";"), ...rows].join("\r\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const dateStamp = new Date().toISOString().slice(0, 10);
  link.href = url;
  link.setAttribute("download", `comptabilite-etiopathie-${dateStamp}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
