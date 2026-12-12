import type { ReactNode } from "react";
import Image from "next/image";

import MoroccanStar from "@/components/ui/MoroccanStar";
import arabBarbImg from "@/public/images/cheval-arabe-barbe-noir.png";
import sorecLogo from "@/public/images/sorec.png";

import styles from "./CriteresValeurSlide.module.css";

type CriterionItem = {
  id: string;
  fragmentIndex: number;
  titleFr: string;
  termAr: string;
  description: string;
  proverbAr?: string;
  showSorecBadge?: boolean;
  sideClass: string;
  posClass: string;
  extraClass?: string;
  leaderClass: string;
  pathD: string;
  anchorX: number;
  anchorY: number;
  icon: ReactNode;
};

const CRITERIA: readonly CriterionItem[] = [
  {
    id: "pedigree",
    fragmentIndex: 0,
    titleFr: "Le pedigree",
    termAr: "عود ميّصل",
    description: "Un cheval issu d’une lignée reconnue et appréciée.",
    showSorecBadge: true,
    sideClass: styles.sideLeft,
    posClass: styles.posTop,
    extraClass: styles.criterionPedigree,
    leaderClass: styles.leader0,
    pathD: "M 604 282 L 690 282 L 758 310",
    anchorX: 758,
    anchorY: 310,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className={styles.iconSvg}>
        <circle cx="12" cy="5" r="2.2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="6.5" cy="18" r="2.2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="17.5" cy="18" r="2.2" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M12 7.2V12M12 12H6.5V15.8M12 12H17.5V15.8"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "terroir",
    fragmentIndex: 1,
    titleFr: "Le terroir",
    termAr: "المرڭد",
    description:
      "La région et l’environnement d’élevage, associés à la réputation des chevaux qui en sont issus.",
    sideClass: styles.sideLeft,
    posClass: styles.posMid,
    leaderClass: styles.leader1,
    pathD: "M 604 516 L 788 516",
    anchorX: 788,
    anchorY: 516,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className={styles.iconSvg}>
        <path
          d="M12 20.5C12 20.5 18 14.8 18 10A6 6 0 1 0 6 10C6 14.8 12 20.5 12 20.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: "morphologie",
    fragmentIndex: 2,
    titleFr: "La morphologie",
    termAr: "الڭدَّار",
    description:
      "Conformation recherchée : tête fine, oreilles courtes, dos court, poitrine développée et membres solides.",
    proverbAr: "4 كبار و 3 صغار و الضهر ماكايردفش و العقدة على الحافر",
    sideClass: styles.sideRight,
    posClass: styles.posTop,
    extraClass: styles.criterionMorphologie,
    leaderClass: styles.leader2,
    pathD: "M 1316 288 L 1188 288 L 1068 398",
    anchorX: 1068,
    anchorY: 398,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className={styles.iconSvg}>
        <path
          d="M4 17.5L17.5 4M9 12.5L11.5 15M12.5 9L15 11.5M5.5 19.5H19.5V5.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "demarche",
    fragmentIndex: 3,
    titleFr: "La démarche et le rythme",
    termAr: "النخوة",
    description:
      "Une démarche équilibrée, régulière et harmonieuse, adaptée à la pratique équestre.",
    sideClass: styles.sideLeft,
    posClass: styles.posBottom,
    leaderClass: styles.leader3,
    pathD: "M 604 752 L 814 752",
    anchorX: 814,
    anchorY: 752,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className={styles.iconSvg}>
        <path
          d="M3 14.5C5.2 14.5 6 9.5 8.5 9.5C11 9.5 11.8 16 14.5 16C17.2 16 18 10.5 21 10.5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "robe",
    fragmentIndex: 4,
    titleFr: "La robe",
    termAr: "الجلابة",
    description:
      "La couleur de la robe constitue également un critère d’appréciation pour les connaisseurs et les passionnés.",
    sideClass: styles.sideRight,
    posClass: styles.posMid,
    extraClass: styles.criterionRobe,
    leaderClass: styles.leader4,
    pathD: "M 1316 518 L 1118 518",
    anchorX: 1118,
    anchorY: 518,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className={styles.iconSvg}>
        <path
          d="M12 3.8C12 3.8 6.5 10.2 6.5 14.3A5.5 5.5 0 0 0 17.5 14.3C17.5 10.2 12 3.8 12 3.8Z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M9.8 14.6A2.5 2.5 0 0 0 12.2 17"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "reputation",
    fragmentIndex: 5,
    titleFr: "La réputation",
    termAr: "الشنعة",
    description:
      "Un cheval reconnu pour ses qualités, sa lignée et éventuellement la qualité de sa descendance.",
    sideClass: styles.sideRight,
    posClass: styles.posBottom,
    leaderClass: styles.leader5,
    pathD: "M 1316 748 L 1222 748 L 1152 694",
    anchorX: 1152,
    anchorY: 694,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className={styles.iconSvg}>
        <path
          d="M12 3.5L14.4 8.6L20 9.4L15.9 13.3L16.9 18.8L12 16.1L7.1 18.8L8.1 13.3L4 9.4L9.6 8.6L12 3.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
] as const;

export default function CriteresValeurSlide() {
  return (
    <section id="criteres-valeur" className={styles.slide}>
      {/* Ambiance patrimoniale : voile fondu sur les 4 côtés, grain sable et lumière dorée */}
      <div className={styles.bgAtmosphere} aria-hidden="true" />
      <div className={styles.grain} aria-hidden="true" />
      <div className={styles.sunGlow} aria-hidden="true" />

      {/* En-tête éditorial */}
      <header className={styles.header}>
        <p className={styles.eyebrow}>
          <span className={styles.diamond} aria-hidden="true" />
          Le regard des connaisseurs · Critères d’appréciation
          <span className={styles.diamond} aria-hidden="true" />
        </p>
        <h1 className={styles.title}>
          Ce qui fait la valeur d’un cheval de Tbourida
        </h1>
        <div className={styles.headerRule} aria-hidden="true" />
      </header>

      {/* Cheval majestueux placé au centre de la composition */}
      <div className={styles.centerStage} aria-hidden="true">
        <div className={styles.horseHalo} />
        <svg viewBox="0 0 610 610" fill="none" className={styles.compassSvg}>
          <g className={styles.compassOuter}>
            <circle
              cx="305"
              cy="305"
              r="288"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="4 9"
              opacity="0.55"
            />
            <polygon points="305,11 310,17 305,23 300,17" fill="currentColor" opacity="0.7" />
            <polygon points="305,587 310,593 305,599 300,593" fill="currentColor" opacity="0.7" />
            <polygon points="11,305 17,300 23,305 17,310" fill="currentColor" opacity="0.7" />
            <polygon points="587,305 593,300 599,305 593,310" fill="currentColor" opacity="0.7" />
          </g>
          <circle
            cx="305"
            cy="305"
            r="228"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.34"
          />
        </svg>
        <div className={styles.horseShadow} />
        <div className={styles.horseFigure}>
          <Image
            src={arabBarbImg}
            alt="Silhouette d’un cheval marocain de Tbourida"
            fill
            sizes="620px"
            quality={80}
            className={styles.horseImg}
          />
        </div>
      </div>

      {/* Invite discrète affichée tant qu'aucun critère n'est dévoilé */}
      <p className={styles.initialPrompt}>
        Six repères essentiels guident l’œil des connaisseurs…
      </p>

      {/* Lignes fines SVG reliant progressivement chaque critère au cheval */}
      <svg
        viewBox="0 0 1920 1080"
        className={styles.leadersSvg}
        aria-hidden="true"
      >
        {CRITERIA.map((item) => (
          <g
            key={item.id}
            className={`${styles.leaderGroup} ${item.leaderClass}`}
          >
            <path d={item.pathD} className={styles.leaderPath} />
            <circle
              cx={item.anchorX}
              cy={item.anchorY}
              r="9"
              className={styles.leaderRing}
            />
            <circle
              cx={item.anchorX}
              cy={item.anchorY}
              r="4"
              className={styles.leaderDot}
            />
          </g>
        ))}
      </svg>

      {/* Critères révélés progressivement par fragments Reveal.js (0 à 5) */}
      {CRITERIA.map((item) => (
        <article
          key={item.id}
          className={`fragment custom ${styles.criterion} ${item.sideClass} ${item.posClass} ${item.extraClass ?? ""}`}
          data-fragment-index={item.fragmentIndex}
        >
          <div className={styles.criterionHead}>
            <span className={styles.iconBadge} aria-hidden="true">
              {item.icon}
            </span>
            <div className={styles.criterionTitles}>
              <h2 className={styles.criterionFr}>{item.titleFr}</h2>
              <span className={styles.criterionAr} dir="rtl" lang="ar">
                {item.termAr}
              </span>
            </div>
          </div>
          <p className={styles.criterionDesc}>{item.description}</p>
          {item.showSorecBadge ? (
            <div className={styles.criterionSorecBox}>
              <span className={styles.criterionSorecTitle}>
                Encadrement institutionnel : SOREC
              </span>
              <div className={styles.criterionSorecRow}>
                <Image
                  src={sorecLogo}
                  alt="Logo SOREC"
                  width={120}
                  height={28}
                  className={styles.criterionSorecLogo}
                />
                <span className={styles.criterionSorecDivider} aria-hidden="true" />
                <span className={styles.criterionSorecName}>
                  Société Royale d&apos;Encouragement du Cheval
                </span>
              </div>
            </div>
          ) : null}
          {item.proverbAr ? (
            <div className={styles.criterionProverbBox}>
              <span className={styles.criterionProverbNote}>
                Dicton traditionnel utilisé par les connaisseurs
              </span>
              <p className={styles.criterionProverb} dir="rtl" lang="ar">
                «&nbsp;{item.proverbAr}&nbsp;»
              </p>
            </div>
          ) : null}
        </article>
      ))}

      {/* Phrase de transition finale vers le slide suivant (fragment 6) */}
      <div
        className={`fragment custom ${styles.transitionBand}`}
        data-fragment-index="6"
      >
        <MoroccanStar className={styles.transitionStar} strokeWidth={4} />
        <p className={styles.transitionText}>
          «&nbsp;Et même la couleur de sa robe peut faire toute la
          différence…&nbsp;»
        </p>
        <MoroccanStar className={styles.transitionStar} strokeWidth={4} />
      </div>

      {/* Indicateur de progression discret */}
      <div className={styles.stepDots} aria-hidden="true">
        <span className={`${styles.dot} ${styles.dot0}`} />
        <span className={`${styles.dot} ${styles.dot1}`} />
        <span className={`${styles.dot} ${styles.dot2}`} />
        <span className={`${styles.dot} ${styles.dot3}`} />
        <span className={`${styles.dot} ${styles.dot4}`} />
        <span className={`${styles.dot} ${styles.dot5}`} />
        <span className={`${styles.dot} ${styles.dot6}`} />
        <span className={`${styles.dot} ${styles.dot7}`} />
      </div>

      <aside className="notes">
        <p>
          <strong>Ouverture :</strong> Enchaîner directement sur la question
          posée après Chamikh : qu&apos;est-ce qui fait qu&apos;un cheval peut
          atteindre une telle valeur ? Laisser le cheval apparaître au centre.
        </p>
        <p>
          <strong>Clics 1 → 6 :</strong> Dévoiler progressivement les six
          critères d&apos;appréciation : le pedigree (عود ميّصل), le terroir
          (المرڭد), la morphologie (الڭدَّار), la démarche et le rythme (النخوة),
          la robe (الجلابة — sans détailler les couleurs ici) et la réputation
          (الشنعة).
        </p>
        <p>
          <strong>Clic 7 (transition) :</strong> Mettre en lumière le critère de
          la robe et prononcer la phrase de transition : « Et même la couleur de
          sa robe peut faire toute la différence… » avant de passer au slide
          suivant consacré au proverbe des robes recherchées.
        </p>
      </aside>
    </section>
  );
}
