import Image from "next/image";
import Tack from "@/public/images/tbourida-enfant.jpg";
import { ContentSlide, Photo } from "./shared";

const crafts = [
  ["Serj", "selle d’apparat"],
  ["Harnachement", "cuir, broderie, ornements"],
  ["Costume", "signes d’une région"],
  ["Fusil", "maniement et entretien"],
];

export default function ArtisanatSlide() {
  return (
    <ContentSlide
      id="artisanat"
      eyebrow="II · Les composantes"
      title="Les objets racontent les savoir-faire"
      source="Source : UNESCO, dossier d’inventaire national Tbourida (2017)."
      notes="Faire observer l’ensemble plutôt que détailler chaque objet. La selle, le harnachement et le costume sont des pièces d’apparat, entretenues et décorées. Le patrimoine inclut aussi les artisans et leurs compétences, de même que les métiers du soin du cheval. Le fusil fait partie de la performance; le tir est à blanc. Durée : 1 min 30."
    >
      <div className="grid h-full grid-cols-[0.98fr_1.02fr] items-center gap-12 pt-6">
        <Photo className="h-[600px]" caption="Photographie : dossier du projet">
          <Image src={Tack} alt="Chevaux avec selle et harnachement ornés pendant une Tbourida" fill sizes="700px" className="object-cover" />
        </Photo>
        <div className="grid grid-cols-2 gap-5">
          {crafts.map(([name, detail], index) => (
            <div className="min-h-[205px] bg-white/90 p-6 shadow-sm" key={name}>
              <span className="text-[20px] font-bold tracking-[0.15em] text-carmine">0{index + 1}</span>
              <h2 className="mt-3 text-[34px] font-bold text-emerald">{name}</h2>
              <p className="mt-2 text-[23px] leading-snug text-ink">{detail}</p>
            </div>
          ))}
          <p className="col-span-2 border-l-4 border-gold bg-white/80 px-6 py-4 text-[24px] font-bold text-ink">
            La performance rend ces métiers visibles.
          </p>
        </div>
      </div>
    </ContentSlide>
  );
}
