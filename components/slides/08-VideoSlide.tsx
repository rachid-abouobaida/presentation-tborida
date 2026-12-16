"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

import GoldDivider from "@/components/ui/GoldDivider";
import MoroccanStar from "@/components/ui/MoroccanStar";
import Slide from "@/components/ui/Slide";
import SlideFrame from "@/components/ui/SlideFrame";
import tbouridaFallbackImg from "@/public/images/tbnourida.jpg";

import styles from "./VideoSlide.module.css";

const VIDEO_ID = "OOOY5vlFi0E";
const START_SECONDS = 105; // 01:45
const END_SECONDS = 125; // 02:05
const WATCH_URL = `https://www.youtube.com/watch?v=${VIDEO_ID}&t=${START_SECONDS}s`;
const THUMB_MAXRES = `https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`;
const THUMB_HQ = `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`;

function buildEmbedUrl(autoplay: boolean, origin: string): string {
  const params = new URLSearchParams({
    start: String(START_SECONDS),
    end: String(END_SECONDS),
    autoplay: autoplay ? "1" : "0",
    mute: "0",
    rel: "0",
    modestbranding: "1",
    playsinline: "1",
    enablejsapi: "1",
    fs: "1",
  });
  if (origin) {
    params.set("origin", origin);
  }
  return `https://www.youtube.com/embed/${VIDEO_ID}?${params.toString()}`;
}

function postYT(
  iframe: HTMLIFrameElement | null,
  payload: Record<string, unknown>
) {
  if (!iframe?.contentWindow) return;
  try {
    iframe.contentWindow.postMessage(JSON.stringify(payload), "*");
  } catch {
    /* Ignorer si l'iframe n'est pas encore chargée. */
  }
}

function enforceMaxVolume(iframe: HTMLIFrameElement | null) {
  postYT(iframe, { event: "command", func: "unMute", args: [] });
  postYT(iframe, { event: "command", func: "setVolume", args: [100] });
}

export default function VideoSlide() {
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerMarkerRef = useRef<HTMLSpanElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const [thumbSrc, setThumbSrc] = useState<string>(THUMB_MAXRES);
  const [isImmersive, setIsImmersive] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [isMutedByPolicy, setIsMutedByPolicy] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [embedBlocked, setEmbedBlocked] = useState(false);

  const wasPresentRef = useRef(false);
  const prevFragmentVisibleRef = useRef(false);
  const enteredNativeFsRef = useRef(false);

  // État synchrone du lecteur YouTube préchargé (pour éviter les délais/pertes de geste utilisateur)
  const ytReadyRef = useRef(false);
  const isImmersiveRef = useRef(false);
  const hasStartedPlayingRef = useRef(false);
  const pendingPlayRef = useRef(false);
  const handshakeTimerRef = useRef<number | null>(null);
  const autoplayFallbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && !window.navigator.onLine) {
      setThumbSrc(tbouridaFallbackImg.src);
    }
  }, []);

  const clearTimers = useCallback(() => {
    if (handshakeTimerRef.current !== null) {
      window.clearInterval(handshakeTimerRef.current);
      handshakeTimerRef.current = null;
    }
    if (autoplayFallbackTimerRef.current !== null) {
      window.clearTimeout(autoplayFallbackTimerRef.current);
      autoplayFallbackTimerRef.current = null;
    }
  }, []);

  const sendHandshake = useCallback(() => {
    const iframe = iframeRef.current;
    postYT(iframe, {
      event: "listening",
      id: "tbourida-passe-fullscreen",
      channel: "widget",
    });
    postYT(iframe, {
      event: "command",
      func: "addEventListener",
      args: ["onReady"],
    });
    postYT(iframe, {
      event: "command",
      func: "addEventListener",
      args: ["onStateChange"],
    });
    postYT(iframe, {
      event: "command",
      func: "addEventListener",
      args: ["onError"],
    });
  }, []);

  const startHandshakeLoop = useCallback(() => {
    if (handshakeTimerRef.current !== null) {
      window.clearInterval(handshakeTimerRef.current);
    }
    let attempts = 0;
    sendHandshake();
    handshakeTimerRef.current = window.setInterval(() => {
      attempts += 1;
      if (ytReadyRef.current || attempts > 30) {
        if (handshakeTimerRef.current !== null) {
          window.clearInterval(handshakeTimerRef.current);
          handshakeTimerRef.current = null;
        }
        return;
      }
      sendHandshake();
    }, 250);
  }, [sendHandshake]);

  const loadIframe = useCallback(
    (autoplay: boolean) => {
      const iframe = iframeRef.current;
      if (!iframe) return;
      ytReadyRef.current = false;
      const origin =
        typeof window !== "undefined" ? window.location.origin : "";
      iframe.src = buildEmbedUrl(autoplay, origin);
      startHandshakeLoop();
    },
    [startHandshakeLoop]
  );

  const unloadIframe = useCallback(() => {
    clearTimers();
    const iframe = iframeRef.current;
    if (iframe) {
      postYT(iframe, { event: "command", func: "pauseVideo", args: [] });
      iframe.setAttribute("src", "about:blank");
      iframe.removeAttribute("src");
    }
    ytReadyRef.current = false;
    pendingPlayRef.current = false;
    hasStartedPlayingRef.current = false;
  }, [clearTimers]);

  const scheduleAudioPlayRetry = useCallback(() => {
    if (autoplayFallbackTimerRef.current !== null) {
      window.clearTimeout(autoplayFallbackTimerRef.current);
    }
    // Relance propre avec le son au maximum si le lecteur était encore en mise en tampon
    autoplayFallbackTimerRef.current = window.setTimeout(() => {
      if (!isImmersiveRef.current || hasStartedPlayingRef.current) return;
      const iframe = iframeRef.current;
      if (!iframe) return;
      enforceMaxVolume(iframe);
      postYT(iframe, {
        event: "command",
        func: "seekTo",
        args: [START_SECONDS, true],
      });
      postYT(iframe, { event: "command", func: "playVideo", args: [] });
    }, 1200);
  }, []);

  const commandPlayFromStart = useCallback(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;
    enforceMaxVolume(iframe);
    postYT(iframe, {
      event: "command",
      func: "seekTo",
      args: [START_SECONDS, true],
    });
    postYT(iframe, { event: "command", func: "playVideo", args: [] });
    scheduleAudioPlayRetry();
  }, [scheduleAudioPlayRetry]);

  const requestNativeFullscreen = useCallback(() => {
    const docEl = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void> | void;
    };
    if (!docEl || document.fullscreenElement) return;
    try {
      const req = docEl.requestFullscreen
        ? docEl.requestFullscreen()
        : docEl.webkitRequestFullscreen?.();
      enteredNativeFsRef.current = true;
      if (req && typeof (req as Promise<void>).catch === "function") {
        (req as Promise<void>).catch(() => {
          enteredNativeFsRef.current = false;
        });
      }
    } catch {
      enteredNativeFsRef.current = false;
    }
  }, []);

  const exitNativeFullscreen = useCallback(() => {
    if (!enteredNativeFsRef.current) return;
    enteredNativeFsRef.current = false;
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {
        /* Ignorer si le plein écran a déjà été quitté */
      });
    }
  }, []);

  const returnToSlide = useCallback(
    (markAsEnded: boolean) => {
      if (autoplayFallbackTimerRef.current !== null) {
        window.clearTimeout(autoplayFallbackTimerRef.current);
        autoplayFallbackTimerRef.current = null;
      }
      isImmersiveRef.current = false;
      pendingPlayRef.current = false;
      hasStartedPlayingRef.current = false;

      const iframe = iframeRef.current;
      if (iframe) {
        postYT(iframe, { event: "command", func: "pauseVideo", args: [] });
        postYT(iframe, {
          event: "command",
          func: "seekTo",
          args: [START_SECONDS, true],
        });
        if (document.activeElement === iframe) {
          iframe.blur();
        }
      }
      setIsVideoReady(false);
      setIsMutedByPolicy(false);
      setIsImmersive(false);
      if (markAsEnded) {
        setHasEnded(true);
      }
      window.setTimeout(() => {
        exitNativeFullscreen();
      }, 320);
    },
    [exitNativeFullscreen]
  );

  const startImmersivePlayback = useCallback(() => {
    if (typeof window !== "undefined" && !window.navigator.onLine) {
      setEmbedBlocked(true);
      setIsVideoReady(false);
      isImmersiveRef.current = true;
      setIsImmersive(true);
      return;
    }

    setEmbedBlocked(false);
    setHasEnded(false);
    setIsMutedByPolicy(false);
    setIsVideoReady(false);
    hasStartedPlayingRef.current = false;
    pendingPlayRef.current = true;
    isImmersiveRef.current = true;
    setIsImmersive(true);

    // 1. Si l'iframe préchargée est déjà prête, lancer immédiatement la lecture (zéro délai)
    if (ytReadyRef.current) {
      commandPlayFromStart();
    } else {
      // 2. Sinon (clic très rapide dès l'arrivée), charger avec autoplay=1 :
      //    dès que le lecteur répond, handleMessage appellera commandPlayFromStart() + filet de sécurité
      loadIframe(true);
    }

    // 3. Demander le plein écran natif après la commande de lecture
    requestNativeFullscreen();
  }, [commandPlayFromStart, loadIframe, requestNativeFullscreen]);

  const handleUnmuteClick = useCallback(() => {
    const iframe = iframeRef.current;
    postYT(iframe, { event: "command", func: "unMute", args: [] });
    postYT(iframe, { event: "command", func: "setVolume", args: [100] });
    postYT(iframe, { event: "command", func: "playVideo", args: [] });
    setIsMutedByPolicy(false);
  }, []);

  // Sur le geste clavier Suivant : lancer playVideo() puis plein écran dans le geste synchrone
  useEffect(() => {
    const root = rootRef.current;
    const marker = triggerMarkerRef.current;
    if (!root || !marker) return;
    const section = root.closest("section");
    if (!section) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!section.classList.contains("present")) return;
      if (marker.classList.contains("visible")) return;
      if (
        event.key === "ArrowRight" ||
        event.key === " " ||
        event.key === "PageDown" ||
        event.key === "Enter"
      ) {
        if (ytReadyRef.current) {
          enforceMaxVolume(iframeRef.current);
          postYT(iframeRef.current, { event: "command", func: "playVideo", args: [] });
        }
        requestNativeFullscreen();
      }
    };

    window.addEventListener("keydown", handleKeyDown, { capture: true });
    return () =>
      window.removeEventListener("keydown", handleKeyDown, { capture: true });
  }, [requestNativeFullscreen]);

  // Écoute permanente de l'API YouTube (préchargement, démarrage, fin à 02:05, blocage)
  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const handleIframeLoad = () => {
      if (wasPresentRef.current) {
        startHandshakeLoop();
      }
    };

    const handleMessage = (event: MessageEvent) => {
      if (
        event.origin !== "https://www.youtube.com" &&
        event.origin !== "https://www.youtube-nocookie.com"
      ) {
        return;
      }
      if (iframe.contentWindow && event.source !== iframe.contentWindow) {
        return;
      }

      let payload: unknown = event.data;
      if (typeof payload === "string") {
        try {
          payload = JSON.parse(payload);
        } catch {
          return;
        }
      }
      if (!payload || typeof payload !== "object") return;

      const data = payload as {
        event?: string;
        info?: number | { playerState?: number; currentTime?: number };
      };

      // Connexion établie avec le lecteur YouTube
      if (!ytReadyRef.current) {
        ytReadyRef.current = true;
        if (handshakeTimerRef.current !== null) {
          window.clearInterval(handshakeTimerRef.current);
          handshakeTimerRef.current = null;
        }
        if (pendingPlayRef.current && isImmersiveRef.current) {
          commandPlayFromStart();
        }
      }

      if (data.event === "onError") {
        setEmbedBlocked(true);
        return;
      }

      if (data.event === "onReady") {
        if (pendingPlayRef.current && isImmersiveRef.current) {
          commandPlayFromStart();
        }
        return;
      }

      if (!isImmersiveRef.current) return;

      if (data.event === "onStateChange") {
        if (data.info === 1) {
          if (!hasStartedPlayingRef.current) {
            enforceMaxVolume(iframe);
          }
          hasStartedPlayingRef.current = true;
          pendingPlayRef.current = false;
          if (autoplayFallbackTimerRef.current !== null) {
            window.clearTimeout(autoplayFallbackTimerRef.current);
            autoplayFallbackTimerRef.current = null;
          }
          setIsMutedByPolicy(false);
          setIsVideoReady(true);
        } else if (data.info === 0) {
          returnToSlide(true);
        }
        return;
      }

      if (
        data.event === "infoDelivery" &&
        data.info &&
        typeof data.info === "object"
      ) {
        const { playerState, currentTime } = data.info;
        if (playerState === 1) {
          if (!hasStartedPlayingRef.current) {
            enforceMaxVolume(iframe);
          }
          hasStartedPlayingRef.current = true;
          pendingPlayRef.current = false;
          if (autoplayFallbackTimerRef.current !== null) {
            window.clearTimeout(autoplayFallbackTimerRef.current);
            autoplayFallbackTimerRef.current = null;
          }
          setIsMutedByPolicy(false);
          setIsVideoReady(true);
        }
        if (
          playerState === 0 ||
          (hasStartedPlayingRef.current &&
            typeof currentTime === "number" &&
            currentTime >= END_SECONDS - 0.15)
        ) {
          returnToSlide(true);
        }
      }
    };

    window.addEventListener("message", handleMessage);
    iframe.addEventListener("load", handleIframeLoad);

    return () => {
      window.removeEventListener("message", handleMessage);
      iframe.removeEventListener("load", handleIframeLoad);
    };
  }, [commandPlayFromStart, returnToSlide, startHandshakeLoop]);

  // Synchronise les 5 étapes avec Reveal.js + précharge le lecteur dès l'arrivée sur le slide 18
  useEffect(() => {
    const root = rootRef.current;
    const marker = triggerMarkerRef.current;
    if (!root || !marker) return;
    const section = root.closest("section");
    if (!section) return;

    const syncFromReveal = () => {
      const isPresent = section.classList.contains("present");
      const fragVisible = marker.classList.contains("visible");
      const wasPresent = wasPresentRef.current;
      const prevFrag = prevFragmentVisibleRef.current;

      wasPresentRef.current = isPresent;
      prevFragmentVisibleRef.current = fragVisible;

      if (!isPresent) {
        if (wasPresent) {
          exitNativeFullscreen();
          unloadIframe();
          isImmersiveRef.current = false;
          setIsImmersive(false);
          setIsVideoReady(false);
          setIsMutedByPolicy(false);
          setHasEnded(false);
          setEmbedBlocked(false);
        }
        return;
      }

      // Dès l'entrée sur le slide 18, précharger le lecteur silencieusement derrière la miniature
      if (!wasPresent && typeof window !== "undefined" && window.navigator.onLine) {
        loadIframe(false);
      }

      // Arrivée directe par retour arrière depuis le slide 19 : rester calmement sur la miniature
      if (!wasPresent && fragVisible) {
        isImmersiveRef.current = false;
        setIsImmersive(false);
        setIsVideoReady(false);
        setHasEnded(true);
        return;
      }

      // Arrivée normale sur le slide 18 : titre, introduction et miniature vidéo
      if (!fragVisible) {
        if (isImmersiveRef.current) {
          returnToSlide(false);
        } else {
          setHasEnded(false);
          setEmbedBlocked(false);
        }
        return;
      }

      // Clic sur Suivant : passage progressif de la miniature en plein écran + lecture auto à 01:45
      if (fragVisible && !prevFrag) {
        startImmersivePlayback();
      }
    };

    const observer = new MutationObserver(syncFromReveal);
    observer.observe(section, { attributes: true, attributeFilter: ["class"] });
    observer.observe(marker, { attributes: true, attributeFilter: ["class"] });

    syncFromReveal();

    return () => {
      observer.disconnect();
      unloadIframe();
    };
  }, [
    exitNativeFullscreen,
    loadIframe,
    returnToSlide,
    startImmersivePlayback,
    unloadIframe,
  ]);

  // Si l'utilisateur quitte manuellement le plein écran natif (Échap), revenir proprement au slide 18
  useEffect(() => {
    const onFullscreenChange = () => {
      if (!document.fullscreenElement && enteredNativeFsRef.current) {
        enteredNativeFsRef.current = false;
        if (isImmersiveRef.current && !embedBlocked) {
          returnToSlide(true);
        }
      }
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, [embedBlocked, returnToSlide]);

  const handleThumbnailError = useCallback(() => {
    setThumbSrc((current) => {
      if (current === THUMB_MAXRES) return THUMB_HQ;
      return tbouridaFallbackImg.src;
    });
  }, []);

  const handleThumbnailLoad = useCallback(
    (e: React.SyntheticEvent<HTMLImageElement>) => {
      if (
        thumbSrc === THUMB_MAXRES &&
        e.currentTarget.naturalWidth > 0 &&
        e.currentTarget.naturalWidth <= 120
      ) {
        setThumbSrc(THUMB_HQ);
      }
    },
    [thumbSrc]
  );

  return (
    <Slide
      id="video"
      notes={
        <>
          <p>
            <strong>1. Arrivée :</strong> Titre « Une passe de Tbourida »,
            courte introduction et miniature 16:9 de la vidéo (lecteur préchargé
            en arrière-plan).
          </p>
          <p>
            <strong>2–3. Clic Suivant :</strong> La miniature passe en plein
            écran avec une transition douce légèrement ralentie (1,3 s) et lance
            automatiquement l’extrait YouTube de 01:45 à 02:05.
          </p>
          <p>
            <strong>4. Fin de la vidéo (02:05) :</strong> Retour automatique à
            la miniature et à l’habillage du slide 18.
          </p>
          <p>
            <strong>5. Clic suivant :</strong> Navigation normale de Reveal.js
            vers le slide 19.
          </p>
        </>
      }
    >
      <div
        ref={rootRef}
        className={styles.slide}
        data-immersive={isImmersive ? "true" : "false"}
        data-video-ready={isVideoReady ? "true" : "false"}
        data-muted-fallback={isMutedByPolicy ? "true" : "false"}
      >
        {/* Fragment unique : déclenche l'expansion plein écran + lecture auto (le clic suivant passe au slide 19) */}
        <span
          ref={triggerMarkerRef}
          className={`fragment custom ${styles.simMarker}`}
          data-fragment-index="0"
          aria-hidden="true"
        />

        <div className={styles.bgAtmosphere} aria-hidden="true" />
        <div className={styles.grain} aria-hidden="true" />
        <div className={styles.warmGlow} aria-hidden="true" />
        <SlideFrame />

        {/* En-tête : titre, sous-titre et courte introduction */}
        <header className={styles.introHeader}>
          <p className={styles.eyebrow}>
            <span className={styles.diamond} aria-hidden="true" />
            III · La Tbourida en pratique
            <span className={styles.diamond} aria-hidden="true" />
          </p>
          <h1 className={styles.title}>Une passe de Tbourida</h1>
          <p className={styles.subtitle}>
            De la maîtrise des cavaliers à la synchronisation de la Talqa.
          </p>
          <GoldDivider className={styles.headerDivider} width={340} />
          <p className={styles.introText}>
            Après les repères et les simulations, observons une prestation
            réelle sur le Mehrek : la tenue de la ligne, l’élan collectif et
            l’instant précis de la détonation.
          </p>
        </header>

        {/* Conteneur unique : miniature 16:9 centrée → expansion ralentie plein écran + lecteur YouTube */}
        <div className={styles.cinemaMorph}>
          {/* Lecteur YouTube persistant préchargé dès l'arrivée sur le slide */}
          <iframe
            ref={iframeRef}
            className={styles.videoIframe}
            title="Une passe de Tbourida — extrait vidéo (01:45 à 02:05)"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            onError={() => setEmbedBlocked(true)}
          />

          {/* Miniature visible à l'arrivée (cliquable aussi pour lancer/revoir) */}
          <div
            className={styles.thumbnailLayer}
            onClick={() => {
              if (!isImmersive) {
                startImmersivePlayback();
              }
            }}
            role="button"
            tabIndex={isImmersive ? -1 : 0}
            aria-label="Lancer l’extrait vidéo Une passe de Tbourida en plein écran"
            onKeyDown={(e) => {
              if (!isImmersive && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                startImmersivePlayback();
              }
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={thumbSrc}
              alt="Miniature de la vidéo Une passe de Tbourida"
              className={styles.thumbnailImg}
              onLoad={handleThumbnailLoad}
              onError={handleThumbnailError}
            />
            <div className={styles.thumbnailScrim} aria-hidden="true" />
            <div className={styles.playEmblem} aria-hidden="true">
              <span className={styles.playTriangle} />
            </div>
            <div className={styles.thumbCaptionBar}>
              <span className={styles.thumbBadge}>
                <MoroccanStar
                  className={styles.thumbBadgeStar}
                  strokeWidth={4}
                />
                01:45 → 02:05 · 20 s
              </span>
              <span className={styles.thumbLabel}>Extrait réel · Mehrek</span>
            </div>
          </div>

          {/* Commandes discrètes pendant la lecture plein écran */}
          {isImmersive && !embedBlocked ? (
            <div className={styles.immersiveToolbar}>
              <span className={styles.toolbarChip}>01:45 → 02:05</span>
              {isMutedByPolicy ? (
                <button
                  type="button"
                  className={styles.toolbarUnmuteBtn}
                  onClick={(e) => {
                    e.currentTarget.blur();
                    handleUnmuteClick();
                  }}
                >
                  Activer le son
                </button>
              ) : null}
              <button
                type="button"
                className={styles.toolbarBtn}
                onClick={(e) => {
                  e.currentTarget.blur();
                  setEmbedBlocked(true);
                }}
              >
                Lecteur bloqué ?
              </button>
              <button
                type="button"
                className={styles.toolbarBtn}
                onClick={(e) => {
                  e.currentTarget.blur();
                  returnToSlide(true);
                }}
              >
                Retour au slide
              </button>
            </div>
          ) : null}

          {/* Affichage de remplacement propre si YouTube bloque la lecture intégrée */}
          {isImmersive && embedBlocked ? (
            <div className={styles.fallbackBox}>
              <Image
                src={tbouridaFallbackImg}
                alt="Sorba de Tbourida lors d’une passe"
                fill
                sizes="1920px"
                quality={80}
                className={styles.fallbackImg}
              />
              <div className={styles.fallbackScrim} aria-hidden="true" />
              <div className={styles.fallbackContent}>
                <p className={styles.fallbackKicker}>
                  Extrait vidéo · 01:45 → 02:05 (20 s)
                </p>
                <p className={styles.fallbackTitle}>
                  Lecture intégrée indisponible
                </p>
                <p className={styles.fallbackText}>
                  YouTube bloque la lecture intégrée dans cet environnement ou
                  la connexion est indisponible. Vous pouvez ouvrir directement
                  l’extrait calé à 01:45 sur YouTube.
                </p>
                <div className={styles.fallbackActions}>
                  <a
                    className={styles.primaryBtn}
                    href={WATCH_URL}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Ouvrir sur YouTube (01:45) ↗
                  </a>
                  <button
                    type="button"
                    className={styles.secondaryBtn}
                    onClick={(e) => {
                      e.currentTarget.blur();
                      loadIframe(true);
                      startImmersivePlayback();
                    }}
                  >
                    Réessayer
                  </button>
                  <button
                    type="button"
                    className={styles.secondaryBtn}
                    onClick={(e) => {
                      e.currentTarget.blur();
                      returnToSlide(true);
                    }}
                  >
                    Retour au slide 18
                  </button>
                </div>
              </div>
            </div>
          ) : null}
        </div>

        {/* Barre inférieure discrète après le visionnage */}
        {hasEnded ? (
          <div className={styles.bottomStrip}>
            <span className={styles.completedBadge}>
              Extrait visionné · 01:45 → 02:05
            </span>
            <button
              type="button"
              className={styles.replayBtn}
              onClick={(e) => {
                e.currentTarget.blur();
                startImmersivePlayback();
              }}
            >
              ↺ Revoir l’extrait
            </button>
            <a
              className={styles.externalLink}
              href={WATCH_URL}
              target="_blank"
              rel="noreferrer"
            >
              YouTube ↗
            </a>
          </div>
        ) : null}
      </div>
    </Slide>
  );
}
