import Image from "next/image";
import { ContentSlide } from "./shared";

const ICONS = {
  moqaddem: "/images/icons/cavalier-icon-noir.png",
  kthaf: "/images/icons/cavalier-icon-gris-pommele.png",
  maazate: "/images/icons/cavaler-icon-bai-brule.png",
  autre: "/images/icons/cavalier-icon-blanc-eclat.png",
};

type Rider = { src: string; label?: { fr: string; ar: string; strong?: boolean } };

// 15 cavaliers, symétrie parfaite autour du Moqaddem (position 8).
const riders: Rider[] = Array.from({ length: 15 }, (_, i): Rider => {
  if (i === 7) return { src: ICONS.moqaddem, label: { fr: "Moqaddem", ar: "المقدم", strong: true } };
  if (i === 6 || i === 8) return { src: ICONS.kthaf, label: { fr: "Kthaf", ar: "كثاف المقدم" } };
  if (i === 0 || i === 14) return { src: ICONS.maazate, label: { fr: "Maâzates", ar: "المعزات" } };
  return { src: ICONS.autre };
});

export default function SorbaSlide() {
  return (
    <ContentSlide
      id="cavaliers"
      eyebrow="II · Les composantes"
      title="L’organisation de la Sorba"
      source="Sources : UNESCO, dossier 01483 ; FRMSE, présentation de la Tbourida."
      notes="Exemple d’une sorba de 15 cavaliers, alignés dans le Mehrek (المحرك). Au centre, le Moqaddem (المقدم) mène la troupe. De part et d’autre, les deux Kthaf Al Moqaddem (كثاف المقدم). Aux extrémités, les deux Maâzates (المعزات). Les dix autres cavaliers occupent les positions intermédiaires. Durée : 1 min 30."
    >
      <div className="flex h-full flex-col justify-center pt-4">
        <p className="mb-4 text-center text-[24px] font-bold text-emerald">
          Le Mehrek <span dir="rtl" lang="ar">(المحرك)</span> · une Sorba de 15 cavaliers
        </p>
        <div className="relative border-2 border-gold/70 bg-white/85 px-6 py-14 shadow-[inset_0_0_0_6px_rgba(255,255,255,0.9),inset_0_0_0_7px_rgba(180,140,60,0.35)]">
          <div className="grid grid-cols-15 gap-0" style={{ gridTemplateColumns: "repeat(15, minmax(0, 1fr))" }}>
            {riders.map((r, i) => (
              <div className="relative flex flex-col items-center" key={i}>
                <Image src={r.src} alt={r.label ? `${r.label.fr}` : "Cavalier"} width={2048} height={2048} sizes="110px" className="h-auto w-full" />
                {r.label ? (
                  <div className="absolute top-full mt-1 flex w-[104px] flex-col items-center text-center leading-tight">
                    <span className={`text-[19px] font-bold ${r.label.strong ? "text-carmine" : "text-emerald"}`}>{r.label.fr}</span>
                    <span className="text-[16px] text-ink-soft" dir="rtl" lang="ar">{r.label.ar}</span>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
          <div className="h-16" aria-hidden />
        </div>
      </div>
    </ContentSlide>
  );
}
