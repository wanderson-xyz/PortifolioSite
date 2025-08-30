import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setIsMenuOpen(false);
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
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "glass-effect" : "bg-transparent"
      }`}
      data-testid="navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button 
              onClick={() => handleLinkClick("#home")}
              className="text-xl font-bold gradient-text"
              data-testid="logo-link"
            >
              Wanderson Almeida
            </button>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button 
                onClick={() => handleLinkClick("#home")}
                className="text-foreground hover:text-primary transition-colors duration-300"
                data-testid="nav-home"
              >
                Início
              </button>
              <button 
                onClick={() => handleLinkClick("#about")}
                className="text-muted-foreground hover:text-primary transition-colors duration-300"
                data-testid="nav-about"
              >
                Sobre
              </button>
              <button 
                onClick={() => handleLinkClick("#skills")}
                className="text-muted-foreground hover:text-primary transition-colors duration-300"
                data-testid="nav-skills"
              >
                Skills
              </button>
              <button 
                onClick={() => handleLinkClick("#portfolio")}
                className="text-muted-foreground hover:text-primary transition-colors duration-300"
                data-testid="nav-portfolio"
              >
                Portfólio
              </button>
              <button 
                onClick={() => handleLinkClick("#testimonials")}
                className="text-muted-foreground hover:text-primary transition-colors duration-300"
                data-testid="nav-testimonials"
              >
                Depoimentos
              </button>
              <button 
                onClick={() => handleLinkClick("#contact")}
                className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors duration-300"
                data-testid="nav-contact"
              >
                Contato
              </button>
            </div>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-foreground hover:text-primary transition-colors duration-300"
              data-testid="mobile-menu-toggle"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden" data-testid="mobile-menu">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 glass-effect rounded-lg mt-2">
              <button 
                onClick={() => handleLinkClick("#home")}
                className="block text-foreground hover:text-primary px-3 py-2 transition-colors duration-300 w-full text-left"
                data-testid="mobile-nav-home"
              >
                Início
              </button>
              <button 
                onClick={() => handleLinkClick("#about")}
                className="block text-muted-foreground hover:text-primary px-3 py-2 transition-colors duration-300 w-full text-left"
                data-testid="mobile-nav-about"
              >
                Sobre
              </button>
              <button 
                onClick={() => handleLinkClick("#skills")}
                className="block text-muted-foreground hover:text-primary px-3 py-2 transition-colors duration-300 w-full text-left"
                data-testid="mobile-nav-skills"
              >
                Skills
              </button>
              <button 
                onClick={() => handleLinkClick("#portfolio")}
                className="block text-muted-foreground hover:text-primary px-3 py-2 transition-colors duration-300 w-full text-left"
                data-testid="mobile-nav-portfolio"
              >
                Portfólio
              </button>
              <button 
                onClick={() => handleLinkClick("#testimonials")}
                className="block text-muted-foreground hover:text-primary px-3 py-2 transition-colors duration-300 w-full text-left"
                data-testid="mobile-nav-testimonials"
              >
                Depoimentos
              </button>
              <button 
                onClick={() => handleLinkClick("#contact")}
                className="block bg-primary text-primary-foreground px-3 py-2 rounded-lg hover:bg-primary/90 transition-colors duration-300 w-full text-left"
                data-testid="mobile-nav-contact"
              >
                Contato
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
