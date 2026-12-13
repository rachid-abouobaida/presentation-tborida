import Image from "next/image";

import GoldDivider from "@/components/ui/GoldDivider";
import MoroccanStar from "@/components/ui/MoroccanStar";
import Slide from "@/components/ui/Slide";
import SlideFrame from "@/components/ui/SlideFrame";
import heddaImg from "@/public/images/hedda-taoufik-naciri.png";
import talqaImg from "@/public/images/talqa-taoufiq-naciri.png";

import styles from "./PratiqueSlide.module.css";

export default function PratiqueSlide() {
  return (
    <Slide
      id="pratique"
      notes="Présenter les deux temps fondamentaux d'une prestation de Tbourida avant la vidéo. Clic 1 : le Salut (الهدَّة · التشويرة · التحية), entrée au trot dans une formation maîtrisée. Clic 2 : photographie de la Hadda. Clic 3 : progression de la timeline vers le second temps. Clic 4 : la Charge (الطَّلقة) et sa photographie — galop en ligne et tir à blanc parfaitement synchronisé. Les deux temps restent affichés ensemble. Durée : 1 min 15."
    >
      <div className={styles.slide}>
        <div className={styles.bgAtmosphere} aria-hidden="true" />
        <div className={styles.warmGlow} aria-hidden="true" />
        <SlideFrame />

        <div className={styles.shell}>
          <header className={styles.header}>
            <div>
              <p className={styles.eyebrow}>III · La Tbourida en pratique</p>
              <h1 className={styles.title}>Les deux temps d’une prestation</h1>
              <GoldDivider className={styles.headerDivider} width={300} />
            </div>
            <div className={styles.headerRight}>
              <p className={styles.cadenceHint}>
                Du salut solennel à la charge synchronisée
              </p>
            </div>
          </header>

          <div className={styles.timeline}>
            {/* Axe vertical central reliant les deux repères */}
            <div className={styles.axisColumn} aria-hidden="true">
              <div className={styles.axisRail} />
              <div className={styles.axisProgress}>
                <span className={styles.axisSpark} />
              </div>
            </div>

            {/* ── ÉTAPE 1 : LE SALUT ── */}
            <div className={styles.row}>
              <article
                className={`fragment custom ${styles.card} ${styles.cardSalut} ${styles.animCardSalut}`}
                data-fragment-index="0"
              >
                <div className={styles.stepMeta}>
                  <span className={`${styles.stepPill} ${styles.stepPillSalut}`}>
                    Premier temps
                  </span>
                  <span className={styles.stepPace}>Solennité · Maîtrise</span>
                </div>
                <h2 className={`${styles.stepTitle} ${styles.stepTitleSalut}`}>
                  Le Salut
                </h2>
                <p className={styles.arabicTerms} dir="rtl" lang="ar">
                  الهدَّة · التشويرة · التحية
                </p>
                <div className={styles.cardRule} aria-hidden="true" />
                <p className={styles.stepDesc}>
                  La Sorba entre au trot sur le Mehrek et présente son salut
                  dans une formation maîtrisée.
                </p>
              </article>

              <div className={styles.nodeCell}>
                <span className={styles.connectorLeft} aria-hidden="true" />
                <span className={styles.connectorRight} aria-hidden="true" />
                <div
                  className={`fragment custom ${styles.node} ${styles.nodeSalut} ${styles.animNodeSalut}`}
                  data-fragment-index="0"
                  aria-label="Étape 1 : Le Salut"
                >
                  <MoroccanStar className={styles.nodeStar} filled />
                  <span className={styles.nodeNumber}>01</span>
                  <span className={styles.nodeHalo} aria-hidden="true" />
                </div>
              </div>

              <figure
                className={`fragment custom ${styles.photoWrap} ${styles.animPhotoSalut}`}
                data-fragment-index="1"
              >
                <div className={`${styles.photoViewport} ${styles.viewportSalut}`}>
                  <Image
                    src={heddaImg}
                    alt="Le Salut (La Hadda) : la Sorba alignée au trot sur le Mehrek"
                    fill
                    sizes="1020px"
                    className={styles.photoImg}
                  />
                  <span className={styles.photoTag}>
                    La Hadda · Formation au trot
                  </span>
                </div>
              </figure>
            </div>

            {/* ── ÉTAPE 2 : LA CHARGE ── */}
            <div className={styles.row}>
              <article
                className={`fragment custom ${styles.card} ${styles.cardCharge} ${styles.animCardCharge}`}
                data-fragment-index="3"
              >
                <div className={styles.stepMeta}>
                  <span
                    className={`${styles.stepPill} ${styles.stepPillCharge}`}
                  >
                    Second temps
                  </span>
                  <span className={styles.stepPace}>Galop · Synchronisation</span>
                </div>
                <h2 className={`${styles.stepTitle} ${styles.stepTitleCharge}`}>
                  La Charge
                </h2>
                <p className={styles.arabicTerms} dir="rtl" lang="ar">
                  الطَّلقة
                </p>
                <div className={styles.cardRule} aria-hidden="true" />
                <p className={styles.stepDesc}>
                  Les cavaliers s’élancent au galop et réalisent un tir à blanc
                  parfaitement synchronisé.
                </p>
              </article>

              <div className={styles.nodeCell}>
                <span className={styles.connectorLeft} aria-hidden="true" />
                <span className={styles.connectorRight} aria-hidden="true" />
                <div
                  className={`fragment custom ${styles.node} ${styles.nodeCharge} ${styles.animNodeCharge}`}
                  data-fragment-index="2"
                  aria-label="Étape 2 : La Charge"
                >
                  <MoroccanStar className={styles.nodeStar} filled />
                  <span className={styles.nodeNumber}>02</span>
                  <span className={styles.nodeHalo} aria-hidden="true" />
                </div>
              </div>

              <figure
                className={`fragment custom ${styles.photoWrap} ${styles.photoWrapCharge} ${styles.animPhotoCharge}`}
                data-fragment-index="3"
              >
                <div
                  className={`${styles.photoViewport} ${styles.viewportCharge}`}
                >
                  <Image
                    src={talqaImg}
                    alt="La Charge (La Talqa) : galop en ligne et tir à blanc synchronisé"
                    fill
                    sizes="1020px"
                    className={`${styles.photoImg} ${styles.photoImgCharge}`}
                  />
                  <div className={styles.chargeFlash} aria-hidden="true" />
                  <span
                    className={`${styles.photoTag} ${styles.photoTagCharge}`}
                  >
                    La Talqa · Tir synchronisé
                  </span>
                </div>
              </figure>
            </div>
          </div>

          <footer className={styles.footer}>
            <p className={styles.source}>
              Sources : UNESCO, dossier 01483 ; règlement officiel des concours
              de Tbourida.
            </p>
            <p className={styles.synthesis}>
              Deux temps · Une seule détonation
            </p>
          </footer>
        </div>
      </div>
    </Slide>
  );
}
