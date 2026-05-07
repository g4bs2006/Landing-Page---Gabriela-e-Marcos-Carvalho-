import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Procedures } from "@/components/Procedures";
import { Gallery } from "@/components/Gallery";
import { Testimonials } from "@/components/Testimonials";
import { Doctor } from "@/components/Doctor";
import { Differentials } from "@/components/Differentials";
import { Urgency } from "@/components/Urgency";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dr. Marcos Carvalho — Odontologia Premium em Manaus" },
      {
        name: "description",
        content:
          "Implantes, protocolo fixo e lentes de contato em porcelana com tecnologia digital e atendimento premium em Manaus. Agende sua avaliação.",
      },
      { property: "og:title", content: "Dr. Marcos Carvalho — Odontologia Premium em Manaus" },
      {
        property: "og:description",
        content:
          "Transforme seu sorriso com tecnologia, estética e segurança. Implantes, protocolo e lentes em porcelana.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-background text-foreground">
      <Navbar />
      <Hero />
      <Procedures />
      <Gallery />
      <Doctor />
      <Testimonials />
      <Differentials />
      <Urgency />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
