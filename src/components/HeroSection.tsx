import image_d73d2a3ac76b6941adeaac04d17be7f15a47383f from 'figma:asset/d73d2a3ac76b6941adeaac04d17be7f15a47383f.png';
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useEffect, useState } from "react";
import { useLanguage } from "../App";
import { AnimatedSection } from "./AnimatedSection";

export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0);
  const { isPortuguese } = useLanguage();

  const texts = {
    pt: {
      title: "Matheus Marcondes",
      description: "Crio produtos digitais inovadores que resolvem problemas reais e geram impacto significativo. Foco em unir design e tecnologia para dar vida a ideias transformadoras.",
      button: "Ver projetos",
      tags: ["Product Design", "Design visual", "Impacto social", "Empreendedorismo"]
    },
    en: {
      title: "Matheus Marcondes", 
      description: "I create innovative digital products that solve real problems and generate significant impact. I focus on uniting design and technology to bring transformative ideas to life.",
      button: "View projects",
      tags: ["Product Design", "Visual Design", "Social Impact", "Entrepreneurship"]
    }
  };

  const t = isPortuguese ? texts.pt : texts.en;

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="h-screen relative flex items-center justify-center px-6 pt-20 pb-0 overflow-hidden">
      {/* Background com gradiente e efeito parallax */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900/20 to-purple-900/30"
        style={{
          transform: `translateY(${scrollY * 0.5}px)`,
        }}
      />
      <div 
        className="absolute inset-0"
        style={{
          transform: `translateY(${scrollY * 0.3}px)`,
          background: `linear-gradient(45deg, 
            rgba(17, 24, 39, 0.9), 
            rgba(30, 58, 138, 0.3), 
            rgba(88, 28, 135, 0.3), 
            rgba(17, 24, 39, 0.5))`,
          backgroundSize: '400% 400%',
          animation: 'gradientFlow 8s ease-in-out infinite'
        }}
      />
      
      {/* Elementos decorativos com parallax */}
      <div 
        className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"
        style={{
          transform: `translate(${scrollY * 0.2}px, ${scrollY * 0.1}px)`,
        }}
      />
      <div 
        className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
        style={{
          transform: `translate(${scrollY * -0.3}px, ${scrollY * 0.2}px)`,
        }}
      />
      
      {/* Conteúdo principal */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <AnimatedSection animation="fade-in" className="mb-8">
          <div className="relative w-36 h-36 mx-auto mb-6">
            {/* Borda gradiente animada */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-400 via-purple-500 via-blue-600 to-purple-400 animate-spin" style={{ animationDuration: '4s' }}></div>
            {/* Container da imagem fixo */}
            <div className="relative m-1 w-[calc(100%-8px)] h-[calc(100%-8px)] rounded-full overflow-hidden bg-gray-900">
              <ImageWithFallback
                src={image_d73d2a3ac76b6941adeaac04d17be7f15a47383f}
                alt="Matheus Marcondes"
                className="w-full h-full object-cover transition-all duration-500 hover:scale-110 hover:rotate-2 cursor-pointer shadow-2xl shadow-blue-500/30 hover:shadow-blue-400/50 hover:shadow-2xl drop-shadow-xl"
              />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            {t.title}
          </h1>
          
          <p className="text-gray-300 mb-6 max-w-3xl mx-auto leading-relaxed text-xl">
            {t.description}
          </p>
          
          {/* Tags */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {t.tags.map((tag, index) => (
              <div 
                key={index}
                className="relative px-4 py-2 rounded-full"
              >
                {/* Borda gradiente */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 p-[1px]">
                  <div className="w-full h-full rounded-full bg-gray-900"></div>
                </div>
                {/* Conteúdo da tag */}
                <span className="relative text-sm text-gray-300 font-medium">
                  {tag}
                </span>
              </div>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection animation="fade-in-up" delay="delay-200">
          <Button 
            onClick={() => {
              const projectsSection = document.getElementById('projects-section');
              if (projectsSection) {
                projectsSection.scrollIntoView({ 
                  behavior: 'smooth',
                  block: 'start'
                });
              }
            }}
            className="bg-blue-500/20 backdrop-blur-md border border-blue-400/30 hover:bg-blue-500/30 hover:border-blue-300/50 text-white px-8 py-3 text-lg rounded-xl transition-all duration-300 shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 hover:shadow-xl"
          >
            {t.button}
          </Button>
        </AnimatedSection>
      </div>
    </section>
  );
}