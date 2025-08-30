import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { Quote, Star } from "lucide-react";

export default function TestimonialsSection() {
  useScrollReveal();

  const testimonials = [
    {
      name: "Carlos Mendes",
      role: "Empresário",
      company: "EuroGart Solutions",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
      testimonial: "O site elevou nossa presença online e trouxe mais contatos qualificados. O trabalho do Wanderson superou todas as expectativas.",
      rating: 5
    },
    {
      name: "Juliana Rocha",
      role: "Consultora de Marketing",
      company: "Digital Growth",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b812?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
      testimonial: "A landing page dobrou nossos leads nas primeiras semanas. Design impecável e funcionalidade perfeita.",
      rating: 5
    },
    {
      name: "Marcos Silva",
      role: "Diretor de Startup",
      company: "InnovateTech",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
      testimonial: "Execução ágil, design impecável e foco em conversão. Wanderson entendeu perfeitamente nossa visão.",
      rating: 5
    },
    {
      name: "Ana Paula Costa",
      role: "CTO",
      company: "TechVision Solutions",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
      testimonial: "Profissional excepcional! Transformou nossa ideia em uma aplicação robusta e escalável.",
      rating: 5
    },
    {
      name: "Roberto Santos",
      role: "CEO",
      company: "MegaStore Digital",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
      testimonial: "Comunicação clara, entrega no prazo e qualidade superior. Recomendo sem hesitação.",
      rating: 5
    },
    {
      name: "Fernanda Lima",
      role: "Product Manager",
      company: "AppFlow",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
      testimonial: "O aplicativo mobile que desenvolveu revolucionou nosso negócio. Interface intuitiva e performance excelente.",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="scroll-reveal text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="testimonials-title">
            <span className="gradient-text">Depoimentos</span>
          </h2>
          <p className="text-secondary text-lg max-w-3xl mx-auto" data-testid="testimonials-description">
            O que meus clientes dizem sobre os projetos que desenvolvemos juntos.
          </p>
        </div>
        
        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="scroll-reveal testimonial-card bg-card rounded-xl p-8 border border-border"
              data-testid={`testimonial-${index}`}
            >
              <div className="flex mb-4">
                <Quote className="text-primary text-2xl" />
              </div>
              <p className="text-muted-foreground mb-6 leading-relaxed" data-testid={`testimonial-text-${index}`}>
                "{testimonial.testimonial}"
              </p>
              <div className="flex items-center space-x-3 mb-4">
                <img 
                  src={testimonial.image}
                  alt={`${testimonial.name} profile`}
                  className="w-12 h-12 rounded-full object-cover"
                  data-testid={`testimonial-image-${index}`}
                />
                <div>
                  <h4 className="font-semibold" data-testid={`testimonial-name-${index}`}>{testimonial.name}</h4>
                  <p className="text-sm text-secondary" data-testid={`testimonial-role-${index}`}>
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
              <div className="flex" data-testid={`testimonial-rating-${index}`}>
                {[...Array(testimonial.rating)].map((_, starIndex) => (
                  <Star key={starIndex} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
