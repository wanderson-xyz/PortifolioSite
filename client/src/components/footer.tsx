import { Github, Linkedin, Mail, MessageSquare } from "lucide-react";

export default function Footer() {
  const handleLinkClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="bg-card border-t border-border py-12" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold gradient-text mb-4" data-testid="footer-brand">Wanderson Almeida</h3>
            <p className="text-muted-foreground mb-4 max-w-md" data-testid="footer-description">
              Desenvolvedor Full-Stack especializado em criar soluções digitais inovadoras que combinam design elegante com performance otimizada.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://github.com/wandersonalmeida"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors duration-300"
                data-testid="footer-github"
              >
                <Github className="w-5 h-5" />
              </a>
              <a 
                href="https://linkedin.com/in/wandersonalmeida"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors duration-300"
                data-testid="footer-linkedin"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="mailto:wandersonsa1110@gmail.com"
                className="text-muted-foreground hover:text-primary transition-colors duration-300"
                data-testid="footer-email"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a 
                href="https://wa.me/5585889069392"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors duration-300"
                data-testid="footer-whatsapp"
              >
                <MessageSquare className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4" data-testid="footer-links-title">Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => handleLinkClick("#home")}
                  className="text-muted-foreground hover:text-primary transition-colors duration-300"
                  data-testid="footer-link-home"
                >
                  Início
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick("#about")}
                  className="text-muted-foreground hover:text-primary transition-colors duration-300"
                  data-testid="footer-link-about"
                >
                  Sobre
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick("#skills")}
                  className="text-muted-foreground hover:text-primary transition-colors duration-300"
                  data-testid="footer-link-skills"
                >
                  Skills
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick("#portfolio")}
                  className="text-muted-foreground hover:text-primary transition-colors duration-300"
                  data-testid="footer-link-portfolio"
                >
                  Portfólio
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick("#contact")}
                  className="text-muted-foreground hover:text-primary transition-colors duration-300"
                  data-testid="footer-link-contact"
                >
                  Contato
                </button>
              </li>
            </ul>
          </div>
          
          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4" data-testid="footer-services-title">Serviços</h4>
            <ul className="space-y-2">
              <li><span className="text-muted-foreground">Desenvolvimento Web</span></li>
              <li><span className="text-muted-foreground">Aplicativos Mobile</span></li>
              <li><span className="text-muted-foreground">UI/UX Design</span></li>
              <li><span className="text-muted-foreground">Consultoria Técnica</span></li>
              <li><span className="text-muted-foreground">Arquitetura de Software</span></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground" data-testid="footer-copyright">
            © 2024 Wanderson Almeida. Todos os direitos reservados. | Desenvolvido com ❤️ em Fortaleza, CE
          </p>
        </div>
      </div>
    </footer>
  );
}
