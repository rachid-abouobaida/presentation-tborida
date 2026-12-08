import Image from "next/image";
import Parade from "@/public/images/tbnourida.jpg";
import { ContentSlide, Photo } from "./shared";

export default function PratiqueSlide() {
  return (
    <ContentSlide
      id="pratique"
      eyebrow="III · La Tbourida en pratique"
      title="Deux temps, une seule détonation"
      source="Source : UNESCO, dossier 01483 ; règlement officiel des concours."
      notes="Présenter brièvement la séquence avant la vidéo. Après la préparation des chevaux et des cavaliers, la Hadda est le salut : entrée au trot, maniement d’armes, puis retour à la ligne. La Talqa est la charge au galop et le tir à blanc synchronisé. Durée : 1 minute, puis lancer l’extrait vidéo."
    >
      <div className="grid h-full grid-cols-[0.92fr_1.08fr] items-center gap-12 pt-6">
        <div className="space-y-7">
          <div className="flex items-center gap-7 bg-white/90 p-7 shadow-sm">
            <span className="text-[54px] font-bold text-carmine">01</span>
            <div>
              <h2 className="text-[36px] font-bold text-emerald">Hadda · le salut</h2>
              <p className="mt-2 text-[25px] text-ink">Entrée au trot, adresse et maîtrise</p>
            </div>
          </div>
          <div className="flex items-center gap-7 bg-white/90 p-7 shadow-sm">
            <span className="text-[54px] font-bold text-carmine">02</span>
            <div>
              <h2 className="text-[36px] font-bold text-emerald">Talqa · la charge</h2>
              <p className="mt-2 text-[25px] text-ink">Galop en ligne, tir à blanc synchronisé</p>
            </div>
          </div>
          <p className="text-[26px] font-bold text-ink">Avant la passe : préparation, coordination, écoute du Mokaddem.</p>
        </div>
        <Photo className="h-[560px]" caption="Photographie : dossier du projet">
          <Image src={Parade} alt="La Talqa, charge de la troupe et fumée du tir synchronisé" fill sizes="760px" className="object-cover" />
        </Photo>
      </div>
    </ContentSlide>
  );
}
