import implante from "@/assets/proc-implante.jpg";
import protocolo from "@/assets/proc-protocolo.jpg";
import lentes from "@/assets/proc-lentes.jpg";
import { ArrowUpRight } from "lucide-react";
import { WHATSAPP_URL } from "./WhatsAppFloat";

const items = [
  {
    img: implante,
    title: "Implante Dentário",
    benefit: "Volte a sorrir e mastigar com confiança.",
    desc: "Reposição definitiva de dentes perdidos com tecnologia digital, planejamento preciso e materiais de altíssimo padrão.",
  },
  {
    img: protocolo,
    title: "Prótese Protocolo",
    benefit: "Recupere seu sorriso completo em poucas etapas.",
    desc: "Protocolo fixo sobre implantes — estética, função e estabilidade para uma nova fase da sua vida.",
  },
  {
    img: lentes,
    title: "Lentes de Contato em Porcelana",
    benefit: "Um sorriso natural, harmônico e radiante.",
    desc: "Facetas ultrafinas em porcelana, planejadas digitalmente para resultados naturais e duradouros.",
  },
];

export function Procedures() {
  return (
    <section id="procedimentos" className="bg-white py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-gold-deep">Nossos Procedimentos</p>
          <h2 className="mt-4 font-serif text-4xl text-ink md:text-5xl">
            Tratamentos premium para um <em className="text-gradient-gold not-italic">sorriso de verdade</em>
          </h2>
          <p className="mt-5 text-muted-foreground">
            Cada paciente recebe um plano único, executado com tecnologia digital e materiais
            selecionados.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {items.map((it) => (
            <article
              key={it.title}
              className="group overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-black/5 transition-all hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={it.img}
                  alt={it.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="font-serif text-2xl">{it.title}</h3>
                </div>
              </div>
              <div className="p-7">
                <p className="font-serif text-xl italic text-gold-deep">"{it.benefit}"</p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{it.desc}</p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-gold-deep"
                >
                  Saber mais no WhatsApp
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
