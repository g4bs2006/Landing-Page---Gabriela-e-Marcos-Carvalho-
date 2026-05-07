import logo from "@/assets/logo.jpeg";
import { MapPin, Phone, Instagram } from "lucide-react";
import { WHATSAPP_URL } from "./WhatsAppFloat";

export function Footer() {
  return (
    <footer id="contato" className="bg-ink text-white">
      <div className="container mx-auto grid gap-12 px-6 py-20 md:grid-cols-2 lg:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <img src={logo} alt="Logo" className="h-14 w-14 rounded-full object-cover ring-1 ring-gold/40" />
            <div>
              <p className="font-serif text-xl">Dr. Marcos Carvalho</p>
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold">Odontologia</p>
            </div>
          </div>
          <p className="mt-6 max-w-sm text-sm text-white/60 leading-relaxed">
            Odontologia premium em Manaus — implantes, protocolo e lentes em porcelana com
            tecnologia digital e atendimento humanizado.
          </p>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.3em] text-gold">Contato</h4>
          <ul className="mt-5 space-y-4 text-sm text-white/80">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 flex-none text-gold" />
              Atlantic Tower – Torre Medical, 4º andar, sala 410 – Manaus/AM
            </li>
            <li>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-gold">
                <Phone className="h-4 w-4 text-gold" /> (92) 98588-9012
              </a>
            </li>
            <li>
              <a href="https://wa.me/5592981506515" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-gold">
                <Phone className="h-4 w-4 text-gold" /> (92) 98150-6515
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-gold" /> (92) 4101-8666
            </li>
            <li className="flex items-center gap-3">
              <a href="https://instagram.com/dr.marcosalcarvalho" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-gold">
                <Instagram className="h-4 w-4 text-gold" /> @dr.marcosalcarvalho
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.3em] text-gold">Localização</h4>
          <div className="mt-5 overflow-hidden rounded-2xl ring-1 ring-white/10">
            <iframe
              title="Mapa Clínica Dr. Marcos Carvalho"
              src="https://www.google.com/maps?q=Atlantic+Tower+Torre+Medical+Manaus&output=embed"
              className="h-56 w-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-white/40">
        © {new Date().getFullYear()} Clínica Odontológica Dr. Marcos Carvalho. Todos os direitos reservados.
      </div>
    </footer>
  );
}
