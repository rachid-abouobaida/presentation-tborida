import { ContentSlide } from "./shared";

const videoUrl = "https://www.youtube-nocookie.com/embed/GPdUgdgIAv4?rel=0";

export default function VideoSlide() {
  return (
    <ContentSlide
      id="video"
      eyebrow="III · Regardons la pratique"
      title="Une passe de Tbourida"
      source="UNESCO · « La Tbourida » · SNRT, TéléMaroc et SOREC · 9 min 06 · vidéo complète en ligne."
      notes="Introduction orale : « Gardons en tête deux repères : le salut de la Hadda, puis la charge et le tir de la Talqa. Regardons comment les cavaliers accordent leurs gestes. » Lancer la vidéo UNESCO et montrer un extrait d’environ 1 min 30, puis commenter la synchronisation. Le lecteur permet de passer ou d’arrêter l’extrait."
    >
      <div className="grid h-full grid-cols-[1.25fr_0.75fr] items-center gap-12 pt-6">
        <div className="overflow-hidden rounded-sm border-[7px] border-white shadow-xl">
          <iframe
            className="aspect-video w-full"
            src={videoUrl}
            title="La Tbourida — vidéo de l’UNESCO"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
        <div className="space-y-7">
          <p className="text-[32px] leading-snug text-ink">
            Repérez le départ, la ligne des cavaliers et le moment du tir.
          </p>
          <div className="border-l-[5px] border-carmine bg-white/90 px-7 py-6">
            <p className="text-[21px] font-bold uppercase tracking-[0.16em] text-emerald">À observer</p>
            <p className="mt-3 text-[29px] font-bold leading-snug text-ink">Le geste individuel devient une action de groupe.</p>
          </div>
          <a
            className="inline-block text-[22px] font-bold text-carmine underline decoration-gold underline-offset-4"
            href="https://www.youtube.com/watch?v=GPdUgdgIAv4"
            target="_blank"
            rel="noreferrer"
          >
            Ouvrir la vidéo sur YouTube ↗
          </a>
        </div>
      </div>
    </ContentSlide>
  );
}
