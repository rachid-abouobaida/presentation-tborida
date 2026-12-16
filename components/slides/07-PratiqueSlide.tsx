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
const PRESENTER_ARME_DIR = "/images/icons/presenter-arme";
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
    presenterArmeSrc: `${PRESENTER_ARME_DIR}/${file}`,
    rightSrc: `${RIGHT_DIR}/${rightFile}`,
    chargeSrc: `${CHARGE_DIR}/${file}`,
    isClair,
    alt,
  };
});

type ActiveStage = "timeline" | "salut" | "charge";
type SalutPhase = "idle" | "vanish" | "advance" | "salut" | "salut-settled" | "exit" | "exited";
type ChargePhase =
  | "idle"
  | "lineup"
  | "cmd1-launch"
  | "cmd2-tchwira"
  | "cmd2-tchwira-settled"
  | "cmd3-galop"
  | "cmd3-galop-settled"
  | "cmd4-fusils"
  | "cmd4-fusils-settled"
  | "fire"
  | "fire-settled"
  | "exit"
  | "exited";

type ChargeCommand = {
  index: number;
  num: string;
  arabic: string;
  titleFr: string;
  descFr: string;
  tag?: string;
};

const CHARGE_COMMANDS: readonly ChargeCommand[] = [
  {
    index: 1,
    num: "01",
    arabic: "يا بسم الله",
    titleFr: "Le lancement",
    descFr: "La Sorba entre sur le Mehrek dans une démarche équilibrée, régulière et harmonieuse, exprimant la Nakhwa de chaque cheval.",
    tag: "النخوة",
  },
  {
    index: 2,
    num: "02",
    arabic: "آلحافيض الله",
    titleFr: "La levée des armes",
    descFr: "Levée synchronisée des fusils et avancée lente sur le Mehrek.",
    tag: "التَّشويرة",
  },
  {
    index: 3,
    num: "03",
    arabic: "الخيل",
    titleFr: "Le mouvement des chevaux",
    descFr: "Accélération collective et passage au galop en ligne alignée.",
    tag: "Galop",
  },
  {
    index: 4,
    num: "04",
    arabic: "المكاحل الأولاد",
    titleFr: "Les mouvements des fusils",
    descFr: "Maniements traditionnels et synchronisés des fusils pendant la course, variant selon les pratiques régionales.",
    tag: "Maniement",
  },
  {
    index: 5,
    num: "05",
    arabic: "هوب",
    titleFr: "Le signal final",
    descFr: "Tir collectif synchronisé à l’arrivée sur la ligne du Mehrek.",
    tag: "Baroud",
  },
] as const;

function getActiveCommandIndex(phase: ChargePhase): number {
  switch (phase) {
    case "cmd1-launch":
      return 1;
    case "cmd2-tchwira":
    case "cmd2-tchwira-settled":
      return 2;
    case "cmd3-galop":
    case "cmd3-galop-settled":
      return 3;
    case "cmd4-fusils":
    case "cmd4-fusils-settled":
      return 4;
    case "fire":
    case "fire-settled":
      return 5;
    case "exit":
    case "exited":
      return 6;
    default:
      return 0;
  }
}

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
      for (let idx = 10; idx >= 2; idx--) {
        if (
          root
            .querySelector(`[data-fragment-index="${idx}"]`)
            ?.classList.contains("visible")
        ) {
          return idx;
        }
      }
      return 0; // Timeline (fragments 0 & 1)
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

      // ── Étape Timeline (fragments 0 & 1) ──
      if (step < 2) {
        setActiveStage("timeline");
        setSalutPhase("idle");
        setChargePhase("idle");
        return;
      }

      // ── Étape 2 : Simulation du Salut (avancée au trot → posture de salut) ──
      if (step === 2) {
        setActiveStage("salut");
        setChargePhase("idle");
        if (prev > 2) {
          // Retour arrière depuis 3/4/5 : affichage immédiat et propre en posture de salut
          setSalutPhase("salut-settled");
        } else {
          // Entrée avant : réinitialisation complète et déroulement nominal
          setSalutRunKey((k) => k + 1);
          setSalutPhase("vanish");
          scheduleTimer(() => setSalutPhase("advance"), 700);
          scheduleTimer(() => setSalutPhase("salut"), 12750);
        }
        return;
      }

      // ── Étape 3 : Déboîtement après le Salut ──
      if (step === 3) {
        setActiveStage("salut");
        setChargePhase("idle");
        if (prev > 3 || prev === -1) {
          // Retour arrière depuis La Charge ou entrée directe à l'étape 3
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

      // ── Étape 4 : Mise en ligne silencieuse des cavaliers sur la ligne de départ (avant 01) ──
      if (step === 4) {
        setActiveStage("charge");
        setSalutPhase("idle");
        if (prev < 4) {
          // Entrée avant dans la simulation de La Charge : réinitialisation propre
          setChargeRunKey((k) => k + 1);
        }
        setChargePhase("lineup");
        return;
      }

      // ── Étape 5 : Charge 01 — يا بسم الله (lancement au départ) ──
      if (step === 5) {
        setActiveStage("charge");
        setSalutPhase("idle");
        if (prev < 4) {
          setChargeRunKey((k) => k + 1);
        }
        setChargePhase("cmd1-launch");
        return;
      }

      // ── Étape 6 : Charge 02 — آلحافيض الله (levée des armes & التشويرة lente) ──
      if (step === 6) {
        setActiveStage("charge");
        setSalutPhase("idle");
        if (prev > 6) {
          setChargePhase("cmd2-tchwira-settled");
        } else {
          setChargePhase("cmd2-tchwira");
        }
        return;
      }

      // ── Étape 7 : Charge 03 — الخيل (accélération et passage au galop) ──
      if (step === 7) {
        setActiveStage("charge");
        setSalutPhase("idle");
        if (prev > 7) {
          setChargePhase("cmd3-galop-settled");
        } else {
          setChargePhase("cmd3-galop");
        }
        return;
      }

      // ── Étape 8 : Charge 04 — المكاحل الأولاد (mouvements synchronisés des fusils) ──
      if (step === 8) {
        setActiveStage("charge");
        setSalutPhase("idle");
        if (prev > 8) {
          setChargePhase("cmd4-fusils-settled");
        } else {
          setChargePhase("cmd4-fusils");
        }
        return;
      }

      // ── Étape 9 : Charge 05 — هوب (tir collectif synchronisé à l'arrivée) ──
      if (step === 9) {
        setActiveStage("charge");
        setSalutPhase("idle");
        if (prev > 9) {
          // Retour arrière depuis le déboîtement : ligne en posture de tir, sans recul parasite
          setChargePhase("fire-settled");
        } else {
          setChargePhase("fire");
        }
        return;
      }

      // ── Étape 10 : Déboîtement et sortie progressive après La Charge ──
      if (step === 10) {
        setActiveStage("charge");
        setSalutPhase("idle");
        if (prev === -1) {
          // Entrée directe par l'arrière (depuis le slide suivant) : état final stable
          setChargePhase("exited");
        } else if (
          chargePhaseRef.current === "fire" ||
          chargePhaseRef.current === "fire-settled"
        ) {
          setChargePhase("exit");
        } else {
          // Saut direct avant la fin du tir : calage instantané sur la ligne puis déboîtement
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

  const activeCmdIndex = getActiveCommandIndex(chargePhase);
  const activeCommand =
    activeCmdIndex >= 1 && activeCmdIndex <= 5
      ? CHARGE_COMMANDS[activeCmdIndex - 1]
      : null;

  return (
    <Slide
      id="pratique"
      notes="Présenter les deux temps fondamentaux d'une prestation de Tbourida avant la vidéo. Clic 1 : Premier temps — Le Salut (الهدَّة · التشويرة · التحية). Clic 2 : Deuxième temps — La Charge (الطَّلقة). Clic 3 : simulation du Salut (avancée au trot puis salut). Clic 4 : déboîtement après le Salut. Clic 5 : entrée dans La Charge — cavaliers alignés sur la ligne de départ. Clic 6 (01) : « يا بسم الله » (lancement). Clic 7 (02) : « آلحافيض الله » (levée des armes et progression lente التشويرة). Clic 8 (03) : « الخيل » (accélération et galop). Clic 9 (04) : « المكاحل الأولاد » (mouvements des fusils). Clic 10 (05) : « هوب » (tir collectif synchronisé à l'arrivée). Clic 11 : déboîtement et sortie progressive de la Sorba."
    >
      <div ref={rootRef} className={styles.slide} data-active-stage={activeStage}>
        {/* Marqueurs natifs Reveal.js : Salut (2-3) et La Charge — alignement départ (4) + 5 commandements + sortie (5-10) */}
        <span className={`fragment custom ${styles.simMarker}`} data-fragment-index="2" aria-hidden="true" />
        <span className={`fragment custom ${styles.simMarker}`} data-fragment-index="3" aria-hidden="true" />
        <span className={`fragment custom ${styles.simMarker}`} data-fragment-index="4" aria-hidden="true" />
        <span className={`fragment custom ${styles.simMarker}`} data-fragment-index="5" aria-hidden="true" />
        <span className={`fragment custom ${styles.simMarker}`} data-fragment-index="6" aria-hidden="true" />
        <span className={`fragment custom ${styles.simMarker}`} data-fragment-index="7" aria-hidden="true" />
        <span className={`fragment custom ${styles.simMarker}`} data-fragment-index="8" aria-hidden="true" />
        <span className={`fragment custom ${styles.simMarker}`} data-fragment-index="9" aria-hidden="true" />
        <span className={`fragment custom ${styles.simMarker}`} data-fragment-index="10" aria-hidden="true" />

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
                </div>
                <div className={styles.titleRow}>
                  <h2 className={`${styles.stepTitle} ${styles.stepTitleSalut}`}>
                    Le Salut
                  </h2>
                  <p className={styles.arabicTerms} dir="rtl" lang="ar">
                    الهدَّة · التشويرة · التحية
                  </p>
                </div>
                <div className={styles.cardRule} aria-hidden="true" />
                <div className={`${styles.stepDesc} ${styles.stepDescSalut}`}>
                  <p className={styles.stepDescLine}>
                    La Sorba entre sur le Mehrek dans une démarche équilibrée,
                    régulière et harmonieuse, où chaque cheval exprime sa Nakhwa
                    (
                    <span className={styles.inlineArabic} dir="rtl" lang="ar">
                      النخوة
                    </span>
                    ).
                  </p>
                  <p className={styles.stepDescLine}>
                    C&apos;est l&apos;occasion de mettre en valeur les montures,
                    les tenues et les parures des cavaliers devant les
                    spectateurs et le jury.
                  </p>
                </div>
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
                data-fragment-index="0"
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
                data-fragment-index="1"
              >
                <div className={styles.stepMeta}>
                  <span
                    className={`${styles.stepPill} ${styles.stepPillCharge}`}
                  >
                    Second temps
                  </span>
                </div>
                <div className={styles.titleRow}>
                  <h2 className={`${styles.stepTitle} ${styles.stepTitleCharge}`}>
                    La Charge
                  </h2>
                  <p className={styles.arabicTerms} dir="rtl" lang="ar">
                    الطَّلقة
                  </p>
                </div>
                <div className={styles.cardRule} aria-hidden="true" />
                <ul className={`${styles.stepDesc} ${styles.stepDescChargeList}`}>
                  <li className={styles.chargeBulletItem}>
                    <span className={styles.chargeBulletDot} aria-hidden="true" />
                    <span>
                      <strong>Diversité culturelle&nbsp;:</strong> chaque région
                      possède sa propre manière d&apos;exécuter la charge.
                    </span>
                  </li>
                  <li className={styles.chargeBulletItem}>
                    <span className={styles.chargeBulletDot} aria-hidden="true" />
                    <span>
                      <strong>Styles vestimentaires&nbsp;:</strong> Nasiria ·
                      Khiyatiya · Charkaouia · Rahalia
                    </span>
                  </li>
                  <li className={styles.chargeBulletItem}>
                    <span className={styles.chargeBulletDot} aria-hidden="true" />
                    <span>
                      <strong>Gestuelle&nbsp;:</strong> orientation des fusils
                      vers le ciel ou vers le sol.
                    </span>
                  </li>
                  <li className={styles.chargeBulletItem}>
                    <span className={styles.chargeBulletDot} aria-hidden="true" />
                    <span>
                      <strong>Appels traditionnels&nbsp;:</strong>{" "}
                      <span className={styles.inlineArabic} dir="rtl" lang="ar">
                        الندهة
                      </span>{" "}
                      — des commandes qui varient selon les régions.
                    </span>
                  </li>
                  <li className={styles.chargeBulletItem}>
                    <span className={styles.chargeBulletDot} aria-hidden="true" />
                    <span>Expressions propres à chaque Sorba.</span>
                  </li>
                </ul>
              </article>

              <div className={styles.nodeCell}>
                <span className={styles.connectorLeft} aria-hidden="true" />
                <span className={styles.connectorRight} aria-hidden="true" />
                <div
                  className={`fragment custom ${styles.node} ${styles.nodeCharge} ${styles.animNodeCharge}`}
                  data-fragment-index="1"
                  aria-label="Étape 2 : La Charge"
                >
                  <MoroccanStar className={styles.nodeStar} filled />
                  <span className={styles.nodeNumber}>02</span>
                  <span className={styles.nodeHalo} aria-hidden="true" />
                </div>
              </div>

              <figure
                className={`fragment custom ${styles.photoWrap} ${styles.photoWrapCharge} ${styles.animPhotoCharge}`}
                data-fragment-index="1"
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
              "--stride-delay": `${((Math.abs(k) % 3) * 0.035).toFixed(3)}s`,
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
              · Commandements du Moqaddem &amp; tir synchronisé
            </p>
          </header>

          {/* Panneau discret des commandements du Moqaddem (zone ciel haut-droit) */}
          <aside
            className={styles.cmdHud}
            data-visible={activeCmdIndex >= 1 ? "true" : "false"}
            data-completed={activeCmdIndex === 6 ? "true" : "false"}
            aria-live="polite"
            aria-label="Commandements traditionnels du Moqaddem"
          >
            <div className={styles.cmdRail} aria-hidden="true">
              {CHARGE_COMMANDS.map((cmd) => {
                const state =
                  activeCmdIndex === cmd.index
                    ? "active"
                    : activeCmdIndex > cmd.index
                      ? "done"
                      : "pending";
                return (
                  <span
                    key={cmd.num}
                    className={styles.cmdStepPip}
                    data-state={state}
                  >
                    <span className={styles.cmdStepNum}>{cmd.num}</span>
                  </span>
                );
              })}
            </div>

            {activeCommand ? (
              <div
                key={activeCommand.num}
                className={`${styles.cmdCard} ${
                  activeCommand.index === 5 ? styles.cmdCardFinal : ""
                }`}
              >
                <div className={styles.cmdMetaRow}>
                  <span className={styles.cmdLabel}>
                    Commandement {activeCommand.num} / 05 · Moqaddem
                  </span>
                  {activeCommand.tag ? (
                    <span
                      className={styles.cmdPhaseTag}
                      dir={
                        activeCommand.index === 1 || activeCommand.index === 2
                          ? "rtl"
                          : undefined
                      }
                      lang={
                        activeCommand.index === 1 || activeCommand.index === 2
                          ? "ar"
                          : undefined
                      }
                    >
                      {activeCommand.tag}
                    </span>
                  ) : null}
                </div>
                <div className={styles.cmdMainRow}>
                  <div className={styles.cmdFrenchCol}>
                    <p className={styles.cmdTitleFr}>{activeCommand.titleFr}</p>
                    <p className={styles.cmdDescFr}>{activeCommand.descFr}</p>
                  </div>
                  <p className={styles.cmdArabic} dir="rtl" lang="ar">
                    {activeCommand.arabic}
                  </p>
                </div>
              </div>
            ) : null}
          </aside>

          {/* Nuage de poussière soulevé par la vitesse derrière les cavaliers au galop */}
          <div className={styles.chargeGallopDustWake} aria-hidden="true">
            <span className={styles.dustPlumeBack} />
            <span className={styles.dustPlumeMid} />
            <span className={styles.dustPlumeLow} />
          </div>

          {/* Onde de fumée, onde de choc et éclair de poudre au moment du tir synchronisé */}
          <div className={styles.chargeSmokeBand} aria-hidden="true" />
          <div className={styles.chargeShockwave} aria-hidden="true" />
          <div className={styles.chargeShotFlash} aria-hidden="true" />

          {/* Bulle de parole suivant le Moqaddem (cavalier central i = 7) pour chaque commandement */}
          <div
            className={styles.moqaddemBubbleTrack}
            data-visible={activeCommand ? "true" : "false"}
            aria-hidden="true"
          >
            {activeCommand ? (
              <div
                key={activeCommand.num}
                className={`${styles.moqaddemBubble} ${
                  activeCommand.index === 5 ? styles.moqaddemBubbleFinal : ""
                }`}
              >
                <span className={styles.moqaddemBubbleSpeaker}>
                  <span className={styles.moqaddemSpeakerDot} />
                  <span>Moqaddem</span>
                  <span className={styles.moqaddemSpeakerAr} dir="rtl" lang="ar">
                    المْقدم
                  </span>
                </span>
                <p className={styles.moqaddemBubbleText} dir="rtl" lang="ar">
                  «&nbsp;{activeCommand.arabic}
                  {activeCommand.index === 5 ? " !" : ""}&nbsp;»
                </p>
              </div>
            ) : null}
          </div>

          {simRiders.map((r, i) => {
            const k = i - 7;
            const dx = k * SPACING * (VANISH.scale - 1);
            const dy = VANISH.y - (FINAL_TOP + 0.88 * SIZE);
            const exitOrder = 14 - i; // droite (14) → gauche (0)
            const exitDx = 1180 - k * SPACING;
            const exitDur = Math.max(0.85, exitDx / EXIT_SPEED_PX_PER_S);
            const posAt = (p: number) => ({
              dx: `${(dx * (1 - p)).toFixed(1)}px`,
              dy: `${(dy * (1 - p)).toFixed(1)}px`,
              s: (VANISH.scale + p * (1 - VANISH.scale)).toFixed(4),
            });
            const pTchwira = posAt(0.28);
            const pGalop = posAt(0.72);
            const pFusils = posAt(0.94);

            const style = {
              left: `calc(50% + ${k * SPACING - SIZE / 2}px)`,
              top: FINAL_TOP,
              "--dx": `${dx}px`,
              "--dy": `${dy}px`,
              "--s": VANISH.scale,
              "--dx-tchwira": pTchwira.dx,
              "--dy-tchwira": pTchwira.dy,
              "--s-tchwira": pTchwira.s,
              "--dx-galop": pGalop.dx,
              "--dy-galop": pGalop.dy,
              "--s-galop": pGalop.s,
              "--dx-fusils": pFusils.dx,
              "--dy-fusils": pFusils.dy,
              "--s-fusils": pFusils.s,
              "--stride-delay": `${((Math.abs(k) % 3) * 0.035).toFixed(3)}s`,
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

                  {/* Repère visuel discret : mouvements synchronisés des fusils (04 — المكاحل الأولاد) */}
                  <span className={styles.rifleMotionCue} aria-hidden="true">
                    <svg viewBox="0 0 120 84" fill="none" className={styles.rifleCueSvg}>
                      <path
                        d="M18 58 A 48 48 0 0 1 102 58"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeDasharray="10 7"
                      />
                      <line
                        x1="28"
                        y1="44"
                        x2="92"
                        y2="24"
                        stroke="#fff7df"
                        strokeWidth="5"
                        strokeLinecap="round"
                        className={styles.rifleCueBar}
                      />
                    </svg>
                  </span>

                  {/* Éclat synchronisé à la bouche du fusil au signal final (05 — هوب) */}
                  <span className={styles.chargeMuzzleBurst} aria-hidden="true" />

                  <Image
                    src={r.faceSrc}
                    alt={r.alt}
                    width={2048}
                    height={2048}
                    sizes="300px"
                    className={`${styles.simSprite} ${styles.chargeSpriteFace}`}
                  />
                  <Image
                    src={r.presenterArmeSrc}
                    alt={`${r.alt} en position présenter arme`}
                    width={2048}
                    height={2048}
                    sizes="300px"
                    className={`${styles.simSprite} ${styles.chargeSpritePresenter}`}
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
              Après la détonation, les cavaliers se déboîtent et quittent le Mehrek en bon ordre.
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
