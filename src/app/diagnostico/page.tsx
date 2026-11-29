import type { Metadata } from "next";
import { Suspense } from "react";
import { Diagnostico } from "@/components/diagnostico/Wizard";

export const metadata: Metadata = {
  title: "Diagnóstico gratuito",
  description: "Responda 8 perguntas e descubra o pacote ideal para levar sua empresa aos EUA.",
};

export default function DiagnosticoPage() {
  return (
    <section className="relative min-h-[80vh] overflow-hidden px-5 pb-24 pt-32 sm:px-8 md:pt-40">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[46rem] -translate-x-1/2 rounded-full bg-brand/15 blur-3xl" />
      <div className="relative">
        <Suspense fallback={<div className="mx-auto h-96 max-w-2xl animate-pulse rounded-3xl bg-navy-800/50" />}>
          <Diagnostico />
        </Suspense>
      </div>
    </section>
  );
}
