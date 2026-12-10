import Slide from "@/components/ui/Slide";
import SlideFrame from "@/components/ui/SlideFrame";
import GoldDivider from "@/components/ui/GoldDivider";
import MoroccanStar from "@/components/ui/MoroccanStar";
import { planSteps } from "@/lib/presentation";

import styles from "./ProgrammeSlide.module.css";

export default function ProgrammeSlide() {
  return (
    <Slide
      id="plan"
      notes="Annoncer les quatre parties une à une (un clic par étape). Le fil conducteur est celui d’un patrimoine vivant : une histoire, des communautés, une pratique, puis les enjeux de sa continuité. Durée : 30 secondes."
    >
      <SlideFrame />
      <div className="flex h-full flex-col px-[132px] py-[76px]">
        <header className="text-center">
          <h1
            className={`${styles.headerTitle} mt-3 text-[82px] font-bold leading-none text-carmine`}
          >
            Plan
          </h1>
          <GoldDivider className="mx-auto mt-7" width={400} delay={200} />
        </header>
        <ol
          className={`${styles.grid} mx-auto mt-8 grid w-full max-w-[1400px] flex-1 grid-cols-2 content-center gap-x-20 gap-y-8`}
        >
          {planSteps.map((step, index) => (
            <li
              key={step.id}
              className={`fragment custom ${styles.card} flex min-h-[214px] items-center gap-7 px-9 py-7`}
              data-fragment-index={index}
            >
              <MoroccanStar
                className={styles.cornerStar}
                strokeWidth={1.1}
              />
              <span
                className={`${styles.number} text-[78px] font-bold leading-none text-carmine/85`}
              >
                {step.number}
              </span>
              <span className={styles.sep} aria-hidden="true" />
              <span
                className={`${styles.stepTitle} max-w-[460px] text-[36px] font-bold leading-tight text-emerald`}
              >
                {step.title}
              </span>
              <span className={styles.bottomRule} aria-hidden="true" />
            </li>
          ))}
        </ol>
      </div>
    </Slide>
  );
}
