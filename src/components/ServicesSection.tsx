import { ImageWithFallback } from "./figma/ImageWithFallback";
import portfolioImage from "figma:asset/e2042169c226792a9740094b521d8c2816c7c62e.png";
import { useLanguage } from "../App";
import { AnimatedSection } from "./AnimatedSection";

export default function ServicesSection() {
  const { isPortuguese } = useLanguage();

  const texts = {
    pt: {
      title: "Minhas Especialidades",
      subtitle: "Transformo ideias em soluções digitais",
      services: [
        {
          title: "Landing pages e UI",
          description: "Desenho landing pages e interfaces de usuário intuitivas que convertem usuários em clientes."
        },
        {
          title: "UX Research e prototipação", 
          description: "Transformo pesquisas de usuários em protótipos acionáveis ​​que validam conceitos e orientam o desenvolvimento."
        },
        {
          title: "Discovery de produto orientado a dados",
          description: "Utilizo dados e insights do usuário para orientar a estratégia do produto, garantindo que criemos os recursos certos para impulsionar o sucesso."
        },
        {
          title: "Artes gráficas, animações e branding",
          description: "Exerço minha criatividade com lápis e papel e um pouco computação gráfica."
        }
      ]
    },
    en: {
      title: "My Specialties",
      subtitle: "Transforming ideas into digital solutions",
      services: [
        {
          title: "Landing pages and UI",
          description: "I design landing pages and intuitive user interfaces that convert users into customers."
        },
        {
          title: "UX Research and prototyping", 
          description: "I transform user research into actionable prototypes that validate concepts and guide development."
        },
        {
          title: "Data-driven product discovery",
          description: "I use data and user insights to guide product strategy, ensuring we create the right features to drive success."
        },
        {
          title: "Graphic arts, animations and branding",
          description: "I exercise my creativity with pencil and paper and some computer graphics."
        }
      ]
    }
  };

  const t = isPortuguese ? texts.pt : texts.en;

  return (
    <section id="servicos" className="py-20 bg-gray-900 px-6">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection animation="fade-in-up" className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl text-white mb-4">
            {t.title}
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-[20px]">
            {t.subtitle}
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection animation="slide-in-left" className="space-y-8">
            {t.services.map((service, index) => {
              const icons = [
                { icon: "Layout", color: "bg-purple-100 text-purple-600", glow: "shadow-lg shadow-purple-500/30" },
                { icon: "Search", color: "bg-green-100 text-green-600", glow: "shadow-lg shadow-green-500/30" },
                { icon: "TrendingUp", color: "bg-orange-100 text-orange-600", glow: "shadow-lg shadow-orange-500/30" },
                { icon: "Layers", color: "bg-blue-100 text-blue-600", glow: "shadow-lg shadow-blue-500/30" }
              ];
              
              const IconComponent = icons[index];
              
              return (
                <AnimatedSection 
                  key={index} 
                  animation="fade-in-up" 
                  delay={`delay-${(index + 1) * 100}` as any}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0">
                    <div className={`w-12 h-12 ${IconComponent.color} ${IconComponent.glow} rounded-full flex items-center justify-center hover:animate-bounce transition-all duration-300 hover:shadow-xl hover:shadow-${IconComponent.color.includes('purple') ? 'purple' : IconComponent.color.includes('green') ? 'green' : IconComponent.color.includes('orange') ? 'orange' : 'blue'}-500/50`}>
                      {IconComponent.icon === "Layout" && (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/>
                          <line x1="9" y1="3" x2="9" y2="21" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/>
                        </svg>
                      )}
                      {IconComponent.icon === "Search" && (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <circle cx="11" cy="11" r="8" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/>
                          <path d="m21 21-4.35-4.35" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/>
                        </svg>
                      )}
                      {IconComponent.icon === "TrendingUp" && (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <polyline points="22,7 13.5,15.5 8.5,10.5 2,17" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/>
                          <polyline points="16,7 22,7 22,13" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/>
                        </svg>
                      )}
                      {IconComponent.icon === "Layers" && (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <polygon points="12,2 2,7 12,12 22,7 12,2" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/>
                          <polyline points="2,17 12,22 22,17" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/>
                          <polyline points="2,12 12,17 22,12" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/>
                        </svg>
                      )}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl text-blue-400 mb-2">{service.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{service.description}</p>
                  </div>
                </AnimatedSection>
              );
            })}
          </AnimatedSection>

          <AnimatedSection animation="slide-in-right" className="lg:pl-8">
            <img
              src={portfolioImage}
              alt="Portfolio de aplicativos mobile - interfaces de carteira digital e criptomoedas"
              className="w-full h-auto rounded-2xl"
            />
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}