"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { RevealApi, RevealConfig } from "reveal.js";

/** Dimensions logiques du canevas : 16:9 en Full HD. */
export const SLIDE_WIDTH = 1920;
export const SLIDE_HEIGHT = 1080;

type PresentationProps = {
  /** Les diapositives (<section>) à afficher, dans l'ordre. */
  children: ReactNode;
  /** Surcharge optionnelle de la configuration Reveal.js. */
  config?: Partial<RevealConfig>;
};

const DEFAULT_CONFIG: RevealConfig = {
  width: SLIDE_WIDTH,
  height: SLIDE_HEIGHT,
  margin: 0,
  minScale: 0.1,
  maxScale: 3,
  center: false,
  hash: true,
  controls: true,
  controlsTutorial: false,
  progress: true,
  slideNumber: "c/t",
  showSlideNumber: "all",
  transition: "fade",
  transitionSpeed: "default",
  backgroundTransition: "fade",
  embedded: false,
  keyboard: true,
  touch: true,
};

/**
 * Conteneur Reveal.js.
 *
 * Reveal.js manipule directement le DOM et accède à `window` : il est donc
 * chargé dynamiquement, côté client uniquement, à l'intérieur d'un `useEffect`.
 * Le rendu serveur ne produit que le balisage statique des diapositives.
 */
export default function Presentation({ children, config }: PresentationProps) {
  const deckRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<RevealApi | null>(null);
  const [ready, setReady] = useState(false);
  const [jumpInput, setJumpInput] = useState("");

  useEffect(() => {
    // Garde contre le double montage de React Strict Mode et les démontages
    // survenant avant la fin de l'import dynamique.
    let cancelled = false;

    const handleRevealNext = () => {
      revealRef.current?.next();
    };
    window.addEventListener("tb:reveal-next", handleRevealNext);

    // Saut direct : taper un numéro (pavé numérique ou rangée de chiffres) puis Entrée.
    let buffer = "";
    let timer: ReturnType<typeof setTimeout> | undefined;
    const resetJump = () => {
      buffer = "";
      setJumpInput("");
      if (timer) clearTimeout(timer);
    };
    const handleJumpKey = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      const deck = revealRef.current;
      if (!deck) return;

      if (/^[0-9]$/.test(event.key)) {
        buffer = (buffer + event.key).slice(0, 3);
        setJumpInput(buffer);
        if (timer) clearTimeout(timer);
        timer = setTimeout(resetJump, 4000);
        event.preventDefault();
        event.stopPropagation();
      } else if (buffer && event.key === "Enter") {
        const total = deck.getTotalSlides();
        const n = Math.min(Math.max(parseInt(buffer, 10), 1), total);
        resetJump();
        deck.slide(n - 1, 0);
        event.preventDefault();
        event.stopPropagation();
      } else if (buffer && event.key === "Escape") {
        resetJump();
        event.preventDefault();
        event.stopPropagation();
      } else if (buffer && event.key === "Backspace") {
        buffer = buffer.slice(0, -1);
        setJumpInput(buffer);
        event.preventDefault();
        event.stopPropagation();
      }
    };
    // Phase de capture : évite que Reveal traite Entrée/Échap pendant la saisie.
    window.addEventListener("keydown", handleJumpKey, true);

    const init = async () => {
      const [{ default: Reveal }, { default: Notes }, { default: Zoom }] =
        await Promise.all([
          import("reveal.js"),
          import("reveal.js/plugin/notes"),
          import("reveal.js/plugin/zoom"),
        ]);

      if (cancelled || !deckRef.current || revealRef.current) return;

      const deck = new Reveal(deckRef.current, {
        ...DEFAULT_CONFIG,
        ...config,
        plugins: [Notes, Zoom],
      });
      revealRef.current = deck;

      await deck.initialize();
      if (!cancelled) setReady(true);
    };

    init().catch((error: unknown) => {
      console.error("[Presentation] Échec d'initialisation de Reveal.js", error);
    });

    return () => {
      cancelled = true;
      window.removeEventListener("tb:reveal-next", handleRevealNext);
      window.removeEventListener("keydown", handleJumpKey, true);
      if (timer) clearTimeout(timer);
      try {
        revealRef.current?.destroy();
      } catch {
        /* Reveal peut ne pas être totalement initialisé : on ignore. */
      }
      revealRef.current = null;
    };
    // La configuration est figée au montage : Reveal n'est pas ré-initialisé.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className={`h-dvh w-screen bg-cream transition-opacity duration-700 ${
        ready ? "opacity-100" : "opacity-0"
      }`}
    >
      <div ref={deckRef} className="reveal">
        <div className="slides">{children}</div>
      </div>
      {jumpInput ? (
        <div className="pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded border border-gold/70 bg-white/95 px-6 py-3 font-serif text-2xl text-ink shadow-lg">
          Aller au slide <span className="font-bold text-carmine">{jumpInput}</span>
          <span className="ml-3 text-base text-ink-soft">Entrée ↵</span>
        </div>
      ) : null}
    </div>
  );
}
