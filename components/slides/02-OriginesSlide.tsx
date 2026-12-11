import Image from "next/image";
import delacroixImage from "@/public/images/musee_farbe.jpg";
import { ContentSlide, Photo } from "./shared";

const repères = [
  { date: "XVIe–début XVIIe", text: "Repère d’apparition rapporté par les sources" },
  { date: "1832", text: "Delacroix observe une fantasia près de Meknès" },
  { date: "2017 → 2021", text: "Inventaire national → inscription UNESCO" },
];

export default function OriginesSlide() {
  return (
    <ContentSlide
      id="origines"
      eyebrow="I · Origines historiques"
      title="D’un exercice de cavalerie à un patrimoine vivant"
      notes="Les sources ne donnent pas toutes exactement la même date : l’UNESCO situe l’apparition au XVIe siècle tandis que la fiche d’inventaire marocain parle du début du XVIIe. Présenter cette fourchette sans trancher. En 1832, Delacroix observe à Meknès une scène de fantasia; son tableau du Musée Fabre témoigne de cette pratique au XIXe siècle. Durée : 2 minutes."
    >
      <div className="flex h-full flex-col justify-between pt-5">
        <div className="grid min-h-0 flex-1 grid-cols-[1.02fr_0.98fr] items-center gap-12">
          <div className="space-y-5">
            {repères.map((repère, index) => (
              <div className="flex items-center gap-7 bg-white/85 px-7 py-5 shadow-sm" key={repère.date}>
                <span className="w-[270px] shrink-0 text-[31px] font-bold text-carmine">{repère.date}</span>
                <span className="border-l-2 border-gold pl-7 text-[28px] leading-snug text-ink">{repère.text}</span>
                {index < repères.length - 1 ? <span className="sr-only">Puis</span> : null}
              </div>
            ))}
            <p className="max-w-[740px] pt-2 text-[25px] leading-snug text-ink-soft">
              La parade conserve la mémoire de la cavalerie dans un rituel collectif et festif.
            </p>
          </div>
          <Photo className="h-[540px]">
            <Image src={delacroixImage} alt="Eugène Delacroix, Exercices militaires des Marocains, 1832" fill sizes="700px" className="object-cover" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-ink/75 px-5 py-4 text-[18px] text-white">
              Eugène Delacroix · 1832 · Musée Fabre, photo Frédéric Jaulmes
            </figcaption>
          </Photo>
        </div>

        <div className="mt-5 flex items-center gap-6 border border-gold/60 border-l-[5px] border-l-emerald bg-white/90 px-7 py-4 shadow-sm">
          <span className="flex shrink-0 items-center gap-2.5 text-[19px] font-bold uppercase tracking-[0.2em] text-emerald">
            <span className="h-2 w-2 rotate-45 bg-carmine" aria-hidden="true" />
            Repères
          </span>
          <span className="h-6 w-px shrink-0 bg-gold/60" aria-hidden="true" />
          <p className="text-[23px] font-bold leading-snug text-ink">
            <a
              href="https://ich.unesco.org/fr/D%C3%A9cisions/16.COM/8.b.26"
              target="_blank"
              rel="noreferrer"
              className="text-carmine underline decoration-gold underline-offset-4 transition-colors hover:text-emerald"
            >
              UNESCO, décision 16.COM 8.B.26 ↗
            </a>
            <span className="mx-3 text-gold">·</span>
            inventaire marocain 2017
            <span className="mx-3 text-gold">·</span>
            Musée Fabre.
          </p>
        </div>
      </div>
    </ContentSlide>
  );
}
