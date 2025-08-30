import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import SkillsSection from "@/components/skills-section";
import PortfolioSection from "@/components/portfolio-section";
import TestimonialsSection from "@/components/testimonials-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import ThreeBackground from "@/components/three-background";
import { MessageSquare } from "lucide-react";

export default function Home() {
  return (
    <>
      <ThreeBackground />
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <PortfolioSection />
        <TestimonialsSection />
        <div className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="scroll-reveal text-center">
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">50+</div>
                <p className="text-secondary">Projetos Entregues</p>
              </div>
              <div className="scroll-reveal text-center">
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">100%</div>
                <p className="text-secondary">Clientes Satisfeitos</p>
              </div>
              <div className="scroll-reveal text-center">
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">5⭐</div>
                <p className="text-secondary">Avaliação Média</p>
              </div>
              <div className="scroll-reveal text-center">
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">24h</div>
                <p className="text-secondary">Tempo de Resposta</p>
              </div>
            </div>
          </div>
        </div>
        <ContactSection />
      </main>
      <Footer />
      
      {/* Fixed WhatsApp Button */}
      <a
        href="https://wa.me/5585889069392?text=Olá%20Wanderson!%20Gostaria%20de%20discutir%20um%20projeto%20de%20desenvolvimento.%20Podemos%20conversar?"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-2xl transform hover:scale-110 transition-all duration-300 animate-pulse hover:animate-none"
        data-testid="whatsapp-fixed-button"
      >
        <MessageSquare className="w-6 h-6" />
      </a>
    </>
  );
}
