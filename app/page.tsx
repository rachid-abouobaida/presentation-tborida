import Presentation from "@/components/Presentation";
import { slides } from "@/components/slides";

export default function Home() {
  return (
    <main>
      <Presentation>
        {slides.map(({ id, Component }) => (
          <Component key={id} />
        ))}
      </Presentation>
    </main>
  );
}
