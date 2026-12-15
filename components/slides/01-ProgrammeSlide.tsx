import Image from "next/image";

import MoroccanStar from "@/components/ui/MoroccanStar";
import Slide from "@/components/ui/Slide";
import SlideFrame from "@/components/ui/SlideFrame";
import logoImg from "@/public/images/logo.png";

import styles from "./ProgrammeSlide.module.css";

const BRANCHES = [
  {
    id: "origines",
    number: "01",
    title: "ORIGINES HISTORIQUES",
    fragmentIndex: 0,
    nodeClass: styles.branch1,
    indexClass: styles.branchIndex1,
  },
  {
    id: "acteurs",
    number: "02",
    title: "ACTEURS & COMPOSANTES",
    fragmentIndex: 1,
    nodeClass: styles.branch2,
    indexClass: styles.branchIndex2,
  },
  {
    id: "pratique",
    number: "03",
    title: "LA TBOURIDA EN PRATIQUE",
    fragmentIndex: 2,
    nodeClass: styles.branch3,
    indexClass: styles.branchIndex3,
  },
] as const;

const ACTEURS_DETAILS = [
  {
    id: "cheval",
    label: "Cheval",
    posClass: styles.detailCheval,
    delayClass: styles.detailDelay1,
  },
  {
    id: "cavaliers",
    label: "Cavaliers",
    posClass: styles.detailCavaliers,
    delayClass: styles.detailDelay2,
  },
  {
    id: "equipement",
    label: "Équipement",
    posClass: styles.detailEquipement,
    delayClass: styles.detailDelay3,
  },
] as const;

const PRATIQUE_DETAILS = [
  {
    id: "sorba",
    label: "Composition de la Sorba",
    posClass: styles.detailSorba,
    delayClass: styles.detailDelay1,
  },
  {
    id: "salut",
    label: "Le Salut",
    posClass: styles.detailSalut,
    delayClass: styles.detailDelay2,
  },
  {
    id: "charge",
    label: "La Charge",
    posClass: styles.detailCharge,
    delayClass: styles.detailDelay3,
  },
] as const;

export default function ProgrammeSlide() {
  return (
    <Slide
      id="plan"
      notes="Présentation du parcours en carte mentale hiérarchique sur 4 niveaux. Arrivée : « LA TBOURIDA MAROCAINE » en tête avec son emblème. Clic 1 : 01 Origines historiques. Clic 2 : 02 Acteurs & composantes (Cheval · Cavaliers · Équipement). Clic 3 : 03 La Tbourida en pratique (Composition de la Sorba · Le Salut · La Charge). Clic 4 : Conclusion reliée à l'ensemble du parcours."
    >
      <div className={styles.slide}>
        <div className={styles.bgAtmosphere} aria-hidden="true" />
        <div className={styles.grain} aria-hidden="true" />
        <div className={styles.topGlow} aria-hidden="true" />
        <SlideFrame />

        <p className={styles.topEyebrow}>
          <span className={styles.eyebrowDiamond} aria-hidden="true" />
          Plan de l’exposé
          <span className={styles.eyebrowDiamond} aria-hidden="true" />
        </p>

        {/* Couche SVG des connexions hiérarchiques (canevas 1920 × 1080) */}
        <svg
          viewBox="0 0 1920 1080"
          className={styles.mapSvg}
          aria-hidden="true"
        >
          {/* Ligne 1 → Ligne 2 : Branche 01 (ORIGINES HISTORIQUES) */}
          <g className={styles.branchGroup1}>
            <path
              d="M 960 222 C 960 296, 290 272, 290 344"
              className={`${styles.mainCurve} ${styles.curve1}`}
            />
            <circle
              cx="960"
              cy="222"
              r="5"
              className={`${styles.anchorDot} ${styles.dotEmerald}`}
            />
            <circle
              cx="290"
              cy="344"
              r="5"
              className={`${styles.anchorDot} ${styles.dotEmerald}`}
            />
          </g>

          {/* Ligne 1 → Ligne 2 → Ligne 3 : Branche 02 (ACTEURS & COMPOSANTES) */}
          <g className={styles.branchGroup2}>
            <path
              d="M 960 222 C 960 286, 860 284, 860 344"
              className={`${styles.mainCurve} ${styles.curve2}`}
            />
            <circle
              cx="860"
              cy="344"
              r="5"
              className={`${styles.anchorDot} ${styles.dotGold}`}
            />

            {/* Sous-connexions vers Cheval, Cavaliers, Équipement */}
            <path
              d="M 860 440 C 860 526, 678 518, 678 602"
              className={`${styles.subCurve} ${styles.subCurve2}`}
            />
            <path
              d="M 860 440 L 858 602"
              className={`${styles.subCurve} ${styles.subCurve2}`}
            />
            <path
              d="M 860 440 C 860 526, 1052 518, 1052 602"
              className={`${styles.subCurve} ${styles.subCurve2}`}
            />
            <circle cx="860" cy="440" r="4.5" className={`${styles.subDot} ${styles.dotGold}`} />
            <circle cx="678" cy="602" r="4.5" className={`${styles.subDot} ${styles.dotGold}`} />
            <circle cx="858" cy="602" r="4.5" className={`${styles.subDot} ${styles.dotGold}`} />
            <circle cx="1052" cy="602" r="4.5" className={`${styles.subDot} ${styles.dotGold}`} />
          </g>

          {/* Ligne 1 → Ligne 2 → Ligne 3 : Branche 03 (LA TBOURIDA EN PRATIQUE) */}
          <g className={styles.branchGroup3}>
            <path
              d="M 960 222 C 960 296, 1524 272, 1524 344"
              className={`${styles.mainCurve} ${styles.curve3}`}
            />
            <circle
              cx="1524"
              cy="344"
              r="5"
              className={`${styles.anchorDot} ${styles.dotCarmine}`}
            />

            {/* Sous-connexions vers Composition de la Sorba, Le Salut, La Charge */}
            <path
              d="M 1524 440 C 1524 526, 1344 518, 1344 602"
              className={`${styles.subCurve} ${styles.subCurve3}`}
            />
            <path
              d="M 1524 440 C 1524 518, 1568 522, 1568 602"
              className={`${styles.subCurve} ${styles.subCurve3}`}
            />
            <path
              d="M 1524 440 C 1524 526, 1746 518, 1746 602"
              className={`${styles.subCurve} ${styles.subCurve3}`}
            />
            <circle cx="1524" cy="440" r="4.5" className={`${styles.subDot} ${styles.dotCarmine}`} />
            <circle cx="1344" cy="602" r="4.5" className={`${styles.subDot} ${styles.dotCarmine}`} />
            <circle cx="1568" cy="602" r="4.5" className={`${styles.subDot} ${styles.dotCarmine}`} />
            <circle cx="1746" cy="602" r="4.5" className={`${styles.subDot} ${styles.dotCarmine}`} />
          </g>

          {/* Convergence de toutes les étiquettes supérieures vers CONCLUSION (Ligne 4) */}
          <g>
            {/* Origines historiques → Conclusion */}
            <path
              d="M 290 440 C 290 738, 680 798, 860 843"
              className={styles.conclusionCurve}
            />
            {/* Cheval → Conclusion */}
            <path
              d="M 678 674 C 678 766, 845 776, 902 843"
              className={styles.conclusionCurve}
            />
            {/* Cavaliers → Conclusion */}
            <path
              d="M 858 674 C 858 758, 922 778, 938 843"
              className={styles.conclusionCurve}
            />
            {/* Équipement → Conclusion */}
            <path
              d="M 1052 674 C 1052 758, 986 778, 968 843"
              className={`${styles.conclusionCurve} ${styles.conclusionCurveStrong}`}
            />
            {/* Composition de la Sorba → Conclusion */}
            <path
              d="M 1344 674 C 1344 764, 1085 776, 1002 843"
              className={styles.conclusionCurve}
            />
            {/* Le Salut → Conclusion */}
            <path
              d="M 1568 674 C 1568 776, 1170 790, 1034 843"
              className={styles.conclusionCurve}
            />
            {/* La Charge → Conclusion */}
            <path
              d="M 1746 674 C 1746 792, 1235 804, 1068 843"
              className={styles.conclusionCurve}
            />

            {/* Points d'ancrage au départ des étiquettes supérieures */}
            <circle cx="290" cy="440" r="4" className={styles.conclusionDot} />
            <circle cx="678" cy="674" r="4" className={styles.conclusionDot} />
            <circle cx="858" cy="674" r="4" className={styles.conclusionDot} />
            <circle cx="1052" cy="674" r="4" className={styles.conclusionDot} />
            <circle cx="1344" cy="674" r="4" className={styles.conclusionDot} />
            <circle cx="1568" cy="674" r="4" className={styles.conclusionDot} />
            <circle cx="1746" cy="674" r="4" className={styles.conclusionDot} />

            {/* Flèche centrale d'aboutissement au sommet de CONCLUSION */}
            <polygon
              points="960,845 952,831 968,831"
              className={styles.conclusionArrow}
            />
          </g>
        </svg>

        {/* LIGNE 1 — Étiquette racine avec public/images/logo.png */}
        <div className={styles.rootNode}>
          <div className={styles.rootLogoWrap}>
            <Image
              src={logoImg}
              alt="Emblème de la Tbourida marocaine"
              fill
              sizes="90px"
              quality={80}
              className={styles.rootLogoImg}
            />
          </div>
          <h1 className={styles.rootTitle}>LA TBOURIDA MAROCAINE</h1>
        </div>

        {/* LIGNE 2 — Les trois grandes parties (fragments 0, 1, 2) */}
        {BRANCHES.map((branch) => (
          <div
            key={branch.id}
            className={`fragment custom ${styles.branchNode} ${branch.nodeClass}`}
            data-fragment-index={branch.fragmentIndex}
          >
            <span className={`${styles.branchIndex} ${branch.indexClass}`}>
              {branch.number}
            </span>
            <h2 className={styles.branchTitle}>{branch.title}</h2>
          </div>
        ))}

        {/* LIGNE 3 — Détails sous 02 ACTEURS & COMPOSANTES */}
        {ACTEURS_DETAILS.map((item) => (
          <div
            key={item.id}
            className={`${styles.detailNode} ${styles.detailNodeGold} ${styles.detailGroup2} ${item.posClass} ${item.delayClass}`}
          >
            <span className={styles.detailText}>{item.label}</span>
          </div>
        ))}

        {/* LIGNE 3 — Détails sous 03 LA TBOURIDA EN PRATIQUE */}
        {PRATIQUE_DETAILS.map((item) => (
          <div
            key={item.id}
            className={`${styles.detailNode} ${styles.detailNodeCarmine} ${styles.detailGroup3} ${item.posClass} ${item.delayClass}`}
          >
            <span className={styles.detailText}>{item.label}</span>
          </div>
        ))}

        {/* LIGNE 4 — CONCLUSION (fragment 3) */}
        <div
          className={`fragment custom ${styles.conclusionNode}`}
          data-fragment-index="3"
        >
          <MoroccanStar className={styles.conclusionStar} strokeWidth={4} />
          <h2 className={styles.conclusionTitle}>CONCLUSION</h2>
          <MoroccanStar className={styles.conclusionStar} strokeWidth={4} />
        </div>
      </div>
    </Slide>
  );
}
