import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";

const imgs = [g1, g2, g3, g4, g5, g6];

export function Gallery() {
  return (
    <section className="bg-ink py-24 md:py-32 text-white">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Galeria</p>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl">
            Resultados reais que <em className="text-gradient-gold not-italic">transformam vidas</em>
          </h2>
        </div>

        <div className="mt-14 columns-2 gap-4 md:columns-3 [&>*]:mb-4">
          {imgs.map((src, i) => (
            <div
              key={i}
              className="group relative break-inside-avoid overflow-hidden rounded-2xl ring-1 ring-white/10"
            >
              <img
                src={src}
                alt={`Resultado ${i + 1}`}
                loading="lazy"
                className="w-full transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
