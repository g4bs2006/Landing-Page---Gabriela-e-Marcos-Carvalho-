import portrait from "@/assets/doctor-portrait.jpeg";
import attending from "@/assets/doctor-attending.jpeg";
import { Check, MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "./WhatsAppFloat";

const credentials = [
  "Graduado em Odontologia em 2007 (Manaus-AM)",
  "Especialista em Implantodontia pela São Leopoldo Mandic 2008-2010 (Campinas-SP)",
  "Mestre em Implantodontia pelo ILAPEO 2012-2014 (Curitiba-PR)",
  "Advanced Course in Implant Dentistry – Loma Linda University 2015 (Califórnia-EUA)",
  "Usuário CAD/CAM desde 2016 – sistema CEREC Dentsply Sirona (Alemanha-Deutschland)",
];

const seals = [
  "+19 anos de experiência",
  "Atendimento premium",
  "Tecnologia digital avançada",
];

export function Doctor() {
  return (
    <section id="doutor" className="relative bg-white py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,oklch(0.86_0.06_85/0.15),transparent_60%)]" />
      <div className="container relative mx-auto px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Images */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] shadow-luxe ring-1 ring-gold/20" style={{ boxShadow: "var(--shadow-luxe)" }}>
              <img src={portrait} alt="Dr. Marcos Carvalho" className="h-full w-full object-cover" loading="lazy" />
            </div>
            <div className="absolute -bottom-10 -right-4 w-2/3 overflow-hidden rounded-2xl ring-4 ring-white shadow-xl sm:-right-8 lg:-right-12">
              <img src={attending} alt="Atendimento Dr. Marcos Carvalho" className="h-full w-full object-cover" loading="lazy" />
            </div>
            <div className="absolute -top-4 -left-4 hidden md:block rounded-full border border-gold/40 bg-white/80 px-5 py-2 text-xs uppercase tracking-[0.3em] text-gold-deep backdrop-blur">
              CRO/AM
            </div>
          </div>

          {/* Text */}
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-gold-deep">Conheça</p>
            <h2 className="mt-4 font-serif text-4xl text-ink md:text-5xl">
              Dr. Marcos <em className="text-gradient-gold not-italic">Carvalho</em>
            </h2>
            <p className="mt-3 font-serif text-xl text-ink/70 italic">
              Especialista em Implantodontia, Facetas e Reabilitação Oral em Manaus
            </p>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              São anos dedicados na busca de conhecimento para oferecer aos pacientes o melhor
              atendimento e os melhores tratamentos — combinando ciência, tecnologia e um olhar
              estético único.
            </p>

            <ul className="mt-8 space-y-3">
              {credentials.map((c) => (
                <li key={c} className="flex items-start gap-3 text-sm text-ink/80">
                  <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-gold/20 text-gold-deep">
                    <Check className="h-3 w-3" />
                  </span>
                  {c}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              {seals.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-gold/40 bg-gold/5 px-4 py-1.5 text-xs font-medium text-gold-deep"
                >
                  ✓ {s}
                </span>
              ))}
            </div>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-white transition-all hover:bg-charcoal hover:shadow-xl"
            >
              <MessageCircle className="h-4 w-4" />
              Agendar com o Dr. Marcos
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
