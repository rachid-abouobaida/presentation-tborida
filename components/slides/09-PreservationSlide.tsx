import { ContentSlide } from "./shared";

const actors = [
  {
    title: "État · Culture",
    role: "Inventaire national, documentation et sauvegarde du patrimoine immatériel.",
    accent: "#C1272D",
  },
  {
    title: "FRMSE · Sport équestre",
    role: "Règlements, concours, formation et parcours des jeunes cavaliers.",
    accent: "#006233",
  },
  {
    title: "SOREC · Filière équine",
    role: "Élevage, haras nationaux et concours organisés avec la FRMSE.",
    accent: "#C1272D",
  },
  {
    title: "UNESCO · Reconnaissance",
    role: "Inscription sur la Liste représentative en 2021; appel à une sauvegarde durable.",
    accent: "#006233",
  },
];

export default function PreservationSlide() {
  return (
    <ContentSlide
      id="preservation"
      eyebrow="IV · Préservation & valorisation"
      title="Des rôles complémentaires, à distinguer"
      source="Sources : UNESCO 16.COM 8.B.26 ; FRMSE ; SOREC. Détails en webographie."
      notes="Bien distinguer les responsabilités. La Direction du patrimoine culturel gère l’inventaire et les actions de sauvegarde culturelle. La FRMSE encadre la pratique sportive et ses règles, ses concours et ses formations. La SOREC intervient dans l’élevage et les haras, et coorganise les concours avec la FRMSE. L’inscription UNESCO en 2021 est une reconnaissance internationale et s’accompagne d’une vigilance contre la commercialisation excessive. Durée : 2 minutes."
    >
      <div className="grid h-full grid-cols-2 content-center gap-x-8 gap-y-7 pt-6">
        {actors.map((actor, index) => (
          <div
            className="min-h-[220px] border-t-[7px] bg-white/90 px-8 py-6 shadow-sm"
            key={actor.title}
            style={{ borderColor: actor.accent }}
          >
            <p className="text-[20px] font-bold uppercase tracking-[0.18em] text-carmine">0{index + 1}</p>
            <h2 className="mt-2 text-[33px] font-bold text-emerald">{actor.title}</h2>
            <p className="mt-3 max-w-[700px] text-[25px] leading-snug text-ink">{actor.role}</p>
          </div>
        ))}
      </div>
    </ContentSlide>
  );
}
