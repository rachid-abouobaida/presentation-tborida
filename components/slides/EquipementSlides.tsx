import Image from "next/image";

import GoldDivider from "@/components/ui/GoldDivider";
import MoroccanStar from "@/components/ui/MoroccanStar";
import Slide from "@/components/ui/Slide";
import SlideFrame from "@/components/ui/SlideFrame";
import tbouridaHeroImg from "@/public/images/tbnourida.jpg";
import bridleDetailImg from "@/public/images/cheval-bergui-mahrouq.jpg";
import riderBootsImg from "@/public/images/equipement-bott.jpeg";
import tentHeritageImg from "@/public/images/bg-slide0.jpeg";

import styles from "./EquipementSlides.module.css";

const SERJ_IMG_SRC = "/images/serj.avif";

/**
 * Slide 15 — Introduction : العتاد التقليدي
 */
export function EquipementIntroSlide() {
  return (
    <Slide
      id="equipement-intro"
      notes={
        <>
          <p>
            <strong>Ouverture :</strong> Introduire l’équipement traditionnel (
            <em>El-‘Atād at-taqlīdī</em>) comme troisième composante essentielle
            de la Tbourida, indissociable du cheval et du cavalier.
          </p>
          <p>
            <strong>Clic 1 — عتاد الفرس :</strong> Présenter la première
            catégorie consacrée à la parure et au harnachement du cheval.
          </p>
          <p>
            <strong>Clic 2 — عتاد الفارس :</strong> Présenter la seconde
            catégorie dédiée à la tenue traditionnelle du cavalier et aux
            éléments associés à la prestation.
          </p>
          <p>
            <strong>Clic 3 — Transition :</strong> Annoncer la découverte
            détaillée de l’équipement du cheval sur la diapositive suivante.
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
            II · Les composantes · L’équipement traditionnel
          </p>
          <div className={styles.headerRow}>
            <div>
              <h1 className={styles.titleArMain} dir="rtl" lang="ar">
                العتاد التقليدي
              </h1>
              <p className={styles.subtitle}>
                L’équipement traditionnel du cheval et du cavalier.
              </p>
            </div>
          </div>
          <GoldDivider className="mt-4" width={360} />
        </header>

        <div className={styles.introGrid}>
          {/* Photographie authentique principale */}
          <div className={styles.introHeroCol}>
            <div className={`${styles.photoFrame} ${styles.introHeroFrame}`}>
              <Image
                src={tbouridaHeroImg}
                alt="Sorba de Tbourida en tenue traditionnelle et chevaux parés de leur harnachement"
                fill
                sizes="1040px"
                quality={80}
                className={styles.introHeroImg}
              />
              <div className={styles.photoScrim} aria-hidden="true" />
              <div className={styles.photoCaption}>
                <span>Harmonie du cheval et du cavalier</span>
                <span className={styles.arabicInline} dir="rtl" lang="ar">
                  العتاد التقليدي
                </span>
              </div>
            </div>
          </div>

          {/* Présentation visuelle des deux catégories */}
          <div className={styles.introRightCol}>
            <p className={styles.introLead}>
              Dans la Tbourida, l’équipement associe fonction équestre, allure
              d’apparat et identité culturelle, autour de deux ensembles
              complémentaires.
            </p>

            <div
              className={`fragment custom ${styles.revealSide} ${styles.categoryCard}`}
              data-fragment-index="0"
            >
              <div className={styles.categoryThumb}>
                <Image
                  src={SERJ_IMG_SRC}
                  alt="Selle traditionnelle Serj ornée de broderies"
                  fill
                  sizes="180px"
                  quality={80}
                  className={styles.categoryThumbImgHorse}
                />
              </div>
              <div className={styles.categoryBody}>
                <div className={styles.categoryTopRow}>
                  <span className={styles.categoryIndex}>01 · Le cheval</span>
                  <span className={styles.categoryAr} dir="rtl" lang="ar">
                    عتاد الفرس
                  </span>
                </div>
                <h2 className={styles.categoryFr}>Équipement du cheval</h2>
                <p className={styles.categoryDesc}>
                  Selle d’apparat, harnachement de conduite et étriers.
                </p>
              </div>
            </div>

            <div
              className={`fragment custom ${styles.revealSide} ${styles.categoryCard} ${styles.categoryCardRider}`}
              data-fragment-index="1"
            >
              <div className={styles.categoryThumb}>
                <Image
                  src={riderBootsImg}
                  alt="Cavalier de Tbourida en tenue traditionnelle enfilant ses bottes montantes en cuir"
                  fill
                  sizes="180px"
                  quality={80}
                  className={styles.categoryThumbImgRider}
                />
              </div>
              <div className={styles.categoryBody}>
                <div className={styles.categoryTopRow}>
                  <span className={styles.categoryIndex}>02 · Le cavalier</span>
                  <span className={styles.categoryAr} dir="rtl" lang="ar">
                    عتاد الفارس
                  </span>
                </div>
                <h2 className={styles.categoryFr}>Équipement du cavalier</h2>
                <p className={styles.categoryDesc}>
                  Tenue traditionnelle et éléments associés à la prestation.
                </p>
              </div>
            </div>

            <div
              className={`fragment custom ${styles.revealUp} ${styles.introBridge}`}
              data-fragment-index="2"
            >
              <MoroccanStar className={styles.bridgeStar} strokeWidth={4} />
              <p className={styles.bridgeText}>
                Commençons par la parure et le harnachement du cheval…
              </p>
            </div>
          </div>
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
