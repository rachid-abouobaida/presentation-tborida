import Image from "next/image";
import Riders from "@/public/images/tbourida-mqadem.jpg";
import { ContentSlide, Photo } from "./shared";

const roles = [
  ["Mokaddem", "guide la troupe et donne le rythme"],
  ["Cavaliers", "tiennent la ligne et accordent leurs gestes"],
  ["Relève", "apprend par l’observation et la pratique"],
];

export default function SorbaSlide() {
  return (
    <ContentSlide
      id="cavaliers"
      eyebrow="II · Les composantes"
      title="La sorba : une action collective"
      source="Sources : UNESCO, dossier 01483 ; FRMSE, présentation de la Tbourida."
      notes="La sorba est une troupe de cavaliers issue d’une même tribu ou région. La formation traditionnelle compte un nombre impair de cavaliers et chevaux, généralement de 15 à 25 selon le dossier UNESCO. Le Mokaddem mène la troupe. Le savoir-faire circule surtout au sein des familles par l’observation et la pratique; la FRMSE organise aussi des concours juniors. Durée : 1 min 30."
    >
      <div className="grid h-full grid-cols-[1fr_1fr] items-center gap-12 pt-6">
        <div className="space-y-5">
          {roles.map(([role, description], index) => (
            <div className="flex items-start gap-6 border-b border-gold/45 bg-white/85 px-6 py-5" key={role}>
              <span className="text-[24px] font-bold text-carmine">0{index + 1}</span>
              <div>
                <h2 className="text-[32px] font-bold text-emerald">{role}</h2>
                <p className="mt-1 text-[25px] leading-snug text-ink">{description}</p>
              </div>
            </div>
          ))}
          <p className="pt-3 text-[26px] font-bold text-ink">Une ligne, un même tempo, une responsabilité partagée.</p>
        </div>
        <Photo className="h-[590px]" caption="Photographie : dossier du projet">
          <Image src={Riders} alt="Un cavalier en tenue traditionnelle menant une parade de Tbourida" fill sizes="700px" className="object-cover" />
        </Photo>
      </div>
    </ContentSlide>
  );
}
