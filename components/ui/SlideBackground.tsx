import Image, { type StaticImageData } from "next/image";

type SlideBackgroundProps = {
  src: StaticImageData | string;
  alt?: string;
  /** Classes du voile (par défaut : voile blanc translucide + léger flou). */
  veilClassName?: string;
  preload?: boolean;
};

/**
 * Image plein cadre + voile de lisibilité.
 * Le voile `bg-white/75 backdrop-blur-sm` laisse deviner l'ambiance
 * de la photo tout en garantissant le contraste du contenu.
 */
export default function SlideBackground({
  src,
  alt = "",
  veilClassName = "bg-white/75 backdrop-blur-sm",
  preload = false,
}: SlideBackgroundProps) {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden={alt ? undefined : true}>
      <Image
        src={src}
        alt={alt}
        fill
        preload={preload}
        sizes="100vw"
        quality={80}
        placeholder={typeof src === "string" ? "empty" : "blur"}
        className="object-cover"
      />
      <div className={`absolute inset-0 ${veilClassName}`} />
      {/* Fondu crème très doux vers les bords pour unifier avec le canevas */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgb(250_248_245/0.65)_100%)]" />
    </div>
  );
}
