import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { Code, Smartphone, Server, Cloud, Palette, Wrench } from "lucide-react";

export default function SkillsSection() {
  useScrollReveal();

  const skillCategories = [
    {
      icon: Code,
      title: "Frontend Development",
      color: "primary",
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js", "Angular"]
    },
    {
      icon: Smartphone,
      title: "Mobile Development", 
      color: "accent",
      skills: ["React Native", "Flutter", "Expo", "iOS", "Android", "PWA"]
    },
    {
      icon: Server,
      title: "Backend & Database",
      color: "blue-400",
      skills: ["Node.js", "Python", "PostgreSQL", "MongoDB", "Redis", "GraphQL"]
    },
    {
      icon: Cloud,
      title: "Cloud & DevOps",
      color: "orange-400", 
      skills: ["AWS", "Vercel", "Docker", "CI/CD", "Kubernetes", "Nginx"]
    },
    {
      icon: Palette,
      title: "Design & UX",
      color: "pink-400",
      skills: ["Figma", "Adobe XD", "Photoshop", "UI/UX Design", "Prototyping", "Wireframing"]
    },
    {
      icon: Wrench,
      title: "Tools & Workflow",
      color: "green-400",
      skills: ["Git", "GitHub", "VS Code", "Slack", "Jira", "Notion"]
    }
  ];

  const expertiseLevels = [
    { name: "Frontend Development", level: 95, color: "primary" },
    { name: "Mobile Development", level: 90, color: "accent" },
    { name: "UI/UX Design", level: 85, color: "pink-400" },
    { name: "Backend Development", level: 88, color: "blue-400" },
    { name: "DevOps & Cloud", level: 80, color: "orange-400" },
    { name: "Project Management", level: 92, color: "green-400" }
  ];

  const getIconBgColor = (color: string) => {
    const colorMap: { [key: string]: string } = {
      "primary": "bg-primary/15 text-primary",
      "accent": "bg-accent/15 text-accent", 
      "blue-400": "bg-blue-400/15 text-blue-400",
      "orange-400": "bg-orange-500/15 text-orange-500",
      "pink-400": "bg-pink-400/15 text-pink-400",
      "green-400": "bg-green-400/15 text-green-400"
    };
    return colorMap[color] || "bg-primary/15 text-primary";
  };

  const getSkillTagColor = (color: string) => {
    const colorMap: { [key: string]: string } = {
      "primary": "bg-primary/10 text-primary border border-primary/20",
      "accent": "bg-accent/10 text-accent border border-accent/20", 
      "blue-400": "bg-blue-400/10 text-blue-400 border border-blue-400/20",
      "orange-400": "bg-orange-500/10 text-orange-500 border border-orange-500/20",
      "pink-400": "bg-pink-400/10 text-pink-400 border border-pink-400/20",
      "green-400": "bg-green-400/10 text-green-400 border border-green-400/20"
    };
    return colorMap[color] || "bg-primary/10 text-primary border border-primary/20";
  };

  return (
    <section id="skills" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="scroll-reveal text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="skills-title">
            Skills & <span className="gradient-text">Ferramentas</span>
          </h2>
          <p className="text-secondary text-lg max-w-3xl mx-auto" data-testid="skills-description">
            Tecnologias e ferramentas que utilizo para criar soluções digitais inovadoras e eficientes.
          </p>
        </div>
        
        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <div 
                key={index}
                className="scroll-reveal bg-card rounded-xl p-8 border border-border hover:border-primary/30 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10 group"
                data-testid={`skill-category-${index}`}
              >
                <div className="flex items-center mb-6">
                  <div className={`${getIconBgColor(category.color)} rounded-xl p-4 mr-4 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors duration-300">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <span 
                      key={skillIndex}
                      className={`skill-tag ${getSkillTagColor(category.color)} px-4 py-2 rounded-lg text-sm font-medium transform hover:scale-105 cursor-default`}
                      data-testid={`skill-${skill.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Expertise Levels */}
        <div className="scroll-reveal">
          <h3 className="text-2xl font-semibold mb-8 text-center" data-testid="expertise-title">Níveis de Expertise</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-6">
              {expertiseLevels.slice(0, 3).map((expertise, index) => (
                <div key={index} data-testid={`expertise-${expertise.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">{expertise.name}</span>
                    <span className="text-sm text-secondary">{expertise.level}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className={`progress-bar bg-${expertise.color} h-2 rounded-full`}
                      style={{ width: `${expertise.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            
            {/* Right Column */}
            <div className="space-y-6">
              {expertiseLevels.slice(3).map((expertise, index) => (
                <div key={index + 3} data-testid={`expertise-${expertise.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">{expertise.name}</span>
                    <span className="text-sm text-secondary">{expertise.level}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className={`progress-bar bg-${expertise.color} h-2 rounded-full`}
                      style={{ width: `${expertise.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
