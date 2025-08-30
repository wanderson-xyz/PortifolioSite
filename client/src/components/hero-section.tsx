import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { Github, Linkedin, Mail, ChevronDown } from "lucide-react";

export default function HeroSection() {
  useScrollReveal();

  const handleScrollToNext = () => {
    const aboutSection = document.querySelector("#about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        <div className="scroll-reveal">
          <p className="text-secondary text-lg mb-4 animate-fade-in" data-testid="hero-greeting">
            Olá, eu sou
          </p>
          <h1 className="hero-title font-extrabold mb-6 animate-slide-up" data-testid="hero-title">
            Wanderson <span className="gradient-text">Almeida</span>
          </h1>
          <p className="hero-subtitle text-muted-foreground mb-8 max-w-3xl mx-auto animate-slide-up" data-testid="hero-subtitle">
            Engenheiro de Software, Desenvolvedor de Front-end e Aplicativos
          </p>
          <p className="text-muted-foreground text-lg mb-12 max-w-2xl mx-auto animate-slide-up leading-relaxed" data-testid="hero-description">
            Transformo ideias em experiências digitais excepcionais. Especializado em criar 
            soluções inovadoras que combinam design elegante com código limpo e 
            performance otimizada.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-slide-up">
            <button 
              onClick={() => document.querySelector("#portfolio")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 glow-effect"
              data-testid="button-view-projects"
            >
              Ver Projetos
            </button>
            <button 
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="border border-border text-foreground px-8 py-4 rounded-lg font-semibold hover:bg-muted transition-all duration-300 transform hover:scale-105"
              data-testid="button-contact"
            >
              Entre em Contato
            </button>
          </div>
          
          {/* Social Links */}
          <div className="flex justify-center space-x-8 animate-slide-up">
            <a 
              href="https://github.com/wanderson-xyz" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-all duration-300 transform hover:scale-110 hover:glow-effect"
              data-testid="link-github"
            >
              <Github className="w-6 h-6" />
            </a>
            <a 
              href="https://www.linkedin.com/in/wandersonalmeidadev/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-all duration-300 transform hover:scale-110 hover:glow-effect"
              data-testid="link-linkedin"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a 
              href="mailto:wandersonsa1110@gmail.com"
              className="text-muted-foreground hover:text-primary transition-all duration-300 transform hover:scale-110 hover:glow-effect"
              data-testid="link-email"
            >
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <button 
        onClick={handleScrollToNext}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
        data-testid="scroll-indicator"
      >
        <ChevronDown className="text-muted-foreground text-xl" />
      </button>
    </section>
  );
}
