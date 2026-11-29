import { Hero } from "@/components/home/Hero";
import { Fases } from "@/components/home/Fases";
import { AppsFaixa, ConciergeFaixa, CtaFinal, PacotesResumo } from "@/components/home/SecoesHome";

export default function Home() {
  return (
    <>
      <Hero />
      <Fases />
      <PacotesResumo />
      <ConciergeFaixa />
      <AppsFaixa />
      <CtaFinal />
    </>
  );
}
