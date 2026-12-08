"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";

import fallbackHorse from "@/public/images/tbnourida.jpg";

const viewerScript = "/vendor/model-viewer.min.js";

const annotations = [
  {
    id: "head",
    number: "01",
    title: "Tête & encolure",
    description: "Équilibre et direction du mouvement.",
    position: "0m 0.62m 0.82m",
    normal: "0m 0m 1m",
  },
  {
    id: "body",
    number: "02",
    title: "Corps & poitrine",
    description: "Volume du tronc et capacité d’effort.",
    position: "0m 0.02m 0.08m",
    normal: "0m 1m 0m",
  },
  {
    id: "legs",
    number: "03",
    title: "Membres & locomotion",
    description: "Appuis, propulsion et stabilité.",
    position: "0m -0.72m 0.18m",
    normal: "0m 0m 1m",
  },
];

export default function HorseModelExperience() {
  const viewerRef = useRef<HTMLElement | null>(null);
  const [selected, setSelected] = useState(annotations[0]);
  const [viewerReady, setViewerReady] = useState(false);
  const [modelLoaded, setModelLoaded] = useState(false);
  const [modelFailed, setModelFailed] = useState(false);

  useEffect(() => {
    let active = true;
    let modelTimeout: number | undefined;
    const viewer = viewerRef.current;
    const handleLoad = () => {
      window.clearTimeout(modelTimeout);
      setModelLoaded(true);
      setModelFailed(false);
    };
    const handleError = () => {
      window.clearTimeout(modelTimeout);
      setModelLoaded(false);
      setModelFailed(true);
    };
    const markReady = () => {
      if (active && customElements.get("model-viewer")) {
        setViewerReady(true);
        modelTimeout = window.setTimeout(() => {
          setModelFailed(true);
        }, 12000);
      }
    };

    viewer?.addEventListener("load", handleLoad);
    viewer?.addEventListener("error", handleError);

    if (customElements.get("model-viewer")) {
      markReady();
    } else {
      let script = document.querySelector<HTMLScriptElement>(
        `script[data-model-viewer="${viewerScript}"]`,
      );
      if (!script) {
        script = document.createElement("script");
        script.type = "module";
        script.src = viewerScript;
        script.dataset.modelViewer = viewerScript;
        document.head.appendChild(script);
      }

      script.addEventListener("load", markReady);
      script.addEventListener("error", () => {
        if (active) handleError();
      });
      customElements.whenDefined("model-viewer").then(markReady);
    }

    return () => {
      active = false;
      window.clearTimeout(modelTimeout);
      viewer?.removeEventListener("load", handleLoad);
      viewer?.removeEventListener("error", handleError);
    };
  }, []);

  const keepRevealKeysAvailable = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      (event.target as HTMLElement).blur?.();
      return;
    }
    if (
      event.target instanceof HTMLElement &&
      event.target.closest("model-viewer") &&
      ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " "].includes(event.key)
    ) {
      event.stopPropagation();
    }
  };

  const fallbackVisible = !modelLoaded || modelFailed;

  return (
    <div
      className="grid h-full min-h-0 grid-cols-[minmax(0,1fr)_330px] gap-6"
      onKeyDownCapture={keepRevealKeysAvailable}
    >
      <div
        className="relative min-h-0 overflow-hidden border border-gold/40 bg-[#f7f7f4] shadow-[0_16px_45px_-30px_rgb(31_29_26/0.55)]"
        data-prevent-swipe
      >
        <Image
          src={fallbackHorse}
          alt="Photographie de Tbourida utilisée comme solution de repli si le modèle 3D ne charge pas"
          fill
          sizes="75vw"
          className={`object-cover transition-opacity duration-500 ${fallbackVisible ? "opacity-100" : "opacity-0"}`}
        />
        <div className={`absolute inset-0 bg-gradient-to-t from-white/75 via-white/20 to-white/10 transition-opacity duration-500 ${fallbackVisible ? "opacity-100" : "opacity-0"}`} />

        <model-viewer
          ref={viewerRef}
          className={`absolute inset-0 h-full w-full bg-transparent transition-opacity duration-700 ${modelLoaded && !modelFailed ? "opacity-100" : "pointer-events-none opacity-0"}`}
          src="/models/arabian-horse-generic.glb"
          alt="Modèle 3D générique d’un cheval arabe, présenté comme référence anatomique et non comme un Barbe ou un Arabe-Barbe"
          camera-controls=""
          auto-rotate=""
          rotation-per-second="8deg"
          auto-rotate-delay="900"
          camera-orbit="28deg 76deg 3.3m"
          camera-target="0m 0m 0m"
          min-camera-orbit="auto 25deg 2.4m"
          max-camera-orbit="auto 115deg 5m"
          shadow-intensity="0.65"
          exposure="1.05"
          environment-image="neutral"
          interaction-prompt="auto"
          interaction-prompt-threshold="1800"
          reveal="auto"
          touch-action="pan-y"
          data-prevent-swipe=""
          tabindex={0}
        >
          {annotations.map((annotation) => (
            <button
              key={annotation.id}
              slot={`hotspot-${annotation.id}`}
              className={`flex h-[52px] w-[52px] items-center justify-center rounded-full border-[3px] border-white text-[20px] font-bold text-white shadow-[0_4px_18px_rgb(0_0_0/0.32)] transition-transform hover:scale-110 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-carmine ${selected.id === annotation.id ? "bg-carmine" : "bg-emerald"}`}
              data-position={annotation.position}
              data-normal={annotation.normal}
              aria-label={`${annotation.title} : ${annotation.description}`}
              aria-pressed={selected.id === annotation.id}
              onClick={() => setSelected(annotation)}
            >
              {annotation.number}
            </button>
          ))}
        </model-viewer>

        {fallbackVisible ? (
          <div className="absolute inset-x-8 bottom-8 flex items-end justify-between gap-6">
            <p className="max-w-[650px] bg-white/90 px-5 py-3 text-[20px] leading-snug text-ink shadow-sm">
              {modelFailed
                ? "Le modèle 3D n’a pas pu charger. Voici une photographie de Tbourida en remplacement."
                : "Chargement du modèle 3D… Faites glisser pour tourner, utilisez la molette pour zoomer."}
            </p>
            <span className="bg-white/90 px-4 py-2 text-[18px] font-bold text-emerald shadow-sm">
              Solution de repli
            </span>
          </div>
        ) : null}

        <p className="absolute left-5 top-5 max-w-[620px] bg-white/90 px-4 py-2 text-[17px] leading-snug text-ink shadow-sm">
          Modèle générique de cheval arabe — référence anatomique, pas une représentation Barbe / Arabe-Barbe.
        </p>
      </div>

      <aside className="flex min-h-0 flex-col justify-between border-l-[5px] border-emerald bg-white/85 px-6 py-5 shadow-sm">
        <div>
          <p className="text-[18px] font-bold uppercase tracking-[0.17em] text-carmine">Repères morphologiques</p>
          <div className="mt-5 space-y-3">
            {annotations.map((annotation) => (
              <button
                key={annotation.id}
                type="button"
                className={`flex w-full items-center gap-3 border-b border-gold/40 py-3 text-left ${selected.id === annotation.id ? "text-carmine" : "text-emerald"}`}
                onClick={() => setSelected(annotation)}
                aria-pressed={selected.id === annotation.id}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald text-[17px] font-bold text-white">{annotation.number}</span>
                <span className="text-[22px] font-bold leading-tight">{annotation.title}</span>
              </button>
            ))}
          </div>
          <div aria-live="polite" className="mt-6 border-l-4 border-carmine pl-4">
            <h2 className="text-[27px] font-bold leading-tight text-emerald">{selected.title}</h2>
            <p className="mt-2 text-[22px] leading-snug text-ink">{selected.description}</p>
          </div>
          <div className="mt-5 space-y-2 border-t border-gold/50 pt-4">
            <p className="text-[17px] leading-snug text-ink"><strong className="text-emerald">Barbe</strong> · rusticité et endurance</p>
            <p className="text-[17px] leading-snug text-ink"><strong className="text-emerald">Arabe-Barbe</strong> · croisement et polyvalence</p>
          </div>
        </div>
        <div className="space-y-3 border-t border-gold/50 pt-4">
          <p className="text-[17px] leading-snug text-ink-soft">Glisser : rotation · molette/pincement : zoom</p>
          <p className="text-[16px] leading-snug text-ink-soft">Échap puis ← / → : navigation Reveal.js</p>
          <a
            href="https://mint.gg/free-3d-models/arabian-horse"
            target="_blank"
            rel="noreferrer"
            className="inline-block text-[15px] leading-snug text-emerald underline underline-offset-2"
          >
            Modèle Mint Modeler · CC0 1.0 ↗
          </a>
        </div>
      </aside>
    </div>
  );
}
