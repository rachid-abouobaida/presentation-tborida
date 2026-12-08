import Image from "next/image";
import Moussem from "@/public/images/tbnourida-1.jpg";
import { ContentSlide, Photo } from "./shared";

const words = ["Ancrage rural", "Rythme des saisons", "Mémoire locale", "Échanges et artisanat"];

export default function MoussemSlide() {
  return (
    <ContentSlide
      id="moussem"
      eyebrow="II · Les composantes"
      title="Le moussem, une scène de rencontre"
      source="Source : Ministère de la Culture du Maroc, fiche d’inventaire Tbourida (2017)."
      notes="Le moussem est une fête annuelle, souvent rurale, à portée locale ou régionale. La Tbourida y prend place parmi les moments collectifs : elle réunit troupes et publics et accompagne des échanges autour de l’artisanat et des produits du terroir. Dans certaines régions, ces rendez-vous sont liés au calendrier rural et agricole; éviter de présenter tous les moussems comme des fêtes de récolte. Durée : 1 min 30."
    >
      <div className="grid h-full grid-cols-[1.1fr_0.9fr] items-center gap-12 pt-7">
        <Photo className="h-[590px]" caption="Photographie : dossier du projet">
          <Image src={Moussem} alt="Troupe de Tbourida et public dans un espace de moussem" fill sizes="760px" className="object-cover" />
        </Photo>
        <div className="grid grid-cols-2 gap-5">
          {words.map((word, index) => (
            <div className="flex min-h-[170px] items-end border-t-[5px] border-carmine bg-white/85 p-6 shadow-sm" key={word}>
              <p className="text-[30px] font-bold leading-tight text-emerald">{word}</p>
              <span className="ml-auto self-start text-[20px] font-bold text-gold">0{index + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </ContentSlide>
  );
}
