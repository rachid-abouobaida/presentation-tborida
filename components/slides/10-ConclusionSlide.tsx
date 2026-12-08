import { ContentSlide } from "./shared";

export default function ConclusionSlide() {
  return (
    <ContentSlide
      id="conclusion"
      eyebrow="Conclusion"
      title="Un patrimoine qui se transmet en mouvement"
      source="Synthèse à partir de la fiche UNESCO Tbourida et des sources institutionnelles citées."
      notes="Reprendre le fil : une mémoire historique, des chevaux et des cavaliers, des savoir-faire artisanaux, un rendez-vous collectif. Phrase de conclusion : « La Tbourida ne rejoue pas seulement une charge : elle transmet, au présent, une mémoire commune. » Durée : 1 minute."
    >
      <div className="flex h-full flex-col items-center justify-center px-12 text-center">
        <div className="flex items-center justify-center gap-7 text-[31px] font-bold text-emerald">
          <span>Histoire</span><span className="text-gold">·</span>
          <span>Cheval</span><span className="text-gold">·</span>
          <span>Savoir-faire</span><span className="text-gold">·</span>
          <span>Communauté</span>
        </div>
        <blockquote className="mt-14 max-w-[1390px] border-y-2 border-gold/70 bg-white/75 px-14 py-12 text-[48px] font-bold leading-tight text-carmine shadow-sm">
          « La Tbourida ne rejoue pas seulement une charge : elle transmet, au présent, une mémoire commune. »
        </blockquote>
        <p className="mt-10 text-[24px] uppercase tracking-[0.2em] text-emerald">Un patrimoine vivant</p>
      </div>
    </ContentSlide>
  );
}
