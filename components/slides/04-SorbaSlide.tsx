import Image from "next/image";
import { ContentSlide } from "./shared";

const F = "/images/icons/face";
const ICONS = {
  moqaddem: `${F}/cavalier-face-noir.png`,
  kthaf: `${F}/cavalier-face-gris-pommele.png`,
  maazate: `${F}/cavalier-face-bai-brule.png`,
  blanc: `${F}/cavalier-face-blanc-eclat.png`,
  clair: `${F}/cavalier-face-bai-clair.png`,
};

type Rider = { src: string; label?: { fr: string; ar: string; strong?: boolean } };

// 15 cavaliers, symétrie parfaite autour du Moqaddem (position 8).
// Les 10 autres alternent blanc éclatant / bai clair, symétriquement.
const riders: Rider[] = Array.from({ length: 15 }, (_, i): Rider => {
  if (i === 7) return { src: ICONS.moqaddem, label: { fr: "Moqaddem", ar: "المقدم", strong: true } };
  if (i === 6 || i === 8) return { src: ICONS.kthaf, label: { fr: "Kthaf", ar: "كثاف المقدم" } };
  if (i === 0 || i === 14) return { src: ICONS.maazate, label: { fr: "Maâzates", ar: "المعزات" } };
  const d = Math.abs(i - 7);
  return { src: d % 2 === 0 ? ICONS.blanc : ICONS.clair };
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
      <div className="relative h-[740px] w-full overflow-hidden border-2 border-gold/70 shadow-md">
        <Image
          src="/images/icons/face/mahrek-tbourida.jpeg"
          alt="Le Mehrek vu de face, bordé de tentes et de drapeaux"
          fill
          priority
          sizes="1696px"
          className="object-cover"
          style={{ objectPosition: "50% 72%" }}
        />
        <p className="absolute left-0 top-0 z-20 bg-white/85 px-5 py-2 text-[24px] font-bold text-emerald">
          Le Mehrek <span dir="rtl" lang="ar">(المحرك)</span> · Sorba de 15 cavaliers
        </p>
        {riders.map((r, i) => (
          <div
            key={i}
            className="absolute"
            style={{ left: `calc(50% + ${(i - 7) * 108}px)`, top: 405, width: 230, transform: "translateX(-50%)", zIndex: 10 }}
          >
            <Image src={r.src} alt={r.label ? r.label.fr : "Cavalier"} width={2048} height={2048} sizes="230px" className="h-auto w-full drop-shadow-md" />
            {r.label ? (
              <div className="absolute left-1/2 top-[88%] flex -translate-x-1/2 flex-col items-center rounded bg-white/90 px-3 py-0.5 text-center leading-tight shadow">
                <span className={`whitespace-nowrap text-[20px] font-bold ${r.label.strong ? "text-carmine" : "text-emerald"}`}>{r.label.fr}</span>
                <span className="whitespace-nowrap text-[17px] text-ink-soft" dir="rtl" lang="ar">{r.label.ar}</span>
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </ContentSlide>
  );
}
