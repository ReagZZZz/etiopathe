import type { Metadata } from "next";
import { PRACTITIONER } from "@/config/practitioner";
import { GestionApp } from "@/components/gestion/GestionApp";

export const metadata: Metadata = {
  title: "Espace Praticien (/gestion)",
  description: `Logiciel métier privé du cabinet d'étiopathie de ${PRACTITIONER.fullName}.`,
  robots: {
    index: false,
    follow: false,
  },
};

export default function GestionPage() {
  return <GestionApp />;
}
