import Slide from "@/components/ui/Slide";
import SlideFrame from "@/components/ui/SlideFrame";
import GoldDivider from "@/components/ui/GoldDivider";

const chapters = [
  "Origines historiques",
  "Acteurs & composantes du patrimoine",
  "La Tbourida en pratique",
  "Préservation & valorisation",
];

export default function ProgrammeSlide() {
  return (
    <Slide
      id="plan"
      notes="Annoncer les quatre parties. Le fil conducteur est celui d’un patrimoine vivant : une histoire, des communautés, une pratique, puis les enjeux de sa continuité. Durée : 30 secondes."
    >
      <SlideFrame />
      <div className="flex h-full flex-col px-[132px] py-[76px]">
        <header className="text-center">
          <p className="text-[21px] font-bold uppercase tracking-[0.26em] text-emerald">
            En 15 minutes
          </p>
          <h1 className="mt-3 text-[82px] font-bold leading-none text-carmine">
            Plan
          </h1>
          <GoldDivider className="mx-auto mt-7" width={400} />
        </header>
        <ol className="mx-auto mt-8 grid w-full max-w-[1400px] flex-1 grid-cols-2 content-center gap-x-20 gap-y-7">
          {chapters.map((chapter, index) => (
            <li
              className="flex min-h-[210px] items-center gap-8 border-b border-gold/50 bg-white/70 px-8 py-7"
              key={chapter}
            >
              <span className="text-[76px] font-bold leading-none text-carmine/80">
                0{index + 1}
              </span>
              <span className="max-w-[480px] text-[36px] font-bold leading-tight text-emerald">
                {chapter}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </Slide>
  );
}
