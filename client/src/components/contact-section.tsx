import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Send } from "lucide-react";
import { MessageSquare, Github, Linkedin, Instagram, Twitter } from "lucide-react";

export default function ContactSection() {
  useScrollReveal();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const sendEmailMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      return await apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: "Mensagem enviada com sucesso!",
        description: "Entrarei em contato em breve.",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
    },
    onError: (error: any) => {
      toast({
        title: "Erro ao enviar mensagem",
        description: error.message || "Tente novamente mais tarde.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha todos os campos obrigatórios.",
        variant: "destructive",
      });
      return;
    }
    sendEmailMutation.mutate(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const whatsappUrl = "https://wa.me/5585889069392?text=Olá! Gostaria de discutir um projeto";

  return (
    <section id="contact" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="scroll-reveal text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="contact-title">
            Entre em <span className="gradient-text">Contato</span>
          </h2>
          <p className="text-secondary text-lg max-w-3xl mx-auto" data-testid="contact-description">
            Tem um projeto em mente? Vamos conversar sobre como posso ajudar a transformar sua ideia em realidade.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="scroll-reveal">
            <h3 className="text-2xl font-semibold mb-8" data-testid="contact-info-title">Vamos trabalhar juntos!</h3>
            <p className="text-muted-foreground mb-8 leading-relaxed" data-testid="contact-info-description">
              Estou sempre aberto a discutir novos projetos, oportunidades criativas ou parcerias. Se você tem uma ideia interessante, vamos conversar!
            </p>
            
            {/* Contact Methods */}
            <div className="space-y-6">
              {/* Email */}
              <div className="flex items-center space-x-4" data-testid="contact-email">
                <div className="bg-primary/10 text-primary rounded-lg p-3">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold">Email</h4>
                  <a 
                    href="mailto:wandersonsa1110@gmail.com"
                    className="text-secondary hover:text-primary transition-colors duration-300"
                  >
                    wandersonsa1110@gmail.com
                  </a>
                </div>
              </div>
              
              {/* WhatsApp */}
              <div className="flex items-center space-x-4" data-testid="contact-whatsapp">
                <div className="bg-green-500/10 text-green-500 rounded-lg p-3">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold">WhatsApp</h4>
                  <a 
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-secondary hover:text-green-500 transition-colors duration-300"
                  >
                    +55 85 8906-9392
                  </a>
                </div>
              </div>
              
              {/* Location */}
              <div className="flex items-center space-x-4" data-testid="contact-location">
                <div className="bg-blue-500/10 text-blue-500 rounded-lg p-3">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold">Localização</h4>
                  <p className="text-secondary">Fortaleza, CE - Brasil</p>
                </div>
              </div>
            </div>
            
            {/* Social Links */}
            <div className="mt-8">
              <h4 className="font-semibold mb-4">Me siga nas redes sociais</h4>
              <div className="flex space-x-4">
                <a 
                  href="https://github.com/wandersonalmeida"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-muted/50 hover:bg-primary text-muted-foreground hover:text-primary-foreground w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300 transform hover:scale-110"
                  data-testid="social-github"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a 
                  href="https://linkedin.com/in/wandersonalmeida"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-muted/50 hover:bg-blue-600 text-muted-foreground hover:text-white w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300 transform hover:scale-110"
                  data-testid="social-linkedin"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a 
                  href="https://instagram.com/wandersonalmeida"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-muted/50 hover:bg-pink-600 text-muted-foreground hover:text-white w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300 transform hover:scale-110"
                  data-testid="social-instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a 
                  href="https://twitter.com/wandersonalmeida"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-muted/50 hover:bg-blue-400 text-muted-foreground hover:text-white w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300 transform hover:scale-110"
                  data-testid="social-twitter"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="scroll-reveal">
            <form onSubmit={handleSubmit} className="bg-card rounded-xl p-8 border border-border space-y-6" data-testid="contact-form">
              <h3 className="text-xl font-semibold mb-6">Envie uma mensagem</h3>
              
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">Nome *</label>
                <Input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Seu nome completo"
                  required
                  data-testid="input-name"
                />
              </div>
              
              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">Email *</label>
                <Input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="seu@email.com"
                  required
                  data-testid="input-email"
                />
              </div>
              
              {/* Subject Field */}
              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-2">Assunto</label>
                <Input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Assunto da mensagem"
                  data-testid="input-subject"
                />
              </div>
              
              {/* Message Field */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">Mensagem *</label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  placeholder="Conte-me sobre seu projeto..."
                  required
                  data-testid="input-message"
                />
              </div>
              
              {/* Submit Button */}
              <Button 
                type="submit" 
                disabled={sendEmailMutation.isPending}
                className="w-full bg-primary text-primary-foreground py-3 px-6 rounded-lg font-semibold hover:bg-primary/90 transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center space-x-2"
                data-testid="button-submit"
              >
                <span>{sendEmailMutation.isPending ? "Enviando..." : "Enviar Mensagem"}</span>
                <Send className="w-4 h-4" />
              </Button>
              
              {/* WhatsApp Alternative */}
              <div className="text-center">
                <p className="text-muted-foreground text-sm mb-3">Ou fale comigo diretamente via</p>
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 bg-green-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-green-700 transition-all duration-300 transform hover:scale-[1.02]"
                  data-testid="whatsapp-link"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
