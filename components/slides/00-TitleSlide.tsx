import type { CSSProperties } from "react";
import Image from "next/image";

import Slide from "@/components/ui/Slide";
import SlideFrame from "@/components/ui/SlideFrame";
import GoldDivider from "@/components/ui/GoldDivider";
import MoroccanStar from "@/components/ui/MoroccanStar";
import { presentationMeta, type AcademicEntry } from "@/lib/presentation";
import { coverBackground } from "@/lib/backgrounds";

import logoEnsias from "@/public/images/Logo-ensias.jpg";
import logoTheme from "@/public/images/logo.png";
import tbouridaArt from "@/public/images/tbourida-art.png";

/** Raccourci : délai d'animation d'entrée en ms. */
const delay = (ms: number) => ({ "--tb-delay": `${ms}ms` }) as CSSProperties;

/* ── En-tête institutionnel ──────────────────────────────────────────────── */
function Header() {
  const { institution } = presentationMeta;
  return (
    <header className="tb-fade flex items-center justify-between" style={delay(0)}>
      {/* Logo de l'école — posé sur un cartouche blanc pour un fond propre */}
      <div className="rounded-sm border border-gold/50 bg-white px-7 py-5 shadow-[0_8px_30px_-12px_rgb(31_29_26/0.25)]">
        <Image
          src={logoEnsias}
          alt="Université Mohammed V de Rabat — ENSIAS"
          preload
          className="h-[78px] w-auto"
          sizes="640px"
        />
      </div>

      {/* Mentions institutionnelles + logo thématique */}
      <div className="flex items-center gap-9">
        <div className="text-right leading-tight">
          <p className="text-[19px] font-bold uppercase tracking-institutional text-emerald">
            {institution.university}
          </p>
          <p className="mt-2 text-[34px] font-bold tracking-[0.12em] text-carmine">
            {institution.shortName}
          </p>
          <p className="mt-2 max-w-[560px] text-balance text-[18px] font-normal text-ink-soft">
            {institution.school}
          </p>
        </div>

        <span className="h-[130px] w-px bg-gradient-to-b from-transparent via-gold to-transparent" />

        <div className="relative flex h-[168px] w-[168px] items-center justify-center">
          {/* Halo décoratif en rotation lente */}
          <MoroccanStar
            className="tb-spin-slow absolute inset-0 h-full w-full text-gold/45"
            strokeWidth={0.8}
          />
          <div className="absolute inset-[18px] rounded-full bg-white/80 shadow-[0_10px_35px_-10px_rgb(184_29_36/0.45)] ring-1 ring-gold/60" />
          <Image
            src={logoTheme}
            alt="Logo thématique — Moussem de Tbourida"
            preload
            className="relative h-[122px] w-auto drop-shadow-[0_4px_10px_rgb(31_29_26/0.25)]"
            sizes="160px"
          />
        </div>
      </div>
    </header>
  );
}

/* ── Titre central ───────────────────────────────────────────────────────── */
function TitleBlock() {
  const { kicker, title, titleAccent } = presentationMeta;
  return (
    <div className="flex flex-1 flex-col items-center justify-center text-center">
      <p
        className="tb-rise flex items-center gap-4 text-[22px] font-normal uppercase tracking-[0.3em] text-emerald"
        style={delay(150)}
      >
        <span className="h-2 w-2 rotate-45 bg-carmine" />
        {kicker}
        <span className="h-2 w-2 rotate-45 bg-carmine" />
      </p>

      <h1
        className="tb-rise mt-5 text-[118px] font-bold leading-[1.02] tracking-[-0.01em] text-carmine"
        style={delay(300)}
      >
        {title}
      </h1>

      <h2
        className="tb-rise mt-3 text-[54px] font-bold leading-tight text-emerald"
        style={delay(450)}
      >
        {titleAccent}
      </h2>

      <GoldDivider className="mt-6" width={600} delay={650} />

      <div
        className="tb-rise mt-6 flex h-[200px] max-w-[1180px] items-center justify-center"
        style={delay(800)}
      >
        <Image
          src={tbouridaArt}
          alt="Peinture artistique — Cavaliers de Tbourida"
          preload
          className="h-full w-auto max-w-full rounded-sm border border-gold/50 object-contain shadow-[0_10px_28px_-10px_rgb(31_29_26/0.4)]"
          sizes="360px"
        />
      </div>
    </div>
  );
}

/* ── Cartouche académique ────────────────────────────────────────────────── */
function AcademicCell({ label, value, detail }: AcademicEntry) {
  return (
    <div className="flex flex-col justify-start px-6 py-5">
      <dt className="flex items-center gap-2 whitespace-nowrap text-[14px] font-bold uppercase tracking-[0.16em] text-emerald">
        <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
        {label}
      </dt>
      <dd className="mt-2 text-[25px] font-bold leading-snug text-ink">{value}</dd>
      {detail ? (
        <dd className="mt-1 text-[16px] font-normal leading-snug text-ink-soft">{detail}</dd>
      ) : null}
    </div>
  );
}

function AcademicCartouche() {
  return (
    <footer className="tb-rise relative" style={delay(1000)}>
      <dl className="grid grid-cols-[1.1fr_1.2fr_1.55fr_1.1fr_1fr] divide-x divide-gold/40 border border-gold/60 border-t-[3px] border-t-emerald bg-white/85 shadow-[0_18px_45px_-25px_rgb(31_29_26/0.35)]">
        {presentationMeta.academic.map((entry) => (
          <AcademicCell key={entry.label} {...entry} />
        ))}
      </dl>
    </footer>
  );
}

/* ── Diapositive de garde ────────────────────────────────────────────────── */
export default function TitleSlide() {
  return (
    <Slide
      id="garde"
      background={coverBackground}
      notes={
        <>
          Présentation : Rachid ABOUOBAIDA, filière SDSI. Introduire le thème du
          Moussem de Tbourida et le lien avec l&apos;artisanat marocain.
        </>
      }
    >
      <div className="absolute inset-[34px] bg-white/85 shadow-[0_18px_60px_-24px_rgb(31_29_26/0.5)] backdrop-blur-[2px]">
        <SlideFrame inset={22} />
        <div className="relative flex h-full flex-col px-[92px] pb-[78px] pt-[74px]">
          <Header />
          <TitleBlock />
          <AcademicCartouche />
        </div>
      </div>
    </Slide>
  );
}
