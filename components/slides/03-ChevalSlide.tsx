import Image from "next/image";
import Horse from "@/public/images/tbnourida.jpg";
import { ContentSlide, InfoCard, Photo } from "./shared";

export default function ChevalSlide() {
  return (
    <ContentSlide
      id="cheval"
      eyebrow="II · Les composantes"
      title="Le cheval, partenaire de la sorba"
      source="Sources : SOREC, « Races de chevaux au Maroc » ; règlement Tbourida 2025."
      notes="En concours officiels, le règlement retient les chevaux Barbe et Arabe-Barbe. Le Barbe est décrit par la SOREC comme polyvalent, énergique et à l’aise sur les terrains difficiles; l’Arabe-Barbe associe robustesse, endurance et docilité. La monture est partenaire de l’effort et porte aussi un harnachement d’apparat. Durée : 1 min 30."
    >
      <div className="grid h-full grid-cols-[0.95fr_1.05fr] items-center gap-12 pt-6">
        <Photo className="h-[620px]" caption="Photographie : dossier du projet">
          <Image src={Horse} alt="Chevaux Barbes et Arabes-Barbes pendant une parade de Tbourida" fill sizes="700px" className="object-cover" />
        </Photo>
        <div className="space-y-7">
          <InfoCard number="01" title="Barbe">
            Rustique · énergique · endurant
          </InfoCard>
          <InfoCard number="02" title="Arabe-Barbe">
            Croisement · polyvalence · docilité
          </InfoCard>
          <p className="border-t border-gold/50 pt-5 text-[25px] font-bold leading-snug text-carmine">
            Race et qualités adaptées au galop collectif
          </p>
        </div>
      </div>
    </ContentSlide>
  );
}
