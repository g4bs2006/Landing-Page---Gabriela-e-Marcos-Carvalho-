import { Cpu, HeartHandshake, ClipboardList, Gem, Users } from "lucide-react";

const items = [
  { icon: Cpu, title: "Tecnologia digital avançada", desc: "Equipamentos CEREC e fluxo digital completo." },
  { icon: HeartHandshake, title: "Atendimento humanizado", desc: "Cada paciente é único — o cuidado também." },
  { icon: ClipboardList, title: "Planejamento personalizado", desc: "Plano de tratamento sob medida para você." },
  { icon: Gem, title: "Materiais premium", desc: "Porcelanas, implantes e insumos de alta gama." },
  { icon: Users, title: "Equipe especializada", desc: "Profissionais experientes e atualizados." },
];

export function Differentials() {
  return (
    <section className="bg-secondary py-24 md:py-28">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-gold-deep">Diferenciais</p>
          <h2 className="mt-4 font-serif text-4xl text-ink md:text-5xl">
            Por que escolher a nossa <em className="text-gradient-gold not-italic">clínica</em>
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {items.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl bg-white p-6 text-center shadow-soft ring-1 ring-black/5 transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 text-gold-deep">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-serif text-lg text-ink">{title}</h3>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
