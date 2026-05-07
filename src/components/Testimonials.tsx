import { Star } from "lucide-react";
import edson from "@/assets/reviews/edson.png";
import danna from "@/assets/reviews/danna.png";
import maria from "@/assets/reviews/maria.png";

const items = [
  {
    name: "Edson Régis",
    avatar: edson,
    meta: "Local Guide · 20 avaliações",
    when: "2 meses atrás",
    text: "Fiz 2 implantes complicados com o Dr Marcos. Fiquei muito satisfeito com todo o processo e resultado final. O Dr. faz questão de fazer cada etapa com bastante calma e sempre acompanhando o estado do paciente, isso faz toda a diferença. Além disso ele conta com todo equipamento de ponta para alcançar o melhor resultado.",
  },
  {
    name: "Danna Brasil",
    avatar: danna,
    meta: "1 avaliação",
    when: "2 meses atrás",
    text: "Quando eu escolhi o Dr. Marcos eu tinha medo imenso \u201Cainda tenho\u201D mas ele me fez me sentir segura, eu amo o trabalho dele, o atendimento, o acolhimento, a qualidade de tudo, a clínica é com equipamentos atuais e completos, agradeço imensamente pelo grande profissional responsável que ele é. Obrigada Dr. Marcos, obrigada todos os profissionais que trabalham com ele.",
  },
  {
    name: "Maria Raimunda Bianca",
    avatar: maria,
    meta: "3 avaliações",
    when: "2 meses atrás",
    text: "Sou paciente do Dr. Marcos Carvalho a 15 anos aproximadamente. Profissional habilidoso e competente em implantes, restaurações e demais serviços odontológicos. Diferenciais: pronto atendimento sem distinção, assepsia do local, boas práticas de segurança, diversas possibilidades de pagamento e equipamentos e técnicas atualizadas.",
  },
];

export function Testimonials() {
  return (
    <section id="depoimentos" className="bg-gradient-to-b from-white to-secondary py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-gold-deep">Depoimentos</p>
          <h2 className="mt-4 font-serif text-4xl text-ink md:text-5xl">
            Histórias de quem voltou a <em className="text-gradient-gold not-italic">sorrir</em>
          </h2>
          <p className="mt-4 text-sm text-muted-foreground">
            Avaliações reais publicadas no Google Meu Negócio
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {items.map((t, i) => (
            <article
              key={i}
              className="flex flex-col rounded-3xl bg-white p-6 shadow-soft ring-1 ring-black/5"
            >
              <header className="flex items-start gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  loading="lazy"
                  className="h-11 w-11 shrink-0 rounded-full object-cover ring-1 ring-black/10"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-ink">{t.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{t.meta}</p>
                </div>
                <svg viewBox="0 0 48 48" className="h-5 w-5 shrink-0" aria-label="Google">
                  <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.5 30.2 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.8 6.1C12.3 13.5 17.7 9.5 24 9.5z"/>
                  <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.6-4.9 7.3l7.6 5.9c4.4-4.1 7.1-10.1 7.1-17.7z"/>
                  <path fill="#FBBC05" d="M10.4 28.7c-.5-1.4-.7-2.9-.7-4.7s.3-3.3.7-4.7l-7.8-6.1C.9 16.4 0 20.1 0 24s.9 7.6 2.6 10.8l7.8-6.1z"/>
                  <path fill="#34A853" d="M24 48c6.2 0 11.4-2 15.2-5.5l-7.6-5.9c-2.1 1.4-4.7 2.2-7.6 2.2-6.3 0-11.7-4-13.6-9.6l-7.8 6.1C6.5 42.6 14.6 48 24 48z"/>
                </svg>
              </header>

              <div className="mt-4 flex items-center gap-2">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">{t.when}</span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-ink/85">{t.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
