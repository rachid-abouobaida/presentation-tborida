import type { ReactNode } from "react";

import Slide from "@/components/ui/Slide";
import SlideFrame from "@/components/ui/SlideFrame";
import GoldDivider from "@/components/ui/GoldDivider";

export function ContentSlide({
  id,
  title,
  eyebrow,
  source,
  notes,
  children,
}: {
  id: string;
  title: string;
  eyebrow?: string;
  source?: string;
  notes?: ReactNode;
  children: ReactNode;
}) {
  return (
    <Slide id={id} notes={notes}>
      <SlideFrame />
      <div className="relative flex h-full flex-col px-[112px] pb-[64px] pt-[58px]">
        <header className="shrink-0">
          {eyebrow ? (
            <p className="text-[20px] font-bold uppercase tracking-[0.24em] text-emerald">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="mt-2 text-[68px] font-bold leading-[1.05] text-carmine">
            {title}
          </h1>
          <GoldDivider className="mt-5" width={320} />
        </header>
        <div className="min-h-0 flex-1">{children}</div>
        {source ? (
          <p className="mt-3 shrink-0 text-[17px] text-ink-soft">{source}</p>
        ) : null}
      </div>
    </Slide>
  );
}

export function Photo({
  children,
  className = "",
  caption,
}: {
  children: ReactNode;
  className?: string;
  caption?: ReactNode;
}) {
  return (
    <figure className={`relative overflow-hidden rounded-sm shadow-lg ${className}`}>
      {children}
      {caption ? (
        <figcaption className="absolute inset-x-0 bottom-0 bg-ink/75 px-4 py-3 text-[17px] text-white">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function InfoCard({
  number,
  title,
  children,
}: {
  number?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="border-l-[5px] border-emerald bg-white/85 px-7 py-6 shadow-sm">
      {number ? (
        <span className="text-[19px] font-bold tracking-[0.16em] text-carmine">
          {number}
        </span>
      ) : null}
      <h2 className="mt-2 text-[34px] font-bold leading-tight text-emerald">
        {title}
      </h2>
      <div className="mt-3 text-[25px] leading-snug text-ink">{children}</div>
    </div>
  );
}

export function SourceTag({ children }: { children: ReactNode }) {
  return <span className="text-[17px] text-ink-soft">{children}</span>;
}
