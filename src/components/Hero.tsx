import heroClinic from "@/assets/hero-clinic.jpg";
import { ArrowRight, MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "./WhatsAppFloat";

export function Hero() {
  return (
    <section id="inicio" className="relative h-screen min-h-[640px] w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroClinic}
          alt="Consultório Clínica Dr. Marcos Carvalho"
          className="h-full w-full object-cover animate-slow-zoom"
          fetchPriority="high"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/60 to-ink/90" />

      <div className="relative z-10 flex h-full items-center">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl animate-fade-in-up">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-gold backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" /> Odontologia Premium · Manaus
            </p>
            <h1 className="font-serif text-4xl leading-[1.05] text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Transforme seu sorriso com{" "}
              <span className="text-gradient-gold italic">tecnologia, estética</span> e segurança
            </h1>
            <p className="mt-6 max-w-2xl text-base text-white/80 sm:text-lg md:text-xl font-light">
              Implantes dentários, protocolo fixo e lentes de contato dental em porcelana com
              atendimento premium em Manaus.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#25D366] px-8 py-4 text-base font-medium text-white shadow-luxe transition-all hover:scale-[1.02] hover:shadow-2xl"
                style={{ boxShadow: "var(--shadow-luxe)" }}
              >
                <MessageCircle className="h-5 w-5" />
                Agendar avaliação pelo WhatsApp
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-8 py-4 text-base text-white backdrop-blur transition-all hover:border-gold hover:text-gold"
              >
                Falar com especialista
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
