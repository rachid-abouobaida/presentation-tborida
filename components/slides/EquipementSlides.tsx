import Image from "next/image";

import GoldDivider from "@/components/ui/GoldDivider";
import MoroccanStar from "@/components/ui/MoroccanStar";
import Slide from "@/components/ui/Slide";
import SlideFrame from "@/components/ui/SlideFrame";
import equipementChevalImg from "@/public/images/equipement-cheval.jpg";
import equipementCavalierImg from "@/public/images/equipement-cavalier.jpeg";
import bridleDetailImg from "@/public/images/cheval-bergui-mahrouq.jpg";
import riderBootsImg from "@/public/images/equipement-bott.jpeg";
import tentHeritageImg from "@/public/images/bg-slide0.jpeg";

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

/**
 * Slide 16 — عتاد الفرس : L’équipement du cheval
 */
export function EquipementChevalSlide() {
  return (
    <Slide
      id="equipement-cheval"
      notes={
        <>
          <p>
            <strong>Ouverture — السرج (Serj) :</strong> Mettre en valeur la
            selle traditionnelle comme pièce maîtresse de l’équipement du
            cheval, en soulignant le travail artisanal (broderie, motif étoilé,
            galons et franges).
          </p>
          <p>
            <strong>Clic 1 — اللجام (Ljam) :</strong> Présenter l’équipement de
            tête permettant de guider et de maîtriser le cheval pendant la
            prestation.
          </p>
          <p>
            <strong>Clic 2 — الركاب (Rkāb) :</strong> Présenter les étriers
            traditionnels qui assurent l’appui du cavalier.
          </p>
          <p>
            <strong>Clic 3 — Transition :</strong> Enchaîner naturellement vers
            la tenue traditionnelle du cavalier (عتاد الفارس).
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
            II · L’équipement traditionnel · Le cheval
          </p>
          <div className={styles.headerRow}>
            <h1 className={styles.titleFr}>L’équipement du cheval</h1>
            <p className={styles.titleArSide} dir="rtl" lang="ar">
              عتاد الفرس
            </p>
          </div>
          <GoldDivider className="mt-4" width={360} />
        </header>

        <div className={styles.horseGrid}>
          {/* Mise en valeur centrale du Serj et de son travail artisanal */}
          <article className={styles.serjSpotlight}>
            <div className={styles.serjPhotoFrame}>
              <Image
                src={SERJ_IMG_SRC}
                alt="Serj, selle traditionnelle marocaine de Tbourida richement brodée"
                fill
                sizes="960px"
                quality={80}
                className={styles.serjImg}
              />
              <span className={styles.serjBadge}>
                Pièce maîtresse · Travail artisanal
              </span>
            </div>

            <div className={styles.serjCaptionBox}>
              <div className={styles.termHeader}>
                <h2 className={styles.termFrHero}>Serj · Selle traditionnelle</h2>
                <span className={styles.termArHero} dir="rtl" lang="ar">
                  السرج
                </span>
              </div>
              <p className={styles.termDescHero}>
                Pièce centrale du harnachement, façonnée et ornée à la main :
                tissus brodés, galons tressés, motifs géométriques et franges
                d’apparat.
              </p>
            </div>
          </article>

          {/* Apparition progressive du Ljam et du Rkāb */}
          <div className={styles.horseSideStack}>
            <article
              className={`fragment custom ${styles.revealSide} ${styles.tackItemCard}`}
              data-fragment-index="0"
            >
              <div className={styles.tackThumb}>
                <Image
                  src={bridleDetailImg}
                  alt="Détail du Ljam, bride et harnachement brodé sur la tête d’un cheval de Tbourida"
                  fill
                  sizes="260px"
                  quality={80}
                  className={styles.ljamImg}
                />
              </div>
              <div className={styles.tackMeta}>
                <div className={styles.tackTitleRow}>
                  <h2 className={styles.termFr}>Ljam</h2>
                  <span className={styles.termAr} dir="rtl" lang="ar">
                    اللجام
                  </span>
                </div>
                <p className={styles.termRole}>Conduite &amp; maîtrise</p>
                <p className={styles.termDesc}>
                  Équipement permettant de guider le cheval, également orné en
                  harmonie avec la selle.
                </p>
              </div>
            </article>

            <article
              className={`fragment custom ${styles.revealSide} ${styles.tackItemCard} ${styles.tackItemCardGold}`}
              data-fragment-index="1"
            >
              <div className={styles.tackThumb}>
                <Image
                  src={SERJ_IMG_SRC}
                  alt="Gros plan sur le Rkāb, étrier traditionnel suspendu sous la selle"
                  fill
                  sizes="260px"
                  quality={80}
                  className={styles.rkabImg}
                />
              </div>
              <div className={styles.tackMeta}>
                <div className={styles.tackTitleRow}>
                  <h2 className={styles.termFr}>Rkāb</h2>
                  <span className={styles.termAr} dir="rtl" lang="ar">
                    الركاب
                  </span>
                </div>
                <p className={styles.termRole}>Appui &amp; équilibre</p>
                <p className={styles.termDesc}>
                  Étriers traditionnels offrant au cavalier stabilité et
                  maintien durant la charge.
                </p>
              </div>
            </article>

            <div
              className={`fragment custom ${styles.revealUp} ${styles.horseTransitionNote}`}
              data-fragment-index="2"
            >
              <MoroccanStar className={styles.bridgeStar} strokeWidth={4} />
              <span>
                En écho à la parure du cheval, la tenue du cavalier obéit aux
                mêmes codes traditionnels…
              </span>
            </div>
          </div>
        </div>
      </div>
    </Slide>
  );
}

/**
 * Slide 17 — عتاد الفارس : L’équipement du cavalier
 */
export function EquipementCavalierSlide() {
  return (
    <Slide
      id="equipement-cavalier"
      notes={
        <>
          <p>
            <strong>Ouverture :</strong> Observer la photographie authentique
            d’un cavalier se préparant sous la tente avant la Tbourida.
          </p>
          <p>
            <strong>Clics 1 à 3 — La tenue traditionnelle :</strong> Présenter
            successivement la Jellaba (الجلابة), la Rezza (الرزة) et les bottes
            traditionnelles montantes en cuir appelées Tmag (التماڭ) — bien
            distinctes des babouches ordinaires.
          </p>
          <p>
            <strong>Clic 4 — La Mekḥla (المكحلة) :</strong> Préciser
            séparément que le fusil traditionnel est un élément associé à la
            prestation de la Tbourida, et non un vêtement.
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
            II · L’équipement traditionnel · Le cavalier
          </p>
          <div className={styles.headerRow}>
            <h1 className={styles.titleFr}>L’équipement du cavalier</h1>
            <p className={styles.titleArSide} dir="rtl" lang="ar">
              عتاد الفارس
            </p>
          </div>
          <GoldDivider className="mt-4" width={360} />
        </header>

        <div className={styles.riderGrid}>
          {/* Photographie authentique du cavalier en préparation */}
          <div className={styles.riderPortraitCol}>
            <div className={`${styles.photoFrame} ${styles.riderPhotoFrame}`}>
              <Image
                src={riderBootsImg}
                alt="Cavalier de Tbourida portant Jellaba, Rezza, bottes traditionnelles montantes en cuir Tmag et Mekḥla en bandoulière"
                fill
                sizes="520px"
                quality={80}
                className={styles.riderHeroImg}
              />
              <div className={styles.photoScrim} aria-hidden="true" />
              <div className={styles.photoCaption}>
                <span>Préparation du cavalier</span>
                <span className={styles.arabicInline} dir="rtl" lang="ar">
                  عتاد الفارس
                </span>
              </div>
            </div>
          </div>

          {/* Tenue traditionnelle + bloc distinct pour la Mekḥla */}
          <div className={styles.riderContentCol}>
            <div className={styles.attireSection}>
              <div className={styles.sectionChip}>
                <span className={styles.chipDiamond} aria-hidden="true" />
                <span>La tenue traditionnelle</span>
              </div>

              <div className={styles.attireList}>
                <article
                  className={`fragment custom ${styles.revealSide} ${styles.attireRow}`}
                  data-fragment-index="0"
                >
                  <span className={styles.attireNum}>01</span>
                  <div className={styles.attireMain}>
                    <div className={styles.attireHead}>
                      <h2 className={styles.attireFr}>Jellaba</h2>
                      <span className={styles.attireAr} dir="rtl" lang="ar">
                        الجلابة
                      </span>
                    </div>
                    <p className={styles.attireDesc}>
                      Vêtement traditionnel porté par les cavaliers de la Sorba.
                    </p>
                  </div>
                </article>

                <article
                  className={`fragment custom ${styles.revealSide} ${styles.attireRow}`}
                  data-fragment-index="1"
                >
                  <span className={styles.attireNum}>02</span>
                  <div className={styles.attireMain}>
                    <div className={styles.attireHead}>
                      <h2 className={styles.attireFr}>Rezza</h2>
                      <span className={styles.attireAr} dir="rtl" lang="ar">
                        الرزة
                      </span>
                    </div>
                    <p className={styles.attireDesc}>
                      Turban traditionnel noué sur la tête du cavalier.
                    </p>
                  </div>
                </article>

                <article
                  className={`fragment custom ${styles.revealSide} ${styles.attireRow} ${styles.attireRowHighlight}`}
                  data-fragment-index="2"
                >
                  <span className={styles.attireNum}>03</span>
                  <div className={styles.attireMain}>
                    <div className={styles.attireHead}>
                      <h2 className={styles.attireFr}>Tmag</h2>
                      <span className={styles.attireAr} dir="rtl" lang="ar">
                        التماڭ
                      </span>
                    </div>
                    <p className={styles.attireDesc}>
                      Bottes traditionnelles montantes en cuir, souvent ornées
                      de broderies.
                    </p>
                  </div>
                </article>
              </div>
            </div>

            {/* Élément distinct : la Mekḥla (non vêtement) */}
            <aside
              className={`fragment custom ${styles.revealUp} ${styles.mekhlaSeparate}`}
              data-fragment-index="3"
              aria-label="Élément associé à la prestation : la Mekḥla"
            >
              <div className={styles.mekhlaThumb}>
                <Image
                  src={riderBootsImg}
                  alt="Détail de la Mekḥla, fusil traditionnel marocain orné"
                  fill
                  sizes="200px"
                  quality={80}
                  className={styles.mekhlaImg}
                />
              </div>
              <div>
                <p className={styles.mekhlaKicker}>
                  Élément associé à la prestation · hors tenue vestimentaire
                </p>
                <div className={styles.mekhlaHead}>
                  <h2 className={styles.mekhlaFr}>Mekḥla</h2>
                  <span className={styles.mekhlaAr} dir="rtl" lang="ar">
                    المكحلة
                  </span>
                </div>
                <p className={styles.mekhlaDesc}>
                  Fusil traditionnel de Tbourida, porté par le cavalier pour la
                  salve collective.
                </p>
              </div>
            </aside>
          </div>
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
