import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { GraduationCap } from "lucide-react";

export default function AboutSection() {
  useScrollReveal();

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="scroll-reveal text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="about-title">
            Sobre <span className="gradient-text">Mim</span>
          </h2>
          <p className="text-secondary text-lg max-w-3xl mx-auto" data-testid="about-intro">
            Com mais de 5 anos de experiência em desenvolvimento, especializo-me em criar soluções digitais que fazem a diferença.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Bio Content */}
          <div className="scroll-reveal">
            <div className="space-y-8">
              <div className="prose prose-lg max-w-none">
                <p className="text-foreground leading-relaxed text-lg mb-6">
                  Sou um engenheiro de software apaixonado por criar experiências digitais que fazem a diferença. Com mais de 5 anos de experiência, especializo-me em desenvolvimento front-end e mobile, sempre buscando a excelência técnica e o impacto nos negócios.
                </p>
                <p className="text-muted-foreground leading-relaxed text-lg mb-6">
                  Minha jornada começou na universidade, onde desenvolvi uma base sólida em programação e arquitetura de software. Desde então, trabalhei em diversos projetos, desde startups até grandes corporações, sempre focado em entregar soluções escaláveis e eficientes.
                </p>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Acredito que a tecnologia deve ser uma ferramenta para resolver problemas reais e melhorar a vida das pessoas. Por isso, dedico-me a entender profundamente as necessidades dos usuários e traduzir isso em código limpo e interfaces intuitivas.
                </p>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-12">
                <div className="text-center" data-testid="stat-projects">
                  <div className="bg-primary/10 text-primary rounded-lg p-4 mb-3 mx-auto w-16 h-16 flex items-center justify-center">
                    <span className="text-2xl font-bold">50+</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Projetos<br/>Entregues com sucesso</p>
                </div>
                <div className="text-center" data-testid="stat-experience">
                  <div className="bg-accent/10 text-accent rounded-lg p-4 mb-3 mx-auto w-16 h-16 flex items-center justify-center">
                    <span className="text-2xl font-bold">5+</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Anos<br/>De experiência</p>
                </div>
                <div className="text-center" data-testid="stat-location">
                  <div className="bg-orange-500/10 text-orange-500 rounded-lg p-4 mb-3 mx-auto w-16 h-16 flex items-center justify-center">
                    <span className="text-xl font-bold">🇧🇷</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Brasil<br/>Trabalho remoto</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Timeline */}
          <div className="scroll-reveal">
            <h3 className="text-2xl font-semibold mb-8" data-testid="experience-title">Trajetória Profissional</h3>
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-orange-500"></div>
              
              <div className="space-y-8">
                {/* Timeline Item 1 - Current */}
                <div className="flex items-start space-x-6" data-testid="timeline-senior">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary rounded-full flex items-center justify-center ring-4 ring-primary/20 relative z-10">
                    <span className="text-sm font-bold">2024</span>
                  </div>
                  <div className="flex-1 min-h-[120px]">
                    <div className="bg-card rounded-xl p-6 border border-border hover:border-primary/30 transition-all duration-300 transform hover:-translate-y-1">
                      <h4 className="text-xl font-semibold mb-2 text-primary">Engenheiro de Software Sênior</h4>
                      <p className="text-secondary mb-3 font-medium">Tech Company</p>
                      <p className="text-muted-foreground">
                        Liderança técnica em projetos de grande escala, arquitetura de sistemas e mentoria de desenvolvedores.
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Timeline Item 2 */}
                <div className="flex items-start space-x-6" data-testid="timeline-fullstack">
                  <div className="flex-shrink-0 w-12 h-12 bg-accent rounded-full flex items-center justify-center ring-4 ring-accent/20 relative z-10">
                    <span className="text-sm font-bold">2021</span>
                  </div>
                  <div className="flex-1 min-h-[120px]">
                    <div className="bg-card rounded-xl p-6 border border-border hover:border-accent/30 transition-all duration-300 transform hover:-translate-y-1">
                      <h4 className="text-xl font-semibold mb-2 text-accent">Desenvolvedor Full Stack</h4>
                      <p className="text-secondary mb-3 font-medium">StartupXYZ</p>
                      <p className="text-muted-foreground">
                        Desenvolvimento de aplicações web e mobile usando React, Node.js e React Native.
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Timeline Item 3 */}
                <div className="flex items-start space-x-6" data-testid="timeline-frontend">
                  <div className="flex-shrink-0 w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center ring-4 ring-orange-500/20 relative z-10">
                    <span className="text-sm font-bold">2020</span>
                  </div>
                  <div className="flex-1 min-h-[120px]">
                    <div className="bg-card rounded-xl p-6 border border-border hover:border-orange-500/30 transition-all duration-300 transform hover:-translate-y-1">
                      <h4 className="text-xl font-semibold mb-2 text-orange-500">Desenvolvedor Front-end</h4>
                      <p className="text-secondary mb-3 font-medium">Digital Agency</p>
                      <p className="text-muted-foreground">
                        Criação de interfaces modernas e responsivas para diversos clientes.
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Education Item */}
                <div className="flex items-start space-x-6" data-testid="timeline-education">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center ring-4 ring-primary/20 relative z-10">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-h-[120px]">
                    <div className="bg-card rounded-xl p-6 border border-border hover:border-primary/30 transition-all duration-300 transform hover:-translate-y-1">
                      <h4 className="text-xl font-semibold mb-2 gradient-text">Graduação em Engenharia de Software</h4>
                      <p className="text-secondary mb-3 font-medium">Universidade Federal</p>
                      <p className="text-muted-foreground">
                        Formação sólida em fundamentos de programação, algoritmos e arquitetura de software.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
