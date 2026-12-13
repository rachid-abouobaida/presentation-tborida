import Image, { type StaticImageData } from "next/image";

import GoldDivider from "@/components/ui/GoldDivider";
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
import bridleDetailImg from "@/public/images/cheval-bergui-mahrouq.jpg";
import riderBootsImg from "@/public/images/equipement-bott.jpeg";
import tentHeritageImg from "@/public/images/bg-slide0.jpeg";

import cavalierStyles from "./EquipementCavalierSlide.module.css";
import chevalStyles from "./EquipementChevalSlide.module.css";
import introStyles from "./EquipementIntroSlide.module.css";
import styles from "./EquipementSlides.module.css";

const SERJ_IMG_SRC = "/images/serj.avif";

/**
 * Slide 14 — « Une tradition, deux parures » (العتاد التقليدي)
 * Mise en scène narrative en 5 séquences synchronisées avec Reveal.js.
 */
export function EquipementIntroSlide() {
  return (
    <Slide
      id="equipement-intro"
      notes={
        <>
          <p>
            <strong>Séquence 1 — L&apos;accroche (entrée) :</strong> Laisser le
            titre « Une tradition, deux parures » s&apos;installer au centre de
            l&apos;écran : annoncer que l&apos;équipement traditionnel de la
            Tbourida repose sur deux ensembles complémentaires.
          </p>
          <p>
            <strong>Clic 1 — Le cheval (01 — عتاد الفرس) :</strong> Le titre
            glisse en en-tête et la parure du cheval apparaît au cœur de la
            scène : selle traditionnelle, harnachement et étriers.
          </p>
          <p>
            <strong>Clic 2 — Le cavalier (02 — عتاد الفارس) :</strong> Le cheval
            s&apos;efface vers la gauche pendant que la tenue du cavalier entre
            depuis la droite pour former un diptyque équilibré.
          </p>
          <p>
            <strong>Clic 3 — La révélation :</strong> L&apos;étoile marocaine
            dorée relie visuellement les deux parures et la phrase de transition
            apparaît : « Avant le départ de la Sorba, chaque détail compte…
            Commençons par le cheval. »
          </p>
          <p>
            <strong>Clic 4 — Immersion vers le slide suivant :</strong> La
            caméra se rapproche de la parure du cheval pour préparer
            l&apos;entrée dans le détail du harnachement au slide 15.
          </p>
        </>
      }
    >
      <div className={introStyles.bgAtmosphere} aria-hidden="true" />
      <div className={introStyles.grain} aria-hidden="true" />
      <div className={introStyles.sunGlow} aria-hidden="true" />
      <SlideFrame />

      <div className={introStyles.stageRoot}>
        {/* Filigrane architectural d'arche marocaine */}
        <div className={introStyles.archWatermark} aria-hidden="true">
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

        {/* Repère éditorial sobre */}
        <div className={introStyles.topBar}>
          <div className={introStyles.topLeft}>
            <span className={introStyles.topTag}>II · Composantes</span>
            <span className={introStyles.topRule} aria-hidden="true" />
            <span className={introStyles.topEyebrow}>
              L&apos;équipement traditionnel
            </span>
          </div>
          <span className={introStyles.topRight} dir="rtl" lang="ar">
            العتاد التقليدي
          </span>
        </div>

        {/* SÉQUENCE 1 — Accroche centrée qui se mue en en-tête dès le clic 1 */}
        <header className={introStyles.heroHeader}>
          <p className={introStyles.heroKicker}>
            <span className={introStyles.heroDiamond} aria-hidden="true" />
            Deux parures, une seule tradition
            <span className={introStyles.heroDiamond} aria-hidden="true" />
          </p>
          <h1 className={introStyles.heroTitle}>
            Une tradition, deux parures
          </h1>
          <div className={introStyles.heroRuleWrap} aria-hidden="true">
            <span className={introStyles.heroRuleLine} />
            <MoroccanStar
              className={introStyles.heroRuleStar}
              strokeWidth={4}
            />
            <span
              className={`${introStyles.heroRuleLine} ${introStyles.heroRuleLineRight}`}
            />
          </div>
          <p className={introStyles.heroSubtitle}>
            L&apos;équipement du cheval et du cavalier
          </p>
        </header>

        {/* SCÈNE DIPTYQUE — SÉQUENCES 2, 3, 4 & 5 */}
        <div className={introStyles.diptychStage}>
          {/* SÉQUENCE 2 (fragment 0) — 01 — عتاد الفرس */}
          <article
            className={`fragment custom ${introStyles.horseEnsemble}`}
            data-fragment-index="0"
          >
            <div
              className={`${introStyles.editorialBlock} ${introStyles.editorialLeft}`}
            >
              <div className={introStyles.stepBadge}>
                <span className={introStyles.stepNum}>01</span>
                <span className={introStyles.stepDash} aria-hidden="true" />
                <span className={introStyles.stepArabic} dir="rtl" lang="ar">
                  عتاد الفرس
                </span>
              </div>
              <div
                className={`${introStyles.editorialRule} ${introStyles.editorialRuleHorse}`}
                aria-hidden="true"
              />
              <h2 className={introStyles.ensembleTitleFr}>
                La parure du cheval
              </h2>
              <p className={introStyles.ensembleDesc}>
                Selle traditionnelle, harnachement et étriers.
              </p>
            </div>

            <div
              className={`${introStyles.photoShell} ${introStyles.horsePhotoShell}`}
            >
              <div className={introStyles.photoHalo} aria-hidden="true" />
              <div
                className={`${introStyles.photoFrame} ${introStyles.horseFrame}`}
              >
                <Image
                  src={equipementChevalImg}
                  alt="La parure traditionnelle du cheval de Tbourida : bride ornée, poitrail brodé et selle"
                  fill
                  sizes="540px"
                  quality={85}
                  className={introStyles.horseImg}
                />
                <div className={introStyles.photoScrim} aria-hidden="true" />
                <div className={introStyles.photoCornerLabel}>
                  <span className={introStyles.photoCornerIndex}>01</span>
                  <span
                    className={introStyles.photoCornerAr}
                    dir="rtl"
                    lang="ar"
                  >
                    عتاد الفرس
                  </span>
                </div>
              </div>
            </div>
          </article>

          {/* AXE DE LIAISON CENTRAL (révélé en Séquence 4) */}
          <div className={introStyles.unityAxis} aria-hidden="true">
            <span className={introStyles.unityVertLine} />
            <span className={introStyles.unityHorizLine} />
            <span className={introStyles.unityMedallion}>
              <MoroccanStar
                className={introStyles.unityStar}
                strokeWidth={4}
              />
            </span>
          </div>

          {/* SÉQUENCE 3 (fragment 1) — 02 — عتاد الفارس */}
          <article
            className={`fragment custom ${introStyles.riderEnsemble}`}
            data-fragment-index="1"
          >
            <div className={introStyles.photoShell}>
              <div className={introStyles.photoHalo} aria-hidden="true" />
              <div
                className={`${introStyles.photoFrame} ${introStyles.riderFrame}`}
              >
                <Image
                  src={equipementCavalierImg}
                  alt="La tenue traditionnelle du cavalier de Tbourida : vêtements brodés, chkara et fusil traditionnel"
                  fill
                  sizes="540px"
                  quality={85}
                  className={introStyles.riderImg}
                />
                <div className={introStyles.photoScrim} aria-hidden="true" />
                <div className={introStyles.photoCornerLabel}>
                  <span className={introStyles.photoCornerIndex}>02</span>
                  <span
                    className={introStyles.photoCornerAr}
                    dir="rtl"
                    lang="ar"
                  >
                    عتاد الفارس
                  </span>
                </div>
              </div>
            </div>

            <div
              className={`${introStyles.editorialBlock} ${introStyles.editorialRight}`}
            >
              <div className={introStyles.stepBadge}>
                <span className={introStyles.stepNum}>02</span>
                <span className={introStyles.stepDash} aria-hidden="true" />
                <span
                  className={`${introStyles.stepArabic} ${introStyles.stepArabicRider}`}
                  dir="rtl"
                  lang="ar"
                >
                  عتاد الفارس
                </span>
              </div>
              <div
                className={`${introStyles.editorialRule} ${introStyles.editorialRuleRider}`}
                aria-hidden="true"
              />
              <h2
                className={`${introStyles.ensembleTitleFr} ${introStyles.ensembleTitleRider}`}
              >
                La tenue du cavalier
              </h2>
              <p className={introStyles.ensembleDesc}>
                Vêtements traditionnels et accessoires de la tenue équestre.
              </p>
            </div>
          </article>
        </div>

        {/* SÉQUENCE 4 (fragment 2) — Révélation & phrase de transition finale */}
        <div
          className={`fragment custom ${introStyles.transitionStage}`}
          data-fragment-index="2"
        >
          <div className={introStyles.transitionRibbon}>
            <MoroccanStar
              className={introStyles.transitionStar}
              strokeWidth={4}
            />
            <p className={introStyles.transitionText}>
              «&nbsp;Avant le départ de la Sorba, chaque détail compte…{" "}
              <span className={introStyles.transitionAccent}>
                Commençons par le cheval.
              </span>
              &nbsp;»
            </p>
            <MoroccanStar
              className={introStyles.transitionStar}
              strokeWidth={4}
            />
          </div>
        </div>

        {/* SÉQUENCE 5 (fragment 3) — Déclencheur d'approche immersive sur le cheval */}
        <span
          className={`fragment custom ${introStyles.focusHorseTrigger}`}
          data-fragment-index="3"
          aria-hidden="true"
        />

        {/* Indicateur discret synchronisé sur les 5 séquences */}
        <div className={introStyles.stepDots} aria-hidden="true">
          <span className={`${introStyles.dot} ${introStyles.dot0}`} />
          <span className={`${introStyles.dot} ${introStyles.dot1}`} />
          <span className={`${introStyles.dot} ${introStyles.dot2}`} />
          <span className={`${introStyles.dot} ${introStyles.dot3}`} />
          <span className={`${introStyles.dot} ${introStyles.dot4}`} />
        </div>
      </div>
    </Slide>
  );
}

type HorseTackComponent = {
  id: string;
  fragmentIndex: number;
  number: string;
  arabicName: string;
  titleFr: string;
  description?: string;
  secondaryDesc?: string;
  keywords?: readonly string[];
  centralPill?: string;
  image: StaticImageData;
  alt: string;
  sideClass: string;
  posClass: string;
  extraCardClass?: string;
  thumbClass: string;
  imgClass: string;
  arabicClass?: string;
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
    fragmentIndex: 0,
    number: "01",
    arabicName: "اللجام",
    titleFr: "Ljam · Le harnachement de conduite",
    description:
      "Équipement permettant de guider et de maîtriser le cheval, également orné en harmonie avec la selle.",
    keywords: ["Conduite", "Maîtrise", "Ornementation"],
    image: equipementChevalLjamImg,
    alt: "Détail du Ljam (اللجام), harnachement de tête brodé et orné de pompons",
    sideClass: chevalStyles.sideLeft,
    posClass: chevalStyles.posLjam,
    thumbClass: chevalStyles.thumbLjam,
    imgClass: chevalStyles.imgLjam,
    leaderClass: chevalStyles.leader0,
    pathD: "M 797 440 L 696 330 L 632 330",
    anchorX: 797,
    anchorY: 440,
    endX: 632,
    endY: 330,
  },
  {
    id: "eddir",
    fragmentIndex: 1,
    number: "02",
    arabicName: "الدِّير",
    titleFr: "Eddir · Élément du harnachement",
    description:
      "Élément du harnachement placé sur la poitrine du cheval, contribuant au maintien et à la fixation du Sell.",
    secondaryDesc:
      "",
    image: equipementChevalEddirImg,
    alt: "Détail d’Eddir (الدِّير), élément brodé du harnachement sur le poitrail du cheval",
    sideClass: chevalStyles.sideLeft,
    posClass: chevalStyles.posEddir,
    thumbClass: chevalStyles.thumbEddir,
    imgClass: chevalStyles.imgEddir,
    leaderClass: chevalStyles.leader1,
    pathD: "M 936 616 L 716 664 L 656 664",
    anchorX: 936,
    anchorY: 616,
    endX: 656,
    endY: 664,
  },
  {
    id: "serj",
    fragmentIndex: 2,
    number: "03",
    arabicName: "السرج",
    titleFr: "Serj · La selle traditionnelle",
    description:
      "Pièce centrale de la parure du cheval, mêlant forme traditionnelle, riches broderies et intégration harmonieuse au harnachement.",
    keywords: ["Tradition", "Broderies & ornements", "Cœur du harnachement"],
    centralPill: "Pièce centrale",
    image: serjDetailImg,
    alt: "Serj (السرج), selle traditionnelle marocaine richement brodée d’or et de carmin",
    sideClass: chevalStyles.sideRight,
    posClass: chevalStyles.posSerj,
    extraCardClass: chevalStyles.cardSerj,
    thumbClass: chevalStyles.thumbSerj,
    imgClass: chevalStyles.imgSerj,
    leaderClass: chevalStyles.leader2,
    pathD: "M 1118 334 L 1228 330 L 1288 330",
    anchorX: 1118,
    anchorY: 334,
    endX: 1288,
    endY: 330,
  },
  {
    id: "rkabates",
    fragmentIndex: 3,
    number: "04",
    arabicName: "الركَّابات",
    titleFr: "Rkābates · Les étriers",
    description:
      "Éléments associés à la selle, permettant au cavalier de prendre appui durant la prestation.",
    image: rekabatesImg,
    alt: "Rkābates (الركَّابات), étriers traditionnels associés à la selle de Tbourida",
    sideClass: chevalStyles.sideRight,
    posClass: chevalStyles.posRkabates,
    thumbClass: chevalStyles.thumbRkabates,
    imgClass: chevalStyles.imgRkabates,
    leaderClass: chevalStyles.leader3,
    pathD: "M 1157 628 L 1216 652 L 1264 652",
    anchorX: 1157,
    anchorY: 628,
    endX: 1264,
    endY: 652,
  },
];

/**
 * Slide 15 — عتاد الفرس : L’équipement du cheval
 * Planche illustrée interactive autour du portrait central du cheval équipé.
 */
export function EquipementChevalSlide() {
  return (
    <Slide
      id="equipement-cheval"
      notes={
        <>
          <p>
            <strong>Séquence 1 — Le cheval au centre (entrée) :</strong> Laisser
            l&apos;audience observer le portrait du cheval équipé avant de
            détailler les quatre pièces du harnachement traditionnel.
          </p>
          <p>
            <strong>Clic 1 — 01 اللجام (Ljam) :</strong> Montrer le harnachement
            de conduite permettant de guider et maîtriser le cheval, orné en
            harmonie avec la selle.
          </p>
          <p>
            <strong>Clic 2 — 02 الدِّير (Eddir) :</strong> Présenter cette pièce
            placée sur la poitrine du cheval pour l&apos;ornementer et compléter
            sa parure traditionnelle, reconnaissable à ses broderies, motifs
            décoratifs et franges colorées.
          </p>
          <p>
            <strong>Clic 3 — 03 السرج (Serj) :</strong> Mettre en valeur la
            selle traditionnelle comme élément central de la parure, avec ses
            broderies et son intégration dans l&apos;ensemble du harnachement.
          </p>
          <p>
            <strong>Clic 4 — 04 الركَّابات (Rkābates) :</strong> Présenter les
            étriers associés à la selle permettant au cavalier de prendre appui.
          </p>
          <p>
            <strong>Clic 5 — Vue d&apos;ensemble :</strong> Montrer comment les
            quatre éléments s&apos;organisent autour du Serj pour former une
            parure cohérente.
          </p>
          <p>
            <strong>Clic 6 — Transition :</strong> Annoncer la découverte de la
            tenue traditionnelle du cavalier (عتاد الفارس) sur le slide suivant.
          </p>
        </>
      }
    >
      <div className={chevalStyles.bgAtmosphere} aria-hidden="true" />
      <div className={chevalStyles.grain} aria-hidden="true" />
      <div className={chevalStyles.sunGlow} aria-hidden="true" />
      <SlideFrame />

      <div className={chevalStyles.stageRoot}>
        {/* Repères éditoriaux discrets */}
        <div className={chevalStyles.topBar}>
          <div className={chevalStyles.topLeft}>
            <span className={chevalStyles.topTag}>II · Composantes</span>
            <span className={chevalStyles.topRule} aria-hidden="true" />
            <span className={chevalStyles.topEyebrow}>
              L&apos;équipement du cheval
            </span>
          </div>
          <span className={chevalStyles.topRight}>01 · Le cheval</span>
        </div>

        {/* En-tête centré (Séquence 1) */}
        <header className={chevalStyles.header}>
          <h1 className={chevalStyles.titleAr} dir="rtl" lang="ar">
            عتاد الفرس
          </h1>
          <p className={chevalStyles.subtitle}>
            Les éléments du harnachement traditionnel
          </p>
          <div className={chevalStyles.headerRule} aria-hidden="true" />
        </header>

        {/* Portrait central du cheval équipé + halo et repères anatomiques */}
        <div className={chevalStyles.centerStage} aria-hidden="true">
          <div className={chevalStyles.portraitAura} />
          <svg
            viewBox="0 0 670 670"
            fill="none"
            className={chevalStyles.compassSvg}
          >
            <g className={chevalStyles.compassRingSpin}>
              <circle
                cx="335"
                cy="335"
                r="316"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="4 10"
                opacity="0.52"
              />
              <polygon
                points="335,13 340,19 335,25 330,19"
                fill="currentColor"
                opacity="0.72"
              />
              <polygon
                points="335,645 340,651 335,657 330,651"
                fill="currentColor"
                opacity="0.72"
              />
              <polygon
                points="13,335 19,330 25,335 19,340"
                fill="currentColor"
                opacity="0.72"
              />
              <polygon
                points="645,335 651,330 657,335 651,340"
                fill="currentColor"
                opacity="0.72"
              />
            </g>
            <circle
              cx="335"
              cy="335"
              r="268"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.26"
            />
          </svg>

          <div className={chevalStyles.portraitFrame}>
            <Image
              src={equipementChevalImg}
              alt="Portrait central du cheval de Tbourida équipé de son harnachement traditionnel"
              fill
              sizes="540px"
              quality={85}
              className={chevalStyles.portraitImg}
            />
            <span
              className={`${chevalStyles.zoneSpot} ${chevalStyles.spotLjam}`}
            />
            <span
              className={`${chevalStyles.zoneSpot} ${chevalStyles.spotEddir}`}
            />
            <span
              className={`${chevalStyles.zoneSpot} ${chevalStyles.spotSerj}`}
            />
            <span
              className={`${chevalStyles.zoneSpot} ${chevalStyles.spotRkabates}`}
            />
          </div>
        </div>

        {/* Invite discrète affichée avant l'apparition du premier composant */}
        <p className={chevalStyles.initialPrompt}>
          Quatre pièces emblématiques composent la parure du cheval…
        </p>

        {/* Lignes de repérage SVG animées depuis le portrait central */}
        <svg
          viewBox="0 0 1920 1080"
          className={chevalStyles.leadersSvg}
          aria-hidden="true"
        >
          {HORSE_TACK_COMPONENTS.map((item) => (
            <g
              key={item.id}
              className={`${chevalStyles.leaderGroup} ${item.leaderClass}`}
            >
              <path d={item.pathD} className={chevalStyles.leaderPath} />
              <circle
                cx={item.anchorX}
                cy={item.anchorY}
                r="9"
                className={chevalStyles.leaderRing}
              />
              <circle
                cx={item.anchorX}
                cy={item.anchorY}
                r="4"
                className={chevalStyles.leaderDot}
              />
              <circle
                cx={item.endX}
                cy={item.endY}
                r="3.5"
                className={chevalStyles.leaderEndDot}
              />
            </g>
          ))}
        </svg>

        {/* SÉQUENCE 2 (fragments 0 → 3) : Les 4 composants autour du cheval */}
        {HORSE_TACK_COMPONENTS.map((item) => (
          <article
            key={item.id}
            className={`fragment custom ${chevalStyles.partCard} ${item.sideClass} ${item.posClass} ${item.extraCardClass ?? ""}`}
            data-fragment-index={item.fragmentIndex}
          >
            <div className={`${chevalStyles.partThumb} ${item.thumbClass}`}>
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="280px"
                quality={85}
                className={`${chevalStyles.partThumbImg} ${item.imgClass}`}
              />
            </div>

            <div className={chevalStyles.partBody}>
              <div className={chevalStyles.partTopRow}>
                <div className={chevalStyles.partIndexGroup}>
                  <span className={chevalStyles.partNum}>{item.number}</span>
                  {item.centralPill ? (
                    <span className={chevalStyles.partCentralPill}>
                      {item.centralPill}
                    </span>
                  ) : null}
                </div>
                <span
                  className={`${chevalStyles.partAr} ${item.arabicClass ?? ""}`}
                  dir="rtl"
                  lang="ar"
                >
                  {item.arabicName}
                </span>
              </div>

              <div className={chevalStyles.partRule} aria-hidden="true" />

              <h2 className={chevalStyles.partTitleFr}>{item.titleFr}</h2>

              {item.description ? (
                <p className={chevalStyles.partDesc}>{item.description}</p>
              ) : null}

              {item.secondaryDesc ? (
                <p
                  className={`${chevalStyles.partDesc} ${chevalStyles.partDescSecondary}`}
                >
                  {item.secondaryDesc}
                </p>
              ) : null}

              {item.keywords ? (
                <div className={chevalStyles.keywordsRow}>
                  {item.keywords.map((kw) => (
                    <span key={kw} className={chevalStyles.keywordTag}>
                      {kw}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          </article>
        ))}

        {/* SÉQUENCE 3 (fragment 4) — Vue d'ensemble centrée autour du Serj */}
        <div
          className={`fragment custom ${chevalStyles.bottomBand} ${chevalStyles.bandOverview}`}
          data-fragment-index="4"
        >
          <div className={chevalStyles.bandInner}>
            <MoroccanStar className={chevalStyles.bandStar} strokeWidth={4} />
            <p className={chevalStyles.bandText}>
              Autour du{" "}
              <span className={chevalStyles.bandAccent}>Serj (السرج)</span>,
              chaque élément s&apos;intègre pour former une parure harmonieuse.
            </p>
            <MoroccanStar className={chevalStyles.bandStar} strokeWidth={4} />
          </div>
        </div>

        {/* SÉQUENCE 4 (fragment 5) — Transition fluide vers l'équipement du cavalier */}
        <div
          className={`fragment custom ${chevalStyles.bottomBand} ${chevalStyles.bandTransition}`}
          data-fragment-index="5"
        >
          <div className={chevalStyles.bandInner}>
            <MoroccanStar className={chevalStyles.bandStar} strokeWidth={4} />
            <p className={chevalStyles.bandText}>
              Après la parure du cheval, découvrons{" "}
              <span className={chevalStyles.bandAccentEmerald}>
                la tenue traditionnelle du cavalier
              </span>
              …
            </p>
            <MoroccanStar className={chevalStyles.bandStar} strokeWidth={4} />
          </div>
        </div>

        {/* Indicateur de progression discret */}
        <div className={chevalStyles.stepDots} aria-hidden="true">
          <span className={`${chevalStyles.dot} ${chevalStyles.dot0}`} />
          <span className={`${chevalStyles.dot} ${chevalStyles.dot1}`} />
          <span className={`${chevalStyles.dot} ${chevalStyles.dot2}`} />
          <span className={`${chevalStyles.dot} ${chevalStyles.dot3}`} />
          <span className={`${chevalStyles.dot} ${chevalStyles.dot4}`} />
          <span className={`${chevalStyles.dot} ${chevalStyles.dot5}`} />
          <span className={`${chevalStyles.dot} ${chevalStyles.dot6}`} />
        </div>
      </div>
    </Slide>
  );
}

const REGIONAL_STYLES = [
  "Nasiria",
  "Khiyatiya",
  "Charkaouia",
  "Rahalia",
  "…",
] as const;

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
    leaderClass: cavalierStyles.leader0,
    pathD: "M 897 493 L 724 319 L 658 319",
    anchorX: 897,
    anchorY: 493,
    endX: 658,
    endY: 319,
  },
  {
    id: "tmag",
    leaderClass: cavalierStyles.leader1,
    pathD: "M 968 812 L 732 634 L 668 634",
    anchorX: 968,
    anchorY: 812,
    endX: 668,
    endY: 634,
  },
  {
    id: "mekhla",
    leaderClass: cavalierStyles.leader2,
    pathD: "M 1074 428 L 1208 329 L 1272 329",
    anchorX: 1074,
    anchorY: 428,
    endX: 1272,
    endY: 329,
  },
  {
    id: "sekine",
    leaderClass: cavalierStyles.leader3,
    pathD: "M 1157 681 L 1272 681",
    anchorX: 1157,
    anchorY: 681,
    endX: 1272,
    endY: 681,
  },
];

/**
 * Slide 16 — عتاد الفارس : L’équipement du cavalier
 * Planche illustrée interactive autour du portrait central du cavalier.
 */
export function EquipementCavalierSlide() {
  return (
    <Slide
      id="equipement-cavalier"
      notes={
        <>
          <p>
            <strong>Séquence 1 — Apparition du cavalier (entrée) :</strong>{" "}
            Laisser le public observer le portrait central du cavalier avant de
            dévoiler ses attributs un à un.
          </p>
          <p>
            <strong>Clic 1 — 01 الزي التقليدي (L&apos;habillement traditionnel) :</strong>{" "}
            Expliquer que l&apos;habillement varie selon l&apos;identité
            régionale de la Sorba et l&apos;école ou le style de Tbourida
            qu&apos;elle pratique (ex. Nasiria, Khiyatiya, Charkaouia,
            Rahalia…).
          </p>
          <p>
            <strong>Clic 2 — 02 TMAG :</strong> Présenter la chaussure
            traditionnelle montante du cavalier de Tbourida, distincte de la
            Belgha ou d&apos;une chaussure ordinaire.
          </p>
          <p>
            <strong>Clic 3 — 03 المكحلة (La Mekḥla) :</strong> Mettre en valeur
            le fusil traditionnel emblématique, indissociable de l&apos;identité
            visuelle de la prestation de Tbourida.
          </p>
          <p>
            <strong>Clic 4 — 04 سْكِين (Sekine) :</strong> Présenter sobrement
            cet attribut sous son appellation traditionnelle.
          </p>
          <p>
            <strong>Clic 5 — Composition finale :</strong> Vue d&apos;ensemble
            rassemblant les quatre attributs autour du portrait central du
            cavalier.
          </p>
        </>
      }
    >
      <div className={cavalierStyles.bgAtmosphere} aria-hidden="true" />
      <div className={cavalierStyles.grain} aria-hidden="true" />
      <div className={cavalierStyles.sunGlow} aria-hidden="true" />
      <SlideFrame />

      <div className={cavalierStyles.stageRoot}>
        {/* Repères éditoriaux supérieurs */}
        <div className={cavalierStyles.topBar}>
          <div className={cavalierStyles.topLeft}>
            <span className={cavalierStyles.topTag}>II · Composantes</span>
            <span className={cavalierStyles.topRule} aria-hidden="true" />
            <span className={cavalierStyles.topEyebrow}>
              L&apos;équipement du cavalier
            </span>
          </div>
          <span className={cavalierStyles.topRight}>02 · Le cavalier</span>
        </div>

        {/* SÉQUENCE 1 — En-tête centré */}
        <header className={cavalierStyles.header}>
          <h1 className={cavalierStyles.titleAr} dir="rtl" lang="ar">
            عتاد الفارس
          </h1>
          <p className={cavalierStyles.subtitle}>
            L&apos;équipement traditionnel du cavalier
          </p>
          <div className={cavalierStyles.headerRule} aria-hidden="true" />
        </header>

        {/* Portrait central du cavalier + rose dorée + zones anatomiques */}
        <div className={cavalierStyles.centerStage} aria-hidden="true">
          <div className={cavalierStyles.portraitAura} />
          <svg
            viewBox="0 0 676 676"
            fill="none"
            className={cavalierStyles.compassSvg}
          >
            <g className={cavalierStyles.compassRingSpin}>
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

          <div className={cavalierStyles.portraitFrame}>
            <Image
              src={equipementCavalierImg}
              alt="Portrait central du cavalier de Tbourida dans sa tenue traditionnelle avec sa Mekḥla et ses bottes TMAG"
              fill
              sizes="480px"
              quality={85}
              className={cavalierStyles.portraitImg}
            />
            <span
              className={`${cavalierStyles.zoneSpot} ${cavalierStyles.spotHabillement}`}
            />
            <span
              className={`${cavalierStyles.zoneSpot} ${cavalierStyles.spotTmag}`}
            />
            <span
              className={`${cavalierStyles.zoneSpot} ${cavalierStyles.spotMekhla}`}
            />
          </div>
        </div>

        {/* Invite initiale discrète */}
        <p className={cavalierStyles.initialPrompt}>
          Quatre attributs emblématiques composent la tenue du cavalier…
        </p>

        {/* Lignes de repérage SVG animées */}
        <svg
          viewBox="0 0 1920 1080"
          className={cavalierStyles.leadersSvg}
          aria-hidden="true"
        >
          {RIDER_LEADERS.map((leader) => (
            <g
              key={leader.id}
              className={`${cavalierStyles.leaderGroup} ${leader.leaderClass}`}
            >
              <path d={leader.pathD} className={cavalierStyles.leaderPath} />
              <circle
                cx={leader.anchorX}
                cy={leader.anchorY}
                r="9"
                className={cavalierStyles.leaderRing}
              />
              <circle
                cx={leader.anchorX}
                cy={leader.anchorY}
                r="4"
                className={cavalierStyles.leaderDot}
              />
              <circle
                cx={leader.endX}
                cy={leader.endY}
                r="3.5"
                className={cavalierStyles.leaderEndDot}
              />
            </g>
          ))}
        </svg>

        {/* SÉQUENCE 2 (fragment 0) — 01 الزي التقليدي | L'habillement traditionnel */}
        <article
          className={`fragment custom ${cavalierStyles.itemPlate} ${cavalierStyles.posHabillement}`}
          data-fragment-index="0"
        >
          <div className={cavalierStyles.plateRow}>
            <div
              className={`${cavalierStyles.thumbWrap} ${cavalierStyles.thumbMaskLeft} ${cavalierStyles.thumbHabillement}`}
            >
              <Image
                src={cavalierHabillementImg}
                alt="Cavaliers de Tbourida en tenue traditionnelle illustrant la diversité régionale de l’habillement"
                fill
                sizes="300px"
                quality={85}
                className={`${cavalierStyles.thumbImg} ${cavalierStyles.imgHabillement}`}
              />
            </div>

            <div className={cavalierStyles.plateBody}>
              <div className={cavalierStyles.topRow}>
                <span className={cavalierStyles.itemNum}>01</span>
                <span
                  className={`${cavalierStyles.itemAr} ${cavalierStyles.itemArCompact}`}
                  dir="rtl"
                  lang="ar"
                >
                  الزي التقليدي
                </span>
              </div>
              <div className={cavalierStyles.itemRule} aria-hidden="true" />
              <h2 className={cavalierStyles.itemTitleFr}>
                L&apos;habillement traditionnel
              </h2>
              <p className={cavalierStyles.itemDesc}>
                L&apos;habillement varie selon l&apos;identité régionale de la
                Sorba et l&apos;école ou le style de Tbourida qu&apos;elle
                pratique.
              </p>
            </div>
          </div>

          <div className={cavalierStyles.regionalStrip}>
            <span className={cavalierStyles.regionalLabel}>
              Nous citons à titre d&apos;exemple
            </span>
            <div className={cavalierStyles.regionalPills}>
              {REGIONAL_STYLES.map((name) => (
                <span key={name} className={cavalierStyles.regionalPill}>
                  {name}
                </span>
              ))}
            </div>
          </div>
        </article>

        {/* SÉQUENCE 3 (fragment 1) — 02 TMAG | La chaussure traditionnelle */}
        <article
          className={`fragment custom ${cavalierStyles.itemPlate} ${cavalierStyles.posTmag}`}
          data-fragment-index="1"
        >
          <div className={cavalierStyles.plateRow}>
            <div
              className={`${cavalierStyles.thumbWrap} ${cavalierStyles.thumbMaskZoom} ${cavalierStyles.thumbTmag}`}
            >
              <Image
                src={cavalierTmagImg}
                alt="TMAG, chaussure montante traditionnelle en cuir brodé du cavalier de Tbourida"
                fill
                sizes="300px"
                quality={85}
                className={`${cavalierStyles.thumbImg} ${cavalierStyles.imgTmag}`}
              />
            </div>

            <div className={cavalierStyles.plateBody}>
              <div className={cavalierStyles.topRow}>
                <span className={cavalierStyles.itemNum}>02</span>
                <span className={cavalierStyles.itemAr} dir="rtl" lang="ar">
                  التماڭ
                </span>
              </div>
              <div className={cavalierStyles.itemRule} aria-hidden="true" />
              <h2 className={cavalierStyles.itemTitleFr}>
                TMAG · La chaussure traditionnelle
              </h2>
              <p className={cavalierStyles.itemDesc}>
                Chaussure traditionnelle du cavalier de Tbourida, à la forme
                montante caractéristique, conçue pour la tenue équestre.
              </p>
            </div>
          </div>
        </article>

        {/* SÉQUENCE 4 (fragment 2) — 03 المكحلة | La Mekḥla */}
        <article
          className={`fragment custom ${cavalierStyles.itemPlate} ${cavalierStyles.posMekhla}`}
          data-fragment-index="2"
        >
          <div className={cavalierStyles.plateRow}>
            <div
              className={`${cavalierStyles.thumbWrap} ${cavalierStyles.thumbMaskTop} ${cavalierStyles.thumbMekhla}`}
            >
              <Image
                src={cavalierMekhlaImg}
                alt="La Mekḥla (المكحلة), fusil traditionnel orné associé à la prestation de Tbourida"
                fill
                sizes="180px"
                quality={85}
                className={`${cavalierStyles.thumbImg} ${cavalierStyles.imgMekhla}`}
              />
            </div>

            <div className={cavalierStyles.plateBody}>
              <div className={cavalierStyles.topRow}>
                <span className={cavalierStyles.itemNum}>03</span>
                <span className={cavalierStyles.itemAr} dir="rtl" lang="ar">
                  المكحلة
                </span>
              </div>
              <div className={cavalierStyles.itemRule} aria-hidden="true" />
              <h2 className={cavalierStyles.itemTitleFr}>La Mekḥla</h2>
              <p className={cavalierStyles.itemDesc}>
                Fusil traditionnel associé à la prestation de Tbourida, pièce
                emblématique de son identité visuelle.
              </p>
              <div className={cavalierStyles.keywordsRow}>
                <span className={cavalierStyles.keywordTag}>
                  Prestation traditionnelle
                </span>
                <span className={cavalierStyles.keywordTag}>
                  Identité visuelle
                </span>
              </div>
            </div>
          </div>
        </article>

        {/* SÉQUENCE 5 (fragment 3) — 04 سْكِين | Sekine (présentation sobre) */}
        <article
          className={`fragment custom ${cavalierStyles.itemPlate} ${cavalierStyles.posSekine}`}
          data-fragment-index="3"
        >
          <div className={cavalierStyles.plateRow}>
            <div
              className={`${cavalierStyles.thumbWrap} ${cavalierStyles.thumbMaskBottom} ${cavalierStyles.thumbSekine}`}
            >
              <Image
                src={cavalierSekineImg}
                alt="Sekine (سْكِين), attribut traditionnel du cavalier de Tbourida"
                fill
                sizes="140px"
                quality={85}
                className={`${cavalierStyles.thumbImg} ${cavalierStyles.imgSekine}`}
              />
            </div>

            <div className={cavalierStyles.plateBody}>
              <div className={cavalierStyles.topRow}>
                <span className={cavalierStyles.itemNum}>04</span>
                <span
                  className={`${cavalierStyles.itemAr} ${cavalierStyles.itemArHero}`}
                  dir="rtl"
                  lang="ar"
                >
                  سْكِين
                </span>
              </div>
              <div className={cavalierStyles.itemRule} aria-hidden="true" />
              <h2
                className={`${cavalierStyles.itemTitleFr} ${cavalierStyles.itemTitleLarge}`}
              >
                Sekine
              </h2>
              <p className={cavalierStyles.itemSubtleNote}>
                Appellation traditionnelle
              </p>
            </div>
          </div>
        </article>

        {/* SÉQUENCE 6 (fragment 4) — Composition finale autour du cavalier */}
        <div
          className={`fragment custom ${cavalierStyles.finalBand}`}
          data-fragment-index="4"
        >
          <div className={cavalierStyles.finalBandInner}>
            <MoroccanStar
              className={cavalierStyles.bandStar}
              strokeWidth={4}
            />
            <p className={cavalierStyles.bandText}>
              <span className={cavalierStyles.bandAccentEmerald}>
                Habillement régional
              </span>
              , <span className={cavalierStyles.bandAccent}>TMAG</span>,{" "}
              <span className={cavalierStyles.bandAccent}>Mekḥla</span> et{" "}
              <span className={cavalierStyles.bandAccent}>Sekine</span>{" "}
              composent l&apos;allure traditionnelle du cavalier.
            </p>
            <MoroccanStar
              className={cavalierStyles.bandStar}
              strokeWidth={4}
            />
          </div>
        </div>

        {/* Indicateur de progression discret (6 séquences) */}
        <div className={cavalierStyles.stepDots} aria-hidden="true">
          <span className={`${cavalierStyles.dot} ${cavalierStyles.dot0}`} />
          <span className={`${cavalierStyles.dot} ${cavalierStyles.dot1}`} />
          <span className={`${cavalierStyles.dot} ${cavalierStyles.dot2}`} />
          <span className={`${cavalierStyles.dot} ${cavalierStyles.dot3}`} />
          <span className={`${cavalierStyles.dot} ${cavalierStyles.dot4}`} />
          <span className={`${cavalierStyles.dot} ${cavalierStyles.dot5}`} />
        </div>
      </div>
    </Slide>
  );
}

const ARTISAN_PILLARS = [
  {
    index: "01",
    title: "Travail du cuir",
    description:
      "Découpe, couture et ornementation des bottes montantes et des pièces de harnachement.",
    image: riderBootsImg,
    alt: "Gros plan sur le cuir blanc brodé d’une botte traditionnelle Tmag",
    imgClass: styles.craftDetailLeather,
  },
  {
    index: "02",
    title: "Broderie et ornements",
    description:
      "Fils dorés, motifs traditionnels et pendeloques travaillés avec minutie.",
    image: bridleDetailImg,
    alt: "Gros plan sur la broderie dorée et les ornements du harnachement d’un cheval de Tbourida",
    imgClass: styles.craftDetailEmbroidery,
  },
  {
    index: "03",
    title: "Décoration des selles et accessoires",
    description:
      "Assemblage des étoffes, galons tressés et franges qui donnent au Serj tout son éclat.",
    image: SERJ_IMG_SRC,
    alt: "Gros plan sur les broderies, l’étoile et les franges d’un Serj traditionnel",
    imgClass: styles.craftDetailSaddle,
  },
  {
    index: "04",
    title: "Transmission des savoir-faire traditionnels",
    description:
      "Des métiers artisanaux préservés et transmis au fil des générations autour de la Tbourida.",
    image: tentHeritageImg,
    alt: "Selle traditionnelle Serj et équipement exposés sous une tente traditionnelle marocaine",
    imgClass: styles.craftDetailHeritage,
  },
] as const;

/**
 * Slide 18 — Le savoir-faire artisanal
 */
export function EquipementArtisanatSlide() {
  return (
    <Slide
      id="equipement-artisanat"
      notes={
        <>
          <p>
            <strong>Idée principale :</strong> Conclure la séquence sur
            l’équipement en montrant que chaque pièce repose sur des savoir-faire
            artisanaux marocains vivants.
          </p>
          <p>
            <strong>Clics 1 à 4 :</strong> Dévoiler progressivement les quatre
            dimensions — travail du cuir, broderie et ornements, décoration des
            selles et accessoires, puis transmission des savoir-faire
            traditionnels — à travers des gros plans photographiques.
          </p>
          <p>
            <strong>Clic 5 — Synthèse :</strong> Souligner que l’équipement fait
            de la Tbourida une vitrine vivante de l’artisanat patrimonial.
          </p>
        </>
      }
    >
      <div className={styles.bgAtmosphere} aria-hidden="true" />
      <div className={styles.grain} aria-hidden="true" />
      <SlideFrame />

      <div className={styles.stageRoot}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>
            II · L’équipement traditionnel · Patrimoine vivant
          </p>
          <div className={styles.headerRow}>
            <h1 className={styles.titleFr}>Le savoir-faire artisanal</h1>
            <p className={styles.titleArSide} dir="rtl" lang="ar">
              الصناعة التقليدية
            </p>
          </div>
          <GoldDivider className="mt-4" width={360} />
        </header>

        <div className={styles.craftStage}>
          <div className={styles.craftGallery}>
            {ARTISAN_PILLARS.map((pillar, idx) => (
              <article
                key={pillar.index}
                className={`fragment custom ${styles.revealUp} ${styles.craftCard}`}
                data-fragment-index={idx}
              >
                <div className={styles.craftPhotoWrap}>
                  <Image
                    src={pillar.image}
                    alt={pillar.alt}
                    fill
                    sizes="420px"
                    quality={80}
                    className={pillar.imgClass}
                  />
                  <span className={styles.craftNumBadge}>{pillar.index}</span>
                </div>
                <div className={styles.craftBody}>
                  <h2 className={styles.craftTitle}>{pillar.title}</h2>
                  <div className={styles.craftRule} aria-hidden="true" />
                  <p className={styles.craftDesc}>{pillar.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div
            className={`fragment custom ${styles.revealUp} ${styles.craftClosing}`}
            data-fragment-index="4"
          >
            <MoroccanStar className={styles.closingStar} strokeWidth={4} />
            <p className={styles.closingText}>
              «&nbsp;Derrière chaque pièce de l’équipement se révèle un{" "}
              <span className={styles.closingAccent}>
                patrimoine artisanal vivant
              </span>
              .&nbsp;»
            </p>
            <MoroccanStar className={styles.closingStar} strokeWidth={4} />
          </div>
        </div>
      </div>
    </Slide>
  );
}
