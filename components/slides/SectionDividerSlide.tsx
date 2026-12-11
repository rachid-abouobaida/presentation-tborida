import type { ComponentType, CSSProperties } from "react";

import Slide from "@/components/ui/Slide";
import SlideFrame from "@/components/ui/SlideFrame";
import GoldDivider from "@/components/ui/GoldDivider";
import { coverBackground } from "@/lib/backgrounds";
import { planSteps, type PlanStep } from "@/lib/presentation";

/** Raccourci : délai d'animation d'entrée en ms. */
const delay = (ms: number) => ({ "--tb-delay": `${ms}ms` }) as CSSProperties;

type SectionDividerSlideProps = {
  step: PlanStep;
};

/**
 * Diapositive de séparation annonçant une étape du plan.
 * Réutilise l'arrière-plan `bg-slide0.jpeg` (`coverBackground`) avec un
 * cartouche central enluminé mettant en valeur le numéro et le titre de l'étape.
 */
export function SectionDividerSlide({ step }: SectionDividerSlideProps) {
  return (
    <Slide
      id={step.id}
      background={coverBackground}
      notes={`Transition vers l'étape ${step.number} (${step.roman}) : ${step.title}.`}
    >
      {/* Léger vignettage chaud pour détacher le cartouche sans masquer la tente */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(31_29_26/0.12)_0%,rgb(31_29_26/0.34)_100%)]"
        aria-hidden="true"
      />

      <div className="relative flex h-full w-full items-center justify-center px-[160px] py-[120px]">
        <div className="tb-fade relative flex min-h-[520px] w-full max-w-[1320px] flex-col items-center justify-center bg-white/88 px-[110px] py-[84px] text-center shadow-[0_24px_70px_-20px_rgb(31_29_26/0.55)] backdrop-blur-[3px]">
          <SlideFrame inset={20} />

          <p
            className="tb-rise flex items-center gap-4 text-[24px] font-bold uppercase tracking-[0.32em] text-emerald"
            style={delay(120)}
          >
            <span className="h-2 w-2 rotate-45 bg-carmine" />
            Étape {step.number} · {step.roman}
            <span className="h-2 w-2 rotate-45 bg-carmine" />
          </p>

          <h1
            className="tb-rise mt-8 max-w-[1060px] text-balance text-[84px] font-bold leading-[1.08] tracking-[-0.01em] text-carmine"
            style={delay(260)}
          >
            {step.title}
          </h1>

          <GoldDivider className="mt-10" width={480} delay={440} />

          <ol
            className="tb-fade mt-9 flex items-center gap-6 text-[22px] tracking-[0.18em]"
            style={delay(600)}
            aria-label="Progression du plan"
          >
            {planSteps.map((item, index) => {
              const isCurrent = item.id === step.id;
              return (
                <li key={item.id} className="flex items-center gap-6">
                  {index > 0 ? (
                    <span
                      className="h-1.5 w-1.5 rotate-45 bg-gold/65"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span
                    className={
                      isCurrent
                        ? "border-b-2 border-carmine pb-1 font-bold text-carmine"
                        : "text-ink-soft/45"
                    }
                    aria-current={isCurrent ? "step" : undefined}
                  >
                    {item.number}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </Slide>
  );
}

/** Crée un composant de diapositive autonome pour le registre `slides`. */
export function createSectionDividerSlide(step: PlanStep): ComponentType {
  function StepSeparator() {
    return <SectionDividerSlide step={step} />;
  }
  StepSeparator.displayName = `SectionDividerSlide(${step.id})`;
  return StepSeparator;
}

type ActorDividerProps = {
  id: string;
  eyebrow: string;
  title: string;
  arabicTerm?: string;
  contextLabel: string;
  notes?: string;
};

const arabicFontStyle: CSSProperties = {
  fontFamily:
    '"Noto Naskh Arabic", "Traditional Arabic", "Geeza Pro", "Amiri", "Noto Sans Arabic", "DejaVu Sans", serif',
  letterSpacing: 0,
  unicodeBidi: "isolate",
};

/**
 * Diapositive de séparation secondaire (même charte et fond `bg-slide0.jpeg`
 * que `SectionDividerSlide`) pour annoncer un acteur clé au sein d'une étape.
 */
export function ActorDividerSlide({
  id,
  eyebrow,
  title,
  arabicTerm,
  contextLabel,
  notes,
}: ActorDividerProps) {
  return (
    <Slide id={id} background={coverBackground} notes={notes}>
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(31_29_26/0.12)_0%,rgb(31_29_26/0.34)_100%)]"
        aria-hidden="true"
      />

      <div className="relative flex h-full w-full items-center justify-center px-[160px] py-[120px]">
        <div className="tb-fade relative flex min-h-[520px] w-full max-w-[1320px] flex-col items-center justify-center bg-white/88 px-[110px] py-[84px] text-center shadow-[0_24px_70px_-20px_rgb(31_29_26/0.55)] backdrop-blur-[3px]">
          <SlideFrame inset={20} />

          <p
            className="tb-rise flex items-center gap-4 text-[24px] font-bold uppercase tracking-[0.32em] text-emerald"
            style={delay(120)}
          >
            <span className="h-2 w-2 rotate-45 bg-carmine" />
            {eyebrow}
            <span className="h-2 w-2 rotate-45 bg-carmine" />
          </p>

          <h1
            className="tb-rise mt-8 max-w-[1060px] text-balance text-[88px] font-bold leading-[1.08] tracking-[-0.01em] text-carmine"
            style={delay(260)}
          >
            {title}
          </h1>

          {arabicTerm ? (
            <p
              className="tb-rise mt-4 text-[68px] font-bold leading-[1.3] text-emerald"
              style={{ ...delay(380), ...arabicFontStyle }}
              dir="rtl"
              lang="ar"
            >
              {arabicTerm}
            </p>
          ) : null}

          <GoldDivider className="mt-8" width={480} delay={500} />

          <p
            className="tb-fade mt-8 text-[21px] font-bold uppercase tracking-[0.24em] text-ink-soft/75"
            style={delay(640)}
          >
            {contextLabel}
          </p>
        </div>
      </div>
    </Slide>
  );
}

export function CavalierDividerSlide() {
  return (
    <ActorDividerSlide
      id="acteur-cavalier"
      eyebrow="Deuxième acteur de la Tbourida"
      title="Le cavalier"
      arabicTerm="البَّاردي أو الركَّاب"
      contextLabel="II · Acteurs & composantes du patrimoine"
      notes="Transition vers le deuxième acteur de la Tbourida : le cavalier (العلام), avant de présenter la sorba et son organisation collective."
    />
  );
}

export function ActeursSorbaDividerSlide() {
  return (
    <Slide
      id="composantes-acteurs-sorba"
      background={coverBackground}
      notes="Transition vers la sous-partie II · Les composantes de la Tbourida : les acteurs de la Sorba."
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(31_29_26/0.12)_0%,rgb(31_29_26/0.34)_100%)]"
        aria-hidden="true"
      />

      <div className="relative flex h-full w-full items-center justify-center px-[160px] py-[120px]">
        <div className="tb-fade relative flex min-h-[520px] w-full max-w-[1320px] flex-col items-center justify-center bg-white/88 px-[110px] py-[84px] text-center shadow-[0_24px_70px_-20px_rgb(31_29_26/0.55)] backdrop-blur-[3px]">
          <SlideFrame inset={20} />

          <p
            className="tb-rise flex items-center gap-4 text-[24px] font-bold uppercase tracking-[0.32em] text-emerald"
            style={delay(120)}
          >
            <span className="h-2 w-2 rotate-45 bg-carmine" />
            II
            <span className="h-2 w-2 rotate-45 bg-carmine" />
          </p>

          <h1
            className="tb-rise mt-8 max-w-[1060px] text-balance text-[84px] font-bold leading-[1.08] tracking-[-0.01em] text-carmine"
            style={delay(260)}
          >
            Les composantes de la Tbourida
          </h1>

          <GoldDivider className="mt-10" width={480} delay={440} />

          <p
            className="tb-rise mt-9 text-[34px] font-bold leading-snug tracking-[0.06em] text-emerald"
            style={delay(580)}
          >
            Les acteurs de la Sorba
          </p>
        </div>
      </div>
    </Slide>
  );
}
