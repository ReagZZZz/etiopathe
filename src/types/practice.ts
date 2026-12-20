export type SphereId =
  | "vertebrale"
  | "digestive"
  | "orl"
  | "gyneco"
  | "nourrisson";

export type AppointmentStatus =
  | "confirmed"
  | "completed"
  | "cancelled"
  | "no_show";

export type PaymentMethod = "cb" | "cheque" | "especes" | "virement";

export type AnatomicalZoneId =
  | "crane_orl"
  | "cervical"
  | "epaules"
  | "thoracique"
  | "digestif"
  | "lombaire"
  | "bassin"
  | "membres_sup"
  | "membres_inf";

export interface AnatomicalZoneEntry {
  zoneId: AnatomicalZoneId;
  status: "restriction" | "treated" | "both";
  note?: string;
}

export interface CausalChain {
  primaryCause: string;
  intermediateMechanism: string;
  symptom: string;
}

export interface SessionRecord {
  id: string;
  date: string; // YYYY-MM-DD
  reason: string;
  chronology: string;
  eva: number; // 0 to 10
  causalChain: CausalChain;
  anatomicalZones: AnatomicalZoneEntry[];
  bilanCausal: string;
  manipulations: string;
  conseilsPostSeance: string;
  reevaluationPrevue: string;
  durationMinutes: number;
  fee: number;
}

export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  birthDate: string; // YYYY-MM-DD
  gender: "F" | "M" | "Autre";
  phone: string;
  email: string;
  address: string;
  profession: string;
  activity: string;
  gpName: string; // Médecin traitant
  mutuelle: string;
  primarySphere: SphereId;
  medicalHistory: string[];
  surgicalHistory: string[];
  currentTreatments: string[];
  redFlags: string[]; // Drapeaux rouges / contre-indications à surveiller ou exclure
  followUpStatus: "en_cours" | "a_recontacter" | "termine" | "oriente_medecin";
  nextControlDate?: string; // YYYY-MM-DD
  consentGiven: boolean;
  createdAt: string;
  sessions: SessionRecord[];
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  durationMinutes: number;
  consultationType: "Adulte" | "Nourrisson / Enfant" | "Suivi" | "Urgence";
  sphere: SphereId;
  reason: string;
  status: AppointmentStatus;
  fee: number;
  notes?: string;
}

export interface Invoice {
  id: string;
  number: string; // NH-2026-0042
  date: string; // YYYY-MM-DD
  patientId: string;
  patientName: string;
  patientAddress: string;
  serviceLabel: string;
  amount: number;
  paymentMethod: PaymentMethod;
  paid: boolean;
  sessionId?: string;
}

export interface PracticeTask {
  id: string;
  title: string;
  patientId?: string;
  patientName?: string;
  dueDate: string;
  priority: "haute" | "normale";
  completed: boolean;
  category: "relance" | "clinique" | "admin";
}

export interface BookingRequest {
  id: string;
  createdAt: string;
  fullName: string;
  email: string;
  phone: string;
  profile: string;
  sphere: SphereId;
  reason: string;
  preferredSlot: string;
  message: string;
  status: "nouveau" | "traite";
}

export interface MessageTemplate {
  id: string;
  title: string;
  category: "post_seance" | "rappel" | "suivi";
  channel: "SMS" | "Email";
  subject?: string;
  body: string;
}

export interface PracticeState {
  patients: Patient[];
  appointments: Appointment[];
  invoices: Invoice[];
  tasks: PracticeTask[];
  bookingRequests: BookingRequest[];
  templates: MessageTemplate[];
  lastSavedAt: string;
}
