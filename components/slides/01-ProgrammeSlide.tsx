import type { CSSProperties } from "react";

import Slide from "@/components/ui/Slide";
import SlideFrame from "@/components/ui/SlideFrame";
import GoldDivider from "@/components/ui/GoldDivider";

const programme = [
  "Le Moussem et ses origines",
  "La Tbourida : déroulement et rituels",
  "Le cheval et le cavalier",
  "Les savoir-faire de l’artisanat marocain",
  "La Tbourida, patrimoine vivant",
  "Transmission et perspectives",
];

const delay = (ms: number) => ({ "--tb-delay": `${ms}ms` }) as CSSProperties;

export default function ProgrammeSlide() {
  return (
    <Slide id="programme" notes="Présenter les grandes étapes de l’exposé.">
      <SlideFrame />
      <div className="flex h-full flex-col px-[120px] py-[82px]">
        <header className="tb-rise text-center" style={delay(0)}>
          <p className="text-[22px] font-normal uppercase tracking-[0.3em] text-emerald">
            Moussem de Tbourida
          </p>
          <h1 className="mt-5 text-[96px] font-bold leading-none text-carmine">
            Programme
          </h1>
          <GoldDivider className="mx-auto mt-8" width={560} delay={180} />
        </header>

        <ol className="mt-12 grid flex-1 grid-cols-2 content-center gap-x-20 gap-y-8">
          {programme.map((item, index) => (
            <li
              key={item}
              className="tb-rise flex min-h-[142px] items-center gap-7 border-b border-gold/40 px-5 py-5"
              style={delay(250 + index * 100)}
            >
              <span className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-full border-2 border-gold/70 text-[27px] font-bold text-emerald">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-[34px] font-bold leading-snug text-ink">
                {item}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </Slide>
  );
}
