import Image from "next/image";
import { ContentSlide, Photo } from "./shared";

const delacroixImage =
  "https://flora-api.montpellier3m.fr/flora/ark%3A/28046/0038616/doc/15771/BEST";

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
      source="Repères : UNESCO, décision 16.COM 8.B.26 ; inventaire marocain 2017 ; Musée Fabre."
      notes="Les sources ne donnent pas toutes exactement la même date : l’UNESCO situe l’apparition au XVIe siècle tandis que la fiche d’inventaire marocain parle du début du XVIIe. Présenter cette fourchette sans trancher. En 1832, Delacroix observe à Meknès une scène de fantasia; son tableau du Musée Fabre témoigne de cette pratique au XIXe siècle. Durée : 2 minutes."
    >
      <div className="grid h-full grid-cols-[1.02fr_0.98fr] items-center gap-12 pt-6">
        <div className="space-y-5">
          {repères.map((repère, index) => (
            <div className="flex items-center gap-7 bg-white/85 px-7 py-6 shadow-sm" key={repère.date}>
              <span className="w-[270px] shrink-0 text-[31px] font-bold text-carmine">{repère.date}</span>
              <span className="border-l-2 border-gold pl-7 text-[28px] leading-snug text-ink">{repère.text}</span>
              {index < repères.length - 1 ? <span className="sr-only">Puis</span> : null}
            </div>
          ))}
          <p className="max-w-[740px] pt-3 text-[25px] leading-snug text-ink-soft">
            La parade conserve la mémoire de la cavalerie dans un rituel collectif et festif.
          </p>
        </div>
        <Photo className="h-[600px]">
          <Image src={delacroixImage} alt="Eugène Delacroix, Exercices militaires des Marocains, 1832" fill sizes="700px" unoptimized className="object-cover" />
          <figcaption className="absolute inset-x-0 bottom-0 bg-ink/75 px-5 py-4 text-[18px] text-white">
            Eugène Delacroix · 1832 · Musée Fabre, photo Frédéric Jaulmes
          </figcaption>
        </Photo>
      </div>
    </ContentSlide>
  );
}
