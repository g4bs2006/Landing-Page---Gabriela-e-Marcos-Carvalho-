import { MessageCircle, Clock } from "lucide-react";
import { WHATSAPP_URL } from "./WhatsAppFloat";
import hero from "@/assets/hero-1.jpeg";

export function Urgency() {
  return (
    <section className="relative overflow-hidden py-28 md:py-36 text-white">
      <img src={hero} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
      <div className="absolute inset-0 bg-gradient-to-br from-ink/95 via-ink/85 to-charcoal/90" />
      <div className="container relative mx-auto px-6 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-gold">
          <Clock className="h-3 w-3" /> Agenda limitada esta semana
        </span>
        <h2 className="mx-auto mt-6 max-w-3xl font-serif text-4xl leading-tight md:text-6xl">
          Agende sua avaliação e descubra o melhor tratamento para o seu{" "}
          <em className="text-gradient-gold not-italic">sorriso</em>.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-white/70">
          Reservamos um número limitado de avaliações por semana para garantir um atendimento
          verdadeiramente premium.
        </p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#25D366] px-10 py-5 text-lg font-medium text-white shadow-2xl transition-transform hover:scale-105"
        >
          <MessageCircle className="h-6 w-6" />
          Chamar no WhatsApp
        </a>
      </div>
    </section>
  );
}
