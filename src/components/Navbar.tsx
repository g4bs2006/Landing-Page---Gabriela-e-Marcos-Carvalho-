import { useEffect, useState } from "react";
import logo from "@/assets/logo.jpeg";
import { Menu, X } from "lucide-react";
import { WHATSAPP_URL } from "./WhatsAppFloat";

const links = [
  { href: "#inicio", label: "Início" },
  { href: "#procedimentos", label: "Procedimentos" },
  { href: "#doutor", label: "Sobre o Doutor" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#contato", label: "Contato" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled ? "bg-ink/90 backdrop-blur-xl shadow-lg py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <a href="#inicio" className="flex items-center gap-3">
          <img src={logo} alt="Dr. Marcos Carvalho Odontologia" className="h-12 w-12 rounded-full object-cover ring-1 ring-gold/40" />
          <div className="hidden sm:block leading-tight">
            <p className="font-serif text-lg text-white">Dr. Marcos Carvalho</p>
            <p className="text-[10px] tracking-[0.3em] text-gold uppercase">Odontologia</p>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-white/80 hover:text-gold transition-colors">
              {l.label}
            </a>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-gold/60 bg-gold/10 px-5 py-2 text-sm text-gold hover:bg-gold hover:text-ink transition-all"
          >
            Agendar avaliação
          </a>
        </nav>

        <button onClick={() => setOpen(!open)} className="lg:hidden text-white" aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-ink/95 backdrop-blur-xl border-t border-white/10">
          <nav className="container mx-auto px-6 py-6 flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-white/80 hover:text-gold py-2 border-b border-white/5"
              >
                {l.label}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 rounded-full bg-gold px-5 py-3 text-center text-ink font-medium"
            >
              Agendar avaliação
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
