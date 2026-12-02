import type { Metadata } from "next";
import { PertidaksamaanClient } from "./PertidaksamaanClient";

export const metadata: Metadata = {
  title: "Lab Pertidaksamaan (PtLSV) — RuasSetara",
  description:
    "Pertidaksamaan linear satu variabel secara interaktif: Lab Timbangan PtLSV dengan aturan tanda berbalik otomatis, garis bilangan interaktif, dan latihan 10 soal.",
};

export default function PertidaksamaanPage() {
  return <PertidaksamaanClient />;
}
