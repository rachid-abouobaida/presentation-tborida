import type { CSSProperties } from "react";
import Image from "next/image";
import Slide from "@/components/ui/Slide";
import SlideFrame from "@/components/ui/SlideFrame";
import styles from "./SorbaSlide.module.css";

const F = "/images/icons/face";
const SRC = {
  moqaddem: `${F}/cavalier-face-noir.png`,
  kthaf: `${F}/cavalier-face-gris-pommele.png`,
  maazate: `${F}/cavalier-face-bai-brule.png`,
  blanc: `${F}/cavalier-face-blanc-eclat.png`,
  clair: `${F}/cavalier-face-bai-clair.png`,
};

/* Géométrie (canevas 1920×1080) */
const SIZE = 300; // côté de l'icône
const SPACING = 128; // pas entre cavaliers sur la ligne d'arrivée
const FEET_Y = 850; // pieds sur la ligne blanche
const FINAL_TOP = FEET_Y - 0.9 * SIZE;
const VANISH = { y: 388, scale: 0.17 }; // point de fuite (porte au fond du Mehrek)

type Role = "moqaddem" | "kthaf" | "maazate" | "autre";
type Rider = {
  role: Role;
  src: string;
  step: number; // index de fragment Reveal
  delay: number; // décalage dans le groupe (s)
  label?: { fr: string; ar: string };
};

// 15 cavaliers, symétrie parfaite autour du Moqaddem (position 8).
const riders: Rider[] = Array.from({ length: 15 }, (_, i): Rider => {
  const d = Math.abs(i - 7);
  if (d === 0) return { role: "moqaddem", src: SRC.moqaddem, step: 1, delay: 0, label: { fr: "Moqaddem", ar: "المقدم" } };
  if (d === 1) return { role: "kthaf", src: SRC.kthaf, step: 2, delay: 0, label: { fr: "Kthaf", ar: "كثاف المقدم" } };
  if (d === 7) return { role: "maazate", src: SRC.maazate, step: 3, delay: 0, label: { fr: "Maâzates", ar: "المعزات" } };
  // 10 autres : alternance blanc éclatant / bai clair, de l'intérieur vers l'extérieur
  return { role: "autre", src: d % 2 === 0 ? SRC.blanc : SRC.clair, step: 4, delay: (d - 2) * 0.16 };
});

const steps = [
  {
    index: 1,
    title: "Le Moqaddem (المقدم)",
    text: "Chef de la Sorba, il occupe la position centrale dans la ligne : il donne le signal et règle le tempo de la troupe.",
  },
  {
    index: 2,
    title: "Les Kthaf Al Moqaddem (كثاف المقدم)",
    text: "Placés immédiatement à ses côtés, ils veillent à protéger son couloir central et à maintenir les autres cavaliers dans leur alignement.",
  },
  {
    index: 3,
    title: "Les Maâzates (المعزات)",
    text: "Aux deux extrémités, ils veillent à maintenir la cohésion de la Sorba et à empêcher les cavaliers de déborder sur les côtés.",
  },
  {
    index: 4,
    title: "Les dix autres cavaliers",
    text: "Ils participent à la prestation en exécutant les consignes du Moqaddem et en maîtrisant leurs chevaux.",
  },
];

export default function SorbaSlide() {
  return (
    <Slide
      id="cavaliers"
      notes="Exemple d’une sorba de 15 cavaliers dans le Mehrek (المحرك). Rappeler une règle essentielle : la Sorba est toujours constituée d’un nombre impair de cavaliers afin de placer le Moqaddem (المقدم) au centre exact et d’assurer la symétrie de la ligne. Les cavaliers avancent ensuite jusqu’à la ligne d’arrivée : d’abord le Moqaddem au centre, puis les deux Kthaf Al Moqaddem (كثاف المقدم), puis les deux Maâzates (المعزات) aux extrémités, enfin les dix autres cavaliers. Durée : 1 min 30."
    >
      <div className={styles.stage}>
        <div className={styles.backdrop}>
  <Image
            src="/images/icons/face/mahrek-tbourida.jpeg"
            alt="Le Mehrek vu de face, bordé de tentes et de drapeaux"
            fill
            priority
            sizes="1920px"
            className="object-cover"
          />
        </div>

        <SlideFrame />

        <header className={styles.plaque}>
          <p className={styles.eyebrow}>II · Les composantes</p>
          <h1 className={styles.title}>L’organisation de la Sorba</h1>
          <p className={styles.subtitle}>
            Le Mehrek <span dir="rtl" lang="ar">(المحرك)</span> · 15 cavaliers
            (nombre impair)
          </p>
        </header>

        <aside className={styles.oddRulePlaque} aria-label="Règle du nombre impair de la Sorba">
          <p className={styles.oddRuleEyebrow}>Règle de formation</p>
          <p className={styles.oddRuleTitle}>Toujours un nombre impair</p>
          <p className={styles.oddRuleText}>
            La Sorba compte toujours un nombre impair de cavaliers pour placer
            le Moqaddem au centre exact.
          </p>
        </aside>

        {riders.map((r, i) => {
          const k = i - 7;
          const dx = k * SPACING * (VANISH.scale - 1);
          const dy = VANISH.y - (FINAL_TOP + 0.88 * SIZE);
          const style = {
            left: `calc(50% + ${k * SPACING - SIZE / 2}px)`,
            top: FINAL_TOP,
            "--dx": `${dx}px`,
            "--dy": `${dy}px`,
            "--s": VANISH.scale,
            "--delay": `${r.delay}s`,
            // plus les cavaliers sont éloignés du centre, plus ils sont à l'arrière-plan pendant l'approche
            zIndex: 10 + (7 - Math.abs(k)),
          } as CSSProperties;
          return (
            <div key={i} className={`${styles.rider} fragment`} data-fragment-index={r.step} style={style}>
              <div className={styles.bob}>
                <span className={styles.shadow} />
                <span className={styles.dust} />
                <Image src={r.src} alt={r.label ? r.label.fr : "Cavalier"} width={2048} height={2048} sizes="300px" className={styles.sprite} />
                {r.label ? (
                  <div className={styles.label}>
                    <span className={`${styles.labelFr} ${r.role === "moqaddem" ? styles.labelFrStrong : ""}`}>{r.label.fr}</span>
                    <span className={styles.labelAr} dir="rtl" lang="ar">{r.label.ar}</span>
                  </div>
                ) : null}
              </div>
            </div>
          );
        })}

        {steps.map((s) => (
          <div
            key={s.index}
            className={`${styles.banner} fragment ${s.index < 4 ? "fade-in-then-out" : "fade-in"}`}
            data-fragment-index={s.index}
          >
            <p className={styles.bannerTitle}>{s.title}</p>
            <p className={styles.bannerText}>{s.text}</p>
          </div>
        ))}

        <p className={styles.source}>Sources : UNESCO, dossier 01483 ; FRMSE, présentation de la Tbourida.</p>
      </div>
    </Slide>
  );
}
