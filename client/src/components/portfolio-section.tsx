import { useState } from "react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { Github, ExternalLink, ArrowRight } from "lucide-react";

export default function PortfolioSection() {
  useScrollReveal();
  const [activeFilter, setActiveFilter] = useState("all");

  const projects = [
    {
      title: "E-commerce Platform",
      description: "Plataforma completa de e-commerce com dashboard administrativo, sistema de pagamento e gestão de estoque.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      categories: ["web", "fullstack"],
      technologies: ["React", "Node.js", "TypeScript", "Stripe", "MongoDB"],
      github: "#",
      demo: "#"
    },
    {
      title: "TaskFlow Mobile App",
      description: "Aplicativo mobile para gestão de tarefas e produtividade com sincronização em tempo real.",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      categories: ["mobile"],
      technologies: ["React Native", "Firebase", "Redux", "Expo"],
      github: "#",
      demo: "#"
    },
    {
      title: "Portfolio Website",
      description: "Site portfólio responsivo com animações 3D e design moderno para um designer gráfico.",
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      categories: ["web"],
      technologies: ["React", "Three.js", "GSAP", "Tailwind"],
      github: "#",
      demo: "#"
    },
    {
      title: "FinanceApp Dashboard",
      description: "Dashboard financeiro interativo e relatórios em tempo real.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      categories: ["web", "fullstack"],
      technologies: ["Vue.js", "D3.js", "Node.js", "PostgreSQL"],
      github: "#",
      demo: "#"
    },
    {
      title: "Social Media App",
      description: "Aplicativo de rede social com chat em tempo real e compartilhamento de mídias.",
      image: "https://images.unsplash.com/photo-1611262588024-d12430b98920?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      categories: ["mobile", "fullstack"],
      technologies: ["Flutter", "Firebase", "WebRTC", "CloudFlare"],
      github: "#",
      demo: "#"
    },
    {
      title: "AI Content Generator",
      description: "Ferramenta web para geração de conteúdo usando inteligência artificial.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      categories: ["web", "fullstack"],
      technologies: ["Next.js", "OpenAI API", "Prisma", "Supabase"],
      github: "#",
      demo: "#"
    }
  ];

  const filters = [
    { id: "all", label: "Todos" },
    { id: "web", label: "Web" },
    { id: "mobile", label: "Mobile" },
    { id: "fullstack", label: "Full-Stack" }
  ];

  const filteredProjects = activeFilter === "all" 
    ? projects 
    : projects.filter(project => project.categories.includes(activeFilter));

  const getTechColor = (tech: string) => {
    const colors: { [key: string]: string } = {
      "React": "primary",
      "Node.js": "blue-400",
      "TypeScript": "green-400",
      "Stripe": "orange-400",
      "MongoDB": "purple-400",
      "React Native": "accent",
      "Firebase": "blue-400",
      "Redux": "green-400",
      "Expo": "orange-400",
      "Three.js": "green-400",
      "GSAP": "blue-400",
      "Tailwind": "purple-400",
      "Vue.js": "primary",
      "D3.js": "green-400",
      "PostgreSQL": "purple-400",
      "Flutter": "accent",
      "WebRTC": "green-400",
      "CloudFlare": "orange-400",
      "Next.js": "primary",
      "OpenAI API": "green-400",
      "Prisma": "blue-400",
      "Supabase": "purple-400"
    };
    return colors[tech] || "primary";
  };

  return (
    <section id="portfolio" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="scroll-reveal text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="portfolio-title">
            Meu <span className="gradient-text">Portfólio</span>
          </h2>
          <p className="text-secondary text-lg max-w-3xl mx-auto" data-testid="portfolio-description">
            Alguns dos projetos que desenvolvi, demonstrando diferentes tecnologias e abordagens.
          </p>
        </div>
        
        {/* Filter Buttons */}
        <div className="scroll-reveal flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`filter-btn px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeFilter === filter.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground"
              }`}
              data-testid={`filter-${filter.id}`}
            >
              {filter.label}
            </button>
          ))}
        </div>
        
        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div 
              key={index}
              className="scroll-reveal project-card bg-card rounded-xl overflow-hidden border border-border group"
              data-testid={`project-${index}`}
            >
              <img 
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                data-testid={`project-image-${index}`}
              />
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors duration-300" data-testid={`project-title-${index}`}>
                    {project.title}
                  </h3>
                  <div className="flex space-x-2">
                    <a 
                      href={project.github}
                      className="text-muted-foreground hover:text-primary transition-colors duration-300"
                      data-testid={`project-github-${index}`}
                    >
                      <Github className="w-5 h-5" />
                    </a>
                    <a 
                      href={project.demo}
                      className="text-muted-foreground hover:text-primary transition-colors duration-300"
                      data-testid={`project-demo-${index}`}
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm mb-4" data-testid={`project-description-${index}`}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <span 
                      key={techIndex}
                      className={`bg-${getTechColor(tech)}/10 text-${getTechColor(tech)} px-2 py-1 rounded text-xs font-medium`}
                      data-testid={`project-tech-${tech.toLowerCase().replace(/[^a-z0-9]/g, '-')}-${index}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* View All Projects Button */}
        <div className="scroll-reveal text-center mt-12">
          <button className="bg-border text-foreground px-8 py-3 rounded-lg font-semibold hover:bg-muted transition-all duration-300 inline-flex items-center space-x-2" data-testid="view-all-projects">
            <span>Ver Todos os Projetos</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
