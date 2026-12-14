"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";

import GoldDivider from "@/components/ui/GoldDivider";
import MoroccanStar from "@/components/ui/MoroccanStar";
import Slide from "@/components/ui/Slide";
import SlideFrame from "@/components/ui/SlideFrame";
import heddaImg from "@/public/images/hedda-taoufik-naciri.png";
import talqaImg from "@/public/images/talqa-taoufiq-naciri.png";

import styles from "./PratiqueSlide.module.css";

/* ── Simulation des deux temps (identique au slide 16 : Mehrek + 15 cavaliers) ── */
const FACE_DIR = "/images/icons/face";
const SALUT_DIR = "/images/icons/salut";
const RIGHT_DIR = "/images/icons/right";
const CHARGE_DIR = "/images/icons/charge";
const RIDER_FILES = {
  moqaddem: "cavalier-face-noir.png",
  kthaf: "cavalier-face-gris-pommele.png",
  maazate: "cavalier-face-bai-brule.png",
  blanc: "cavalier-face-blanc-eclat.png",
  clair: "cavalier-face-bai-clair.png",
};

const SIZE = 300;
const SPACING = 128;
const FEET_Y = 850;
const FINAL_TOP = FEET_Y - 0.9 * SIZE;
const VANISH = { y: 388, scale: 0.17 };
const EXIT_SPEED_PX_PER_S = 520;

const simRiders = Array.from({ length: 15 }, (_, i) => {
  const d = Math.abs(i - 7);
  const isClair = d !== 0 && d !== 1 && d !== 7 && d % 2 !== 0;
  const file =
    d === 0
      ? RIDER_FILES.moqaddem
      : d === 1
        ? RIDER_FILES.kthaf
        : d === 7
          ? RIDER_FILES.maazate
          : d % 2 === 0
            ? RIDER_FILES.blanc
            : RIDER_FILES.clair;
  // Le dossier `right/` contient 4 robes ; les chevaux bai clair reprennent `bai-brule` éclairci
  const rightFile = isClair ? RIDER_FILES.maazate : file;
  const alt =
    d === 0
      ? "Moqaddem"
      : d === 1
        ? "Kthaf Al Moqaddem"
        : d === 7
          ? "Maâzate"
          : "Cavalier";
  return {
    faceSrc: `${FACE_DIR}/${file}`,
    salutSrc: `${SALUT_DIR}/${file}`,
    rightSrc: `${RIGHT_DIR}/${rightFile}`,
    chargeSrc: `${CHARGE_DIR}/${file}`,
    isClair,
    alt,
  };
});

type ActiveStage = "timeline" | "salut" | "charge";
type SalutPhase = "idle" | "vanish" | "advance" | "salut" | "salut-settled" | "exit" | "exited";
type ChargePhase = "idle" | "vanish" | "advance" | "fire" | "fire-settled" | "exit" | "exited";

export default function PratiqueSlide() {
  const rootRef = useRef<HTMLDivElement>(null);

  const [activeStage, setActiveStage] = useState<ActiveStage>("timeline");
  const [salutPhase, setSalutPhase] = useState<SalutPhase>("idle");
  const [chargePhase, setChargePhase] = useState<ChargePhase>("idle");
  // Clés de remontage pour garantir une réinitialisation complète des animations CSS
  const [salutRunKey, setSalutRunKey] = useState(0);
  const [chargeRunKey, setChargeRunKey] = useState(0);

  const prevStepRef = useRef<number>(-1);
  const salutPhaseRef = useRef<SalutPhase>("idle");
  const chargePhaseRef = useRef<ChargePhase>("idle");

  useEffect(() => {
    salutPhaseRef.current = salutPhase;
  }, [salutPhase]);

  useEffect(() => {
    chargePhaseRef.current = chargePhase;
  }, [chargePhase]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const section = root.closest("section");
    if (!section) return;

    const timers: number[] = [];
    const rafs: number[] = [];

    const clearScheduled = () => {
      while (timers.length > 0) {
        window.clearTimeout(timers.pop());
      }
      while (rafs.length > 0) {
        window.cancelAnimationFrame(rafs.pop()!);
      }
    };

    const scheduleTimer = (fn: () => void, ms: number) => {
      const id = window.setTimeout(fn, ms);
      timers.push(id);
    };

    const scheduleNextFrames = (fn: () => void) => {
      const id1 = window.requestAnimationFrame(() => {
        const id2 = window.requestAnimationFrame(fn);
        rafs.push(id2);
      });
      rafs.push(id1);
    };

    const readStep = (): number => {
      const f7 = root.querySelector('[data-fragment-index="7"]')?.classList.contains("visible");
      if (f7) return 7;
      const f6 = root.querySelector('[data-fragment-index="6"]')?.classList.contains("visible");
      if (f6) return 6;
      const f5 = root.querySelector('[data-fragment-index="5"]')?.classList.contains("visible");
      if (f5) return 5;
      const f4 = root.querySelector('[data-fragment-index="4"]')?.classList.contains("visible");
      if (f4) return 4;
      return 0; // Timeline (fragments 0..3)
    };

    const syncFromReveal = () => {
      const isPresent = section.classList.contains("present");
      if (!isPresent) {
        if (prevStepRef.current !== -1) {
          clearScheduled();
          prevStepRef.current = -1;
          setActiveStage("timeline");
          setSalutPhase("idle");
          setChargePhase("idle");
        }
        return;
      }

      const step = readStep();
      const prev = prevStepRef.current;
      if (step === prev) return;
      prevStepRef.current = step;
      clearScheduled();

      // ── Étape Timeline (fragments 0..3) ──
      if (step < 4) {
        setActiveStage("timeline");
        setSalutPhase("idle");
        setChargePhase("idle");
        return;
      }

      // ── Étape 4 : Simulation du Salut (avancée au trot → posture de salut) ──
      if (step === 4) {
        setActiveStage("salut");
        setChargePhase("idle");
        if (prev > 4) {
          // Retour arrière depuis 5/6/7 : affichage immédiat et propre en posture de salut
          setSalutPhase("salut-settled");
        } else {
          // Entrée avant : réinitialisation complète et déroulement nominal
          setSalutRunKey((k) => k + 1);
          setSalutPhase("vanish");
          scheduleTimer(() => setSalutPhase("advance"), 700);
          scheduleTimer(() => setSalutPhase("salut"), 6150);
        }
        return;
      }

      // ── Étape 5 : Déboîtement après le Salut ──
      if (step === 5) {
        setActiveStage("salut");
        setChargePhase("idle");
        if (prev > 5 || prev === -1) {
          // Retour arrière depuis La Charge ou entrée directe à l'étape 5
          setSalutPhase("exited");
        } else if (
          salutPhaseRef.current === "salut" ||
          salutPhaseRef.current === "salut-settled"
        ) {
          setSalutPhase("exit");
        } else {
          // Clic rapide avant la fin de l'avancée : calage instantané sur la ligne puis déboîtement
          setSalutPhase("salut-settled");
          scheduleNextFrames(() => setSalutPhase("exit"));
        }
        return;
      }

      // ── Étape 6 : Simulation de La Charge (galop en ligne → tir synchronisé) ──
      if (step === 6) {
        setActiveStage("charge");
        setSalutPhase("idle");
        if (prev > 6) {
          // Retour arrière depuis l'étape 7 : ligne en posture de tir, sans recul parasite
          setChargePhase("fire-settled");
        } else {
          // Entrée avant : réinitialisation complète et déroulement nominal
          setChargeRunKey((k) => k + 1);
          setChargePhase("vanish");
          scheduleTimer(() => setChargePhase("advance"), 550);
          scheduleTimer(() => setChargePhase("fire"), 2750);
        }
        return;
      }

      // ── Étape 7 : Déboîtement après La Charge ──
      if (step === 7) {
        setActiveStage("charge");
        setSalutPhase("idle");
        if (prev === -1) {
          // Entrée directe par l'arrière (depuis le slide 18) : état final stable
          setChargePhase("exited");
        } else if (
          chargePhaseRef.current === "fire" ||
          chargePhaseRef.current === "fire-settled"
        ) {
          setChargePhase("exit");
        } else {
          // Clic rapide pendant le galop : calage instantané sur la ligne puis déboîtement
          setChargePhase("fire-settled");
          scheduleNextFrames(() => setChargePhase("exit"));
        }
      }
    };

    const observer = new MutationObserver(syncFromReveal);
    observer.observe(section, {
      attributes: true,
      attributeFilter: ["class"],
    });
    observer.observe(root, {
      subtree: true,
      attributes: true,
      attributeFilter: ["class"],
    });

    syncFromReveal();

    return () => {
      clearScheduled();
      observer.disconnect();
    };
  }, []);

  return (
    <Slide
      id="pratique"
      notes="Présenter les deux temps fondamentaux d'une prestation de Tbourida avant la vidéo. Clic 1 : le Salut (الهدَّة · التشويرة · التحية). Clic 2 : photographie de la Hadda. Clic 3 : progression de la timeline vers le second temps. Clic 4 : la Charge (الطَّلقة) et sa photographie. Clic 5 : simulation du Salut (avancée au trot puis salut). Clic 6 : déboîtement après le Salut. Clic 7 : simulation de la Charge (galop puis tir synchronisé). Clic 8 : déboîtement après la Charge."
    >
      <div ref={rootRef} className={styles.slide} data-active-stage={activeStage}>
        {/* Marqueurs natifs Reveal.js pour les 4 étapes de simulation (fragments 4 à 7) */}
        <span className={`fragment custom ${styles.simMarker}`} data-fragment-index="4" aria-hidden="true" />
        <span className={`fragment custom ${styles.simMarker}`} data-fragment-index="5" aria-hidden="true" />
        <span className={`fragment custom ${styles.simMarker}`} data-fragment-index="6" aria-hidden="true" />
        <span className={`fragment custom ${styles.simMarker}`} data-fragment-index="7" aria-hidden="true" />

        <div className={styles.bgAtmosphere} aria-hidden="true" />
        <div className={styles.warmGlow} aria-hidden="true" />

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

        {/* ── SIMULATION DU PREMIER TEMPS (Fragments 4 & 5) : Le Salut ── */}
        <div
          key={`salut-${salutRunKey}`}
          className={styles.simStage}
          data-phase={salutPhase}
        >
          <div className={styles.simBackdrop}>
            <Image
              src="/images/icons/face/mahrek-tbourida.jpeg"
              alt="Le Mehrek vu de face, bordé de tentes et de drapeaux"
              fill
              sizes="1920px"
              className="object-cover"
            />
          </div>

          <header className={styles.simPlaque}>
            <p className={styles.simEyebrow}>Premier temps · Simulation</p>
            <h2 className={styles.simTitle}>Le Salut</h2>
            <p className={styles.simSubtitle}>
              <span className={styles.simSubtitleAr} dir="rtl" lang="ar">
                الهدَّة · التشويرة · التحية
              </span>{" "}
              · Avancée au trot en ligne unie
            </p>
          </header>

          {simRiders.map((r, i) => {
            const k = i - 7;
            const dx = k * SPACING * (VANISH.scale - 1);
            const dy = VANISH.y - (FINAL_TOP + 0.88 * SIZE);
            const exitOrder = 14 - i; // droite (14) → gauche (0)
            const exitDx = 1180 - k * SPACING;
            const exitDur = Math.max(0.85, exitDx / EXIT_SPEED_PX_PER_S);
            const style = {
              left: `calc(50% + ${k * SPACING - SIZE / 2}px)`,
              top: FINAL_TOP,
              "--dx": `${dx}px`,
              "--dy": `${dy}px`,
              "--s": VANISH.scale,
              "--exit-dx": `${exitDx}px`,
              "--exit-delay": `${(exitOrder * 0.24).toFixed(2)}s`,
              "--exit-dur": `${exitDur.toFixed(2)}s`,
              zIndex: 10 + (7 - Math.abs(k)),
            } as CSSProperties;

            return (
              <div key={i} className={styles.simRider} style={style}>
                <div className={styles.simBob}>
                  <span className={styles.simShadow} />
                  <span className={styles.simDust} />
                  <Image
                    src={r.faceSrc}
                    alt={r.alt}
                    width={2048}
                    height={2048}
                    sizes="300px"
                    className={`${styles.simSprite} ${styles.simSpriteFace}`}
                  />
                  <Image
                    src={r.salutSrc}
                    alt={`${r.alt} en position de salut`}
                    width={2048}
                    height={2048}
                    sizes="300px"
                    className={`${styles.simSprite} ${styles.simSpriteSalut}`}
                  />
                  <Image
                    src={r.rightSrc}
                    alt={`${r.alt} se déboîtant vers la droite`}
                    width={2048}
                    height={2048}
                    sizes="300px"
                    className={`${styles.simSprite} ${styles.simSpriteRight} ${
                      r.isClair ? styles.simSpriteClairTint : ""
                    }`}
                  />
                </div>
              </div>
            );
          })}

          <div className={`${styles.simBanner} ${styles.simBannerSalut}`}>
            <p className={styles.simBannerTitle}>
              Le Salut (<span dir="rtl" lang="ar">الهدَّة</span>)
            </p>
            <p className={styles.simBannerText}>
              Les 15 cavaliers avancent lentement sur une seule ligne, au trot
              maîtrisé, puis présentent leur salut à la ligne d’arrivée.
            </p>
          </div>

          <div className={`${styles.simBanner} ${styles.simBannerExit}`}>
            <p className={styles.simBannerTitle}>
              Fin du Salut · Déboîtement de la Sorba
            </p>
            <p className={styles.simBannerText}>
              Les cavaliers se déboîtent dans l’ordre, de droite à gauche, et
              quittent le Mehrek pour se repositionner avant la charge.
            </p>
          </div>

          <p className={styles.simSource}>
            Sources : UNESCO, dossier 01483 ; règlement officiel des concours de
            Tbourida.
          </p>
        </div>

        {/* ── SIMULATION DU DEUXIÈME TEMPS (Fragments 6 & 7) : La Charge ── */}
        <div
          key={`charge-${chargeRunKey}`}
          className={styles.chargeStage}
          data-phase={chargePhase}
        >
          <div className={styles.simBackdrop}>
            <Image
              src="/images/icons/face/mahrek-tbourida.jpeg"
              alt="Le Mehrek vu de face, bordé de tentes et de drapeaux"
              fill
              sizes="1920px"
              className="object-cover"
            />
          </div>

          <header className={`${styles.simPlaque} ${styles.chargePlaque}`}>
            <p className={`${styles.simEyebrow} ${styles.chargeEyebrow}`}>
              Deuxième temps · Simulation
            </p>
            <h2 className={styles.simTitle}>La Charge</h2>
            <p className={styles.simSubtitle}>
              <span className={styles.simSubtitleAr} dir="rtl" lang="ar">
                الطَّلقة
              </span>{" "}
              · Galop en ligne et tir synchronisé
            </p>
          </header>

          {/* Onde de fumée et d'éclair de poudre au moment du tir synchronisé */}
          <div className={styles.chargeSmokeBand} aria-hidden="true" />
          <div className={styles.chargeShotFlash} aria-hidden="true" />

          {simRiders.map((r, i) => {
            const k = i - 7;
            const dx = k * SPACING * (VANISH.scale - 1);
            const dy = VANISH.y - (FINAL_TOP + 0.88 * SIZE);
            const exitOrder = 14 - i; // droite (14) → gauche (0)
            const exitDx = 1180 - k * SPACING;
            const exitDur = Math.max(0.85, exitDx / EXIT_SPEED_PX_PER_S);
            const style = {
              left: `calc(50% + ${k * SPACING - SIZE / 2}px)`,
              top: FINAL_TOP,
              "--dx": `${dx}px`,
              "--dy": `${dy}px`,
              "--s": VANISH.scale,
              "--exit-dx": `${exitDx}px`,
              "--exit-delay": `${(exitOrder * 0.24).toFixed(2)}s`,
              "--exit-dur": `${exitDur.toFixed(2)}s`,
              zIndex: 10 + (7 - Math.abs(k)),
            } as CSSProperties;

            return (
              <div key={i} className={styles.chargeRider} style={style}>
                <div className={styles.chargeBob}>
                  <span className={styles.simShadow} />
                  <span className={styles.chargeDust} />
                  <Image
                    src={r.faceSrc}
                    alt={r.alt}
                    width={2048}
                    height={2048}
                    sizes="300px"
                    className={`${styles.simSprite} ${styles.chargeSpriteFace}`}
                  />
                  <Image
                    src={r.chargeSrc}
                    alt={`${r.alt} déclenchant le tir de la Charge`}
                    width={2048}
                    height={2048}
                    sizes="300px"
                    className={`${styles.simSprite} ${styles.chargeSpriteFire}`}
                  />
                  <Image
                    src={r.rightSrc}
                    alt={`${r.alt} se déboîtant vers la droite`}
                    width={2048}
                    height={2048}
                    sizes="300px"
                    className={`${styles.simSprite} ${styles.chargeSpriteRight} ${
                      r.isClair ? styles.simSpriteClairTint : ""
                    }`}
                  />
                </div>
              </div>
            );
          })}

          <div
            className={`${styles.simBanner} ${styles.chargeBanner} ${styles.chargeBannerFire}`}
          >
            <p className={`${styles.simBannerTitle} ${styles.chargeBannerTitle}`}>
              La Charge (<span dir="rtl" lang="ar">الطَّلقة</span>)
            </p>
            <p className={styles.simBannerText}>
              Les 15 cavaliers s’élancent au galop sur une même ligne et
              déclenchent un tir à blanc parfaitement synchronisé.
            </p>
          </div>

          <div className={`${styles.simBanner} ${styles.chargeBannerExit}`}>
            <p className={`${styles.simBannerTitle} ${styles.chargeBannerTitle}`}>
              Fin de la Charge · Déboîtement de la Sorba
            </p>
            <p className={styles.simBannerText}>
              Après la détonation, les cavaliers se déboîtent de droite à gauche
              et quittent le Mehrek en bon ordre.
            </p>
          </div>

          <p className={styles.simSource}>
            Sources : UNESCO, dossier 01483 ; règlement officiel des concours de
            Tbourida.
          </p>
        </div>

        {/* Cadre doré permanent au premier plan */}
        <div className="pointer-events-none absolute inset-0 z-20">
          <SlideFrame />
        </div>
      </div>
    </Slide>
  );
}
