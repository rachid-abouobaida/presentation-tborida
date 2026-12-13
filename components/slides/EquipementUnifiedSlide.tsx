import Image, { type StaticImageData } from "next/image";

import MoroccanStar from "@/components/ui/MoroccanStar";
import Slide from "@/components/ui/Slide";
import SlideFrame from "@/components/ui/SlideFrame";
import equipementChevalImg from "@/public/images/equipement-cheval.jpg";
import equipementChevalLjamImg from "@/public/images/equipement-cheval-ljam.jpg";
import equipementChevalEddirImg from "@/public/images/equipement-cheval-eddir.jpg";
import serjDetailImg from "@/public/images/serj.jpg";
import rekabatesImg from "@/public/images/rekabates.png";
import equipementCavalierImg from "@/public/images/equipement-cavalier.jpeg";
import cavalierHabillementImg from "@/public/images/cavalier-habillement.png";
import cavalierTmagImg from "@/public/images/equipement-cavalier-tmag.jpeg";
import cavalierMekhlaImg from "@/public/images/equipement-cavalier-fuse.jpeg";
import cavalierSekineImg from "@/public/images/equipement-cavalier-sekine.jpeg";

import styles from "./EquipementUnifiedSlide.module.css";

type HorseTackComponent = {
  id: string;
  fragmentIndex: number;
  number: string;
  arabicName: string;
  titleFr: string;
  description: string;
  secondaryDesc?: string;
  keywords?: readonly string[];
  centralPill?: string;
  image: StaticImageData;
  alt: string;
  posClass: string;
  extraCardClass?: string;
  rowStretch?: boolean;
  thumbClass: string;
  maskClass: string;
  imgClass: string;
  leaderClass: string;
  pathD: string;
  anchorX: number;
  anchorY: number;
  endX: number;
  endY: number;
};

const HORSE_TACK_COMPONENTS: readonly HorseTackComponent[] = [
  {
    id: "ljam",
    fragmentIndex: 4,
    number: "01",
    arabicName: "اللجام",
    titleFr: "Ljam · Le harnachement de conduite",
    description:
      "Équipement permettant de guider et de maîtriser le cheval, également orné en harmonie avec la selle.",
    keywords: ["Conduite", "Maîtrise", "Ornementation"],
    image: equipementChevalLjamImg,
    alt: "Détail du Ljam (اللجام), harnachement de tête brodé et orné de pompons",
    posClass: styles.posLjam,
    rowStretch: true,
    thumbClass: styles.thumbLjam,
    maskClass: styles.maskTop,
    imgClass: styles.imgLjam,
    leaderClass: styles.horseLeader0,
    pathD: "M 797 440 L 696 330 L 632 330",
    anchorX: 797,
    anchorY: 440,
    endX: 632,
    endY: 330,
  },
  {
    id: "eddir",
    fragmentIndex: 5,
    number: "02",
    arabicName: "الدِّير",
    titleFr: "Eddir · Élément du harnachement",
    description:
      "Pièce de harnachement placée sur la poitrine du cheval, servant à l’ornementer et à compléter sa parure traditionnelle.",
    secondaryDesc:
      "Elle se distingue par ses broderies, ses motifs décoratifs et ses franges colorées.",
    image: equipementChevalEddirImg,
    alt: "Détail d’Eddir (الدِّير), élément brodé du harnachement sur le poitrail du cheval",
    posClass: styles.posEddir,
    rowStretch: true,
    thumbClass: styles.thumbEddir,
    maskClass: styles.maskLeft,
    imgClass: styles.imgEddir,
    leaderClass: styles.horseLeader1,
    pathD: "M 936 616 L 716 664 L 656 664",
    anchorX: 936,
    anchorY: 616,
    endX: 656,
    endY: 664,
  },
  {
    id: "serj",
    fragmentIndex: 6,
    number: "03",
    arabicName: "السرج",
    titleFr: "Serj · La selle traditionnelle",
    description:
      "Pièce centrale de la parure du cheval, mêlant forme traditionnelle, riches broderies et intégration harmonieuse au harnachement.",
    keywords: ["Tradition", "Broderies & ornements", "Cœur du harnachement"],
    centralPill: "Pièce centrale",
    image: serjDetailImg,
    alt: "Serj (السرج), selle traditionnelle marocaine richement brodée d’or et de carmin",
    posClass: styles.posSerj,
    extraCardClass: styles.cardSerj,
    rowStretch: true,
    thumbClass: styles.thumbSerj,
    maskClass: styles.maskTop,
    imgClass: styles.imgSerj,
    leaderClass: styles.horseLeader2,
    pathD: "M 1118 334 L 1228 330 L 1288 330",
    anchorX: 1118,
    anchorY: 334,
    endX: 1288,
    endY: 330,
  },
  {
    id: "rkabates",
    fragmentIndex: 7,
    number: "04",
    arabicName: "الركابات",
    titleFr: "Rkābates · Les étriers",
    description:
      "Éléments associés à la selle, permettant au cavalier de prendre appui durant la prestation.",
    image: rekabatesImg,
    alt: "Rkābates (الركابات), étriers traditionnels associés à la selle de Tbourida",
    posClass: styles.posRkabates,
    thumbClass: styles.thumbRkabates,
    maskClass: styles.maskZoom,
    imgClass: styles.imgRkabates,
    leaderClass: styles.horseLeader3,
    pathD: "M 1157 628 L 1216 652 L 1264 652",
    anchorX: 1157,
    anchorY: 628,
    endX: 1264,
    endY: 652,
  },
];

type RiderLeader = {
  id: string;
  leaderClass: string;
  pathD: string;
  anchorX: number;
  anchorY: number;
  endX: number;
  endY: number;
};

const RIDER_LEADERS: readonly RiderLeader[] = [
  {
    id: "habillement",
    leaderClass: styles.riderLeader0,
    pathD: "M 897 493 L 724 319 L 658 319",
    anchorX: 897,
    anchorY: 493,
    endX: 658,
    endY: 319,
  },
  {
    id: "tmag",
    leaderClass: styles.riderLeader1,
    pathD: "M 968 812 L 732 634 L 668 634",
    anchorX: 968,
    anchorY: 812,
    endX: 668,
    endY: 634,
  },
  {
    id: "mekhla",
    leaderClass: styles.riderLeader2,
    pathD: "M 1074 428 L 1208 329 L 1272 329",
    anchorX: 1074,
    anchorY: 428,
    endX: 1272,
    endY: 329,
  },
  {
    id: "sekine",
    leaderClass: styles.riderLeader3,
    pathD: "M 1157 681 L 1272 681",
    anchorX: 1157,
    anchorY: 681,
    endX: 1272,
    endY: 681,
  },
];

const REGIONAL_STYLES = [
  "Nasiria",
  "Khiyatiya",
  "Charkaouia",
  "Rahalia",
  "…",
] as const;

/**
 * Slide unifié — « Une tradition, deux parures » (العتاد التقليدي)
 * Enchaîne sur une scène continue :
 *   1) Introduction en diptyque (cheval + cavalier),
 *   2) Immersion centrale sur le cheval et ses 4 composants,
 *   3) Retour au diptyque vers le cavalier,
 *   4) Immersion centrale sur le cavalier et ses 4 attributs.
 */
export default function EquipementUnifiedSlide() {
  return (
    <Slide
      id="equipement-intro"
      notes={
        <>
          <p>
            <strong>Entrée — Accroche :</strong> « Une tradition, deux parures »
            — annoncer que l&apos;équipement traditionnel de la Tbourida réunit
            deux ensembles complémentaires : le cheval et le cavalier.
          </p>
          <p>
            <strong>Clics 1 à 3 — Diptyque :</strong> Révéler 01 عتاد الفرس
            (cheval), puis 02 عتاد الفارس (cavalier), puis la liaison centrale :
            « Avant le départ de la Sorba, chaque détail compte… Commençons par
            le cheval. »
          </p>
          <p>
            <strong>Clic 4 — Cheval au centre :</strong> L&apos;image du cheval
            glisse au centre de la scène pour ouvrir le détail du harnachement.
          </p>
          <p>
            <strong>Clics 5 à 9 — Équipement du cheval :</strong> Dévoiler
            successivement Ljam (اللجام), Eddir (الدِّير), Serj (السرج) et
            Rkābates (الركابات), puis la vue d&apos;ensemble autour du Serj.
          </p>
          <p>
            <strong>Clic 10 — Retour vers le cavalier :</strong> Le cheval
            retourne en retrait à gauche tandis que le cavalier s&apos;illumine
            à droite.
          </p>
          <p>
            <strong>Clic 11 — Cavalier au centre :</strong> Le portrait du
            cavalier glisse au centre pour détailler sa tenue.
          </p>
          <p>
            <strong>Clics 12 à 16 — Équipement du cavalier :</strong> Dévoiler
            l&apos;habillement traditionnel (Nasiria, Khiyatiya, Charkaouia,
            Rahalia…), TMAG, La Mekḥla, Sekine, puis la composition finale.
          </p>
        </>
      }
    >
      <div className={styles.bgAtmosphere} aria-hidden="true" />
      <div className={styles.grain} aria-hidden="true" />
      <div className={styles.sunGlow} aria-hidden="true" />
      <SlideFrame />

      <div className={styles.stageRoot}>
        {/* Filigrane architectural d'arche marocaine */}
        <div className={styles.archWatermark} aria-hidden="true">
          <svg viewBox="0 0 600 760" fill="none">
            <path
              d="M80 760V340C80 185 182 78 300 42C418 78 520 185 520 340V760"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <path
              d="M112 760V348C112 212 198 118 300 84C402 118 488 212 488 348V760"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="6 10"
            />
          </svg>
        </div>

        {/* Repère éditorial supérieur qui s'adapte à la phase */}
        <div className={styles.topBar}>
          <div className={styles.topLeft}>
            <span className={styles.topTag}>II · Composantes</span>
            <span className={styles.topRule} aria-hidden="true" />
            <span className={styles.topEyebrow}>
              L&apos;équipement traditionnel
            </span>
          </div>
          <div className={styles.topRightStack}>
            <span
              className={`${styles.topRightLabel} ${styles.topRightAr} ${styles.topRightIntro}`}
              dir="rtl"
              lang="ar"
            >
              العتاد التقليدي
            </span>
            <span className={`${styles.topRightLabel} ${styles.topRightHorse}`}>
              01 · Le cheval
            </span>
            <span className={`${styles.topRightLabel} ${styles.topRightRider}`}>
              02 · Le cavalier
            </span>
          </div>
        </div>

        {/* EN-TÊTE 1 : Accroche & Diptyque */}
        <header className={styles.heroHeader}>
          <p className={styles.heroKicker}>
            <span className={styles.heroDiamond} aria-hidden="true" />
            Deux parures, une seule tradition
            <span className={styles.heroDiamond} aria-hidden="true" />
          </p>
          <h1 className={styles.heroTitle}>Une tradition, deux parures</h1>
          <div className={styles.heroRuleWrap} aria-hidden="true">
            <span className={styles.heroRuleLine} />
            <MoroccanStar className={styles.heroRuleStar} strokeWidth={4} />
            <span
              className={`${styles.heroRuleLine} ${styles.heroRuleLineRight}`}
            />
          </div>
          <p className={styles.heroSubtitle}>
            L&apos;équipement du cheval et du cavalier
          </p>
        </header>

        {/* EN-TÊTE 2 : Phase Cheval (sans titre arabe) */}
        <header className={`${styles.phaseHeader} ${styles.phaseHeaderHorse}`}>
          <h2 className={styles.phaseTitleFr}>
            Les éléments du harnachement traditionnel
          </h2>
          <div className={styles.phaseRule} aria-hidden="true" />
        </header>

        {/* EN-TÊTE 3 : Phase Cavalier (sans titre arabe) */}
        <header className={`${styles.phaseHeader} ${styles.phaseHeaderRider}`}>
          <h2 className={styles.phaseTitleFr}>
            L&apos;équipement traditionnel du cavalier
          </h2>
          <div
            className={`${styles.phaseRule} ${styles.phaseRuleEmerald}`}
            aria-hidden="true"
          />
        </header>

        {/* Rose dorée rotative derrière le portrait actif au centre */}
        <div className={styles.centerCompassWrap} aria-hidden="true">
          <div className={styles.centerAura} />
          <svg
            viewBox="0 0 676 676"
            fill="none"
            className={styles.compassSvg}
          >
            <g className={styles.compassRingSpin}>
              <circle
                cx="338"
                cy="338"
                r="318"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="4 10"
                opacity="0.52"
              />
              <polygon
                points="338,14 343,20 338,26 333,20"
                fill="currentColor"
                opacity="0.72"
              />
              <polygon
                points="338,650 343,656 338,662 333,656"
                fill="currentColor"
                opacity="0.72"
              />
              <polygon
                points="14,338 20,333 26,338 20,343"
                fill="currentColor"
                opacity="0.72"
              />
              <polygon
                points="650,338 656,333 662,338 656,343"
                fill="currentColor"
                opacity="0.72"
              />
            </g>
            <circle
              cx="338"
              cy="338"
              r="268"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.24"
            />
          </svg>
        </div>

        {/* TEXTES LATÉRAUX DU DIPTYQUE (Intro f=0..2 et Pont f=9) */}
        <div className={`${styles.diptychCopy} ${styles.diptychCopyLeft}`}>
          <div className={styles.stepBadge}>
            <span className={styles.stepNum}>01</span>
            <span className={styles.stepDash} aria-hidden="true" />
            <span className={styles.stepArabic} dir="rtl" lang="ar">
              عتاد الفرس
            </span>
          </div>
          <div
            className={`${styles.editorialRule} ${styles.editorialRuleHorse}`}
            aria-hidden="true"
          />
          <h2 className={styles.ensembleTitleFr}>La parure du cheval</h2>
          <p className={styles.ensembleDesc}>
            Selle traditionnelle, harnachement et étriers.
          </p>
        </div>

        <div className={`${styles.diptychCopy} ${styles.diptychCopyRight}`}>
          <div className={styles.stepBadge}>
            <span className={styles.stepNum}>02</span>
            <span className={styles.stepDash} aria-hidden="true" />
            <span
              className={`${styles.stepArabic} ${styles.stepArabicRider}`}
              dir="rtl"
              lang="ar"
            >
              عتاد الفارس
            </span>
          </div>
          <div
            className={`${styles.editorialRule} ${styles.editorialRuleRider}`}
            aria-hidden="true"
          />
          <h2
            className={`${styles.ensembleTitleFr} ${styles.ensembleTitleRider}`}
          >
            La tenue du cavalier
          </h2>
          <p className={styles.ensembleDesc}>
            Vêtements traditionnels et accessoires de la tenue équestre.
          </p>
        </div>

        {/* AXE CENTRAL DORÉ DU DIPTYQUE (f=2 & f=9) */}
        <div className={styles.unityAxis} aria-hidden="true">
          <span className={styles.unityVertLine} />
          <span className={styles.unityHorizLine} />
          <span className={styles.unityMedallion}>
            <MoroccanStar className={styles.unityStar} strokeWidth={4} />
          </span>
        </div>

        {/* PORTRAIT HÉROS 1 — LE CHEVAL (glisse du diptyque au centre exact) */}
        <div className={styles.horsePortraitShell} aria-hidden="true">
          <div className={styles.heroPhotoFrame}>
            <Image
              src={equipementChevalImg}
              alt="Portrait du cheval de Tbourida équipé de son harnachement traditionnel"
              fill
              sizes="540px"
              quality={85}
              className={styles.heroHorseImg}
            />
            <div className={styles.heroPhotoScrim} />
            <div className={styles.heroPhotoCorner}>
              <span className={styles.cornerIndex}>01</span>
              <span className={styles.cornerAr} dir="rtl" lang="ar">
                عتاد الفرس
              </span>
            </div>
            <span className={`${styles.zoneSpot} ${styles.spotLjam}`} />
            <span className={`${styles.zoneSpot} ${styles.spotEddir}`} />
            <span className={`${styles.zoneSpot} ${styles.spotSerj}`} />
            <span className={`${styles.zoneSpot} ${styles.spotRkabates}`} />
          </div>
        </div>

        {/* PORTRAIT HÉROS 2 — LE CAVALIER (glisse du diptyque au centre exact) */}
        <div className={styles.riderPortraitShell} aria-hidden="true">
          <div className={styles.heroPhotoFrame}>
            <Image
              src={equipementCavalierImg}
              alt="Portrait du cavalier de Tbourida dans sa tenue traditionnelle avec sa Mekḥla et ses bottes TMAG"
              fill
              sizes="480px"
              quality={85}
              className={styles.heroRiderImg}
            />
            <div className={styles.heroPhotoScrim} />
            <div className={styles.heroPhotoCorner}>
              <span className={styles.cornerIndex}>02</span>
              <span className={styles.cornerAr} dir="rtl" lang="ar">
                عتاد الفارس
              </span>
            </div>
            <span className={`${styles.zoneSpot} ${styles.spotHabillement}`} />
            <span className={`${styles.zoneSpot} ${styles.spotTmag}`} />
            <span className={`${styles.zoneSpot} ${styles.spotMekhla}`} />
          </div>
        </div>

        {/* LIGNES SVG — CHEVAL (f=4..8) */}
        <svg
          viewBox="0 0 1920 1080"
          className={`${styles.leadersSvg} ${styles.horseLeadersSvg}`}
          aria-hidden="true"
        >
          {HORSE_TACK_COMPONENTS.map((item) => (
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
              <circle
                cx={item.endX}
                cy={item.endY}
                r="3.5"
                className={styles.leaderEndDot}
              />
            </g>
          ))}
        </svg>

        {/* LIGNES SVG — CAVALIER (f=11..15) */}
        <svg
          viewBox="0 0 1920 1080"
          className={styles.leadersSvg}
          aria-hidden="true"
        >
          {RIDER_LEADERS.map((leader) => (
            <g
              key={leader.id}
              className={`${styles.leaderGroup} ${leader.leaderClass}`}
            >
              <path d={leader.pathD} className={styles.leaderPath} />
              <circle
                cx={leader.anchorX}
                cy={leader.anchorY}
                r="9"
                className={styles.leaderRing}
              />
              <circle
                cx={leader.anchorX}
                cy={leader.anchorY}
                r="4"
                className={styles.leaderDot}
              />
              <circle
                cx={leader.endX}
                cy={leader.endY}
                r="3.5"
                className={styles.leaderEndDot}
              />
            </g>
          ))}
        </svg>

        {/* ── DÉCLENCHEURS DE PHASE & FRAGMENTS REVEAL.JS (0 → 15) ─────── */}

        {/* f=0 : Entrée du cheval seul (diptyque étape 1) */}
        <span
          className={`fragment custom ${styles.phaseTrigger}`}
          data-fragment-index="0"
          aria-hidden="true"
        />

        {/* f=1 : Entrée du cavalier (diptyque complet) */}
        <span
          className={`fragment custom ${styles.phaseTrigger}`}
          data-fragment-index="1"
          aria-hidden="true"
        />

        {/* f=2 : Révélation centrale + transition vers le cheval */}
        <div
          className={`fragment custom ${styles.bottomBand} ${styles.bandIntroBridge}`}
          data-fragment-index="2"
        >
          <div className={styles.bandInner}>
            <MoroccanStar className={styles.bandStar} strokeWidth={4} />
            <p className={styles.bandText}>
              «&nbsp;Avant le départ de la Sorba, chaque détail compte…{" "}
              <span className={styles.bandAccent}>
                Commençons par le cheval.
              </span>
              &nbsp;»
            </p>
            <MoroccanStar className={styles.bandStar} strokeWidth={4} />
          </div>
        </div>

        {/* f=3 : Glissement du cheval au centre exact */}
        <span
          className={`fragment custom ${styles.phaseTrigger}`}
          data-fragment-index="3"
          aria-hidden="true"
        />

        {/* f=4..7 : Les 4 composants du cheval autour du portrait central */}
        {HORSE_TACK_COMPONENTS.map((item) => (
          <article
            key={item.id}
            className={`fragment custom ${styles.detailCard} ${styles.horseCard} ${item.posClass} ${item.extraCardClass ?? ""}`}
            data-fragment-index={item.fragmentIndex}
          >
            <div
              className={`${styles.cardRow} ${item.rowStretch ? styles.cardRowStretch : ""}`}
            >
              <div
                className={`${styles.thumbWrap} ${item.maskClass} ${item.thumbClass}`}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="280px"
                  quality={85}
                  className={`${styles.thumbImg} ${item.imgClass}`}
                />
              </div>
              <div className={styles.cardBody}>
                <div className={styles.topRow}>
                  <div className={styles.indexGroup}>
                    <span className={styles.itemNum}>{item.number}</span>
                    {item.centralPill ? (
                      <span className={styles.centralPill}>
                        {item.centralPill}
                      </span>
                    ) : null}
                  </div>
                  <span className={styles.itemAr} dir="rtl" lang="ar">
                    {item.arabicName}
                  </span>
                </div>
                <div className={styles.itemRule} aria-hidden="true" />
                <h3 className={styles.itemTitleFr}>{item.titleFr}</h3>
                <p className={styles.itemDesc}>{item.description}</p>
                {item.secondaryDesc ? (
                  <p
                    className={`${styles.itemDesc} ${styles.itemDescSecondary}`}
                  >
                    {item.secondaryDesc}
                  </p>
                ) : null}
                {item.keywords ? (
                  <div className={styles.keywordsRow}>
                    {item.keywords.map((kw) => (
                      <span key={kw} className={styles.keywordTag}>
                        {kw}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </article>
        ))}

        {/* f=8 : Vue d'ensemble Cheval centrée sur le Serj */}
        <div
          className={`fragment custom ${styles.bottomBand}`}
          data-fragment-index="8"
        >
          <div className={styles.bandInner}>
            <MoroccanStar className={styles.bandStar} strokeWidth={4} />
            <p className={styles.bandText}>
              Autour du{" "}
              <span className={styles.bandAccent}>Serj (السرج)</span>, chaque
              élément s&apos;intègre pour former une parure harmonieuse.
            </p>
            <MoroccanStar className={styles.bandStar} strokeWidth={4} />
          </div>
        </div>

        {/* f=9 : Retour fluide au diptyque, projecteur sur le cavalier */}
        <div
          className={`fragment custom ${styles.bottomBand}`}
          data-fragment-index="9"
        >
          <div className={styles.bandInner}>
            <MoroccanStar className={styles.bandStar} strokeWidth={4} />
            <p className={styles.bandText}>
              Après la parure du cheval, découvrons{" "}
              <span className={styles.bandAccentEmerald}>
                la tenue traditionnelle du cavalier
              </span>
              …
            </p>
            <MoroccanStar className={styles.bandStar} strokeWidth={4} />
          </div>
        </div>

        {/* f=10 : Glissement du cavalier au centre exact */}
        <span
          className={`fragment custom ${styles.phaseTrigger}`}
          data-fragment-index="10"
          aria-hidden="true"
        />

        {/* f=11 : Cavalier 01 — الزي التقليدي | L'habillement traditionnel */}
        <article
          className={`fragment custom ${styles.detailCard} ${styles.riderCard} ${styles.posHabillement}`}
          data-fragment-index="11"
        >
          <div className={styles.cardRow}>
            <div
              className={`${styles.thumbWrap} ${styles.maskLeft} ${styles.thumbHabillement}`}
            >
              <Image
                src={cavalierHabillementImg}
                alt="Cavaliers de Tbourida en tenue traditionnelle illustrant la diversité régionale de l’habillement"
                fill
                sizes="300px"
                quality={85}
                className={`${styles.thumbImg} ${styles.imgHabillement}`}
              />
            </div>
            <div className={styles.cardBody}>
              <div className={styles.topRow}>
                <span className={styles.itemNum}>01</span>
                <span
                  className={`${styles.itemAr} ${styles.itemArCompact}`}
                  dir="rtl"
                  lang="ar"
                >
                  الزي التقليدي
                </span>
              </div>
              <div className={styles.itemRule} aria-hidden="true" />
              <h3 className={styles.itemTitleFr}>
                L&apos;habillement traditionnel
              </h3>
              <p className={styles.itemDesc}>
                L&apos;habillement varie selon l&apos;identité régionale de la
                Sorba et l&apos;école ou le style de Tbourida qu&apos;elle
                pratique.
              </p>
            </div>
          </div>
          <div className={styles.regionalStrip}>
            <span className={styles.regionalLabel}>
              Nous citons à titre d&apos;exemple
            </span>
            <div className={styles.regionalPills}>
              {REGIONAL_STYLES.map((name) => (
                <span key={name} className={styles.regionalPill}>
                  {name}
                </span>
              ))}
            </div>
          </div>
        </article>

        {/* f=12 : Cavalier 02 — التماڭ | TMAG */}
        <article
          className={`fragment custom ${styles.detailCard} ${styles.riderCard} ${styles.posTmag}`}
          data-fragment-index="12"
        >
          <div className={styles.cardRow}>
            <div
              className={`${styles.thumbWrap} ${styles.maskZoom} ${styles.thumbTmag}`}
            >
              <Image
                src={cavalierTmagImg}
                alt="TMAG, chaussure montante traditionnelle en cuir brodé du cavalier de Tbourida"
                fill
                sizes="300px"
                quality={85}
                className={`${styles.thumbImg} ${styles.imgTmag}`}
              />
            </div>
            <div className={styles.cardBody}>
              <div className={styles.topRow}>
                <span className={styles.itemNum}>02</span>
                <span className={styles.itemAr} dir="rtl" lang="ar">
                  التماڭ
                </span>
              </div>
              <div className={styles.itemRule} aria-hidden="true" />
              <h3 className={styles.itemTitleFr}>
                TMAG · La chaussure traditionnelle
              </h3>
              <p className={styles.itemDesc}>
                Chaussure traditionnelle du cavalier de Tbourida, à la forme
                montante caractéristique, conçue pour la tenue équestre.
              </p>
            </div>
          </div>
        </article>

        {/* f=13 : Cavalier 03 — المكحلة | La Mekḥla */}
        <article
          className={`fragment custom ${styles.detailCard} ${styles.riderCard} ${styles.posMekhla}`}
          data-fragment-index="13"
        >
          <div className={styles.cardRow}>
            <div
              className={`${styles.thumbWrap} ${styles.maskTop} ${styles.thumbMekhla}`}
            >
              <Image
                src={cavalierMekhlaImg}
                alt="La Mekḥla (المكحلة), fusil traditionnel orné associé à la prestation de Tbourida"
                fill
                sizes="180px"
                quality={85}
                className={`${styles.thumbImg} ${styles.imgMekhla}`}
              />
            </div>
            <div className={styles.cardBody}>
              <div className={styles.topRow}>
                <span className={styles.itemNum}>03</span>
                <span className={styles.itemAr} dir="rtl" lang="ar">
                  المكحلة
                </span>
              </div>
              <div className={styles.itemRule} aria-hidden="true" />
              <h3 className={styles.itemTitleFr}>La Mekḥla</h3>
              <p className={styles.itemDesc}>
                Fusil traditionnel associé à la prestation de Tbourida, pièce
                emblématique de son identité visuelle.
              </p>
              <div className={styles.keywordsRow}>
                <span className={styles.keywordTag}>
                  Prestation traditionnelle
                </span>
                <span className={styles.keywordTag}>Identité visuelle</span>
              </div>
            </div>
          </div>
        </article>

        {/* f=14 : Cavalier 04 — سْكِين | Sekine (sobre) */}
        <article
          className={`fragment custom ${styles.detailCard} ${styles.riderCard} ${styles.posSekine}`}
          data-fragment-index="14"
        >
          <div className={styles.cardRow}>
            <div
              className={`${styles.thumbWrap} ${styles.maskBottom} ${styles.thumbSekine}`}
            >
              <Image
                src={cavalierSekineImg}
                alt="Sekine (سْكِين), attribut traditionnel du cavalier de Tbourida"
                fill
                sizes="140px"
                quality={85}
                className={`${styles.thumbImg} ${styles.imgSekine}`}
              />
            </div>
            <div className={styles.cardBody}>
              <div className={styles.topRow}>
                <span className={styles.itemNum}>04</span>
                <span
                  className={`${styles.itemAr} ${styles.itemArHero}`}
                  dir="rtl"
                  lang="ar"
                >
                  سْكِين
                </span>
              </div>
              <div className={styles.itemRule} aria-hidden="true" />
              <h3
                className={`${styles.itemTitleFr} ${styles.itemTitleLarge}`}
              >
                Sekine
              </h3>
              <p className={styles.itemSubtleNote}>
                Appellation traditionnelle
              </p>
            </div>
          </div>
        </article>

        {/* f=15 : Composition finale autour du cavalier */}
        <div
          className={`fragment custom ${styles.bottomBand}`}
          data-fragment-index="15"
        >
          <div className={styles.bandInner}>
            <MoroccanStar className={styles.bandStar} strokeWidth={4} />
            <p className={styles.bandText}>
              <span className={styles.bandAccentEmerald}>
                Habillement régional
              </span>
              , <span className={styles.bandAccent}>TMAG</span>,{" "}
              <span className={styles.bandAccent}>Mekḥla</span> et{" "}
              <span className={styles.bandAccent}>Sekine</span> composent
              l&apos;allure traditionnelle du cavalier.
            </p>
            <MoroccanStar className={styles.bandStar} strokeWidth={4} />
          </div>
        </div>

        {/* Repère d'acte en pied de diapositive */}
        <div className={styles.actBar} aria-hidden="true">
          <span className={`${styles.actPill} ${styles.actIntro}`}>
            <span className={styles.actDot} />
            <span>Deux parures</span>
          </span>
          <span className={styles.actSep} />
          <span className={`${styles.actPill} ${styles.actHorse}`}>
            <span className={styles.actDot} />
            <span>Le cheval</span>
          </span>
          <span className={styles.actSep} />
          <span className={`${styles.actPill} ${styles.actRider}`}>
            <span className={styles.actDot} />
            <span>Le cavalier</span>
          </span>
        </div>
      </div>
    </Slide>
  );
}
