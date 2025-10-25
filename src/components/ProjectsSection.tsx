import image_73624d94a6a4c99fc7fcb212d925f80c3a2734a1 from 'figma:asset/73624d94a6a4c99fc7fcb212d925f80c3a2734a1.png';
import image_f92c60e7bc4aa4aca84f1ce5a606a96b03f02d77 from 'figma:asset/f92c60e7bc4aa4aca84f1ce5a606a96b03f02d77.png';
import image_f92c60e7bc4aa4aca84f1ce5a606a96b03f02d77 from 'figma:asset/f92c60e7bc4aa4aca84f1ce5a606a96b03f02d77.png';
import image_f92c60e7bc4aa4aca84f1ce5a606a96b03f02d77 from 'figma:asset/f92c60e7bc4aa4aca84f1ce5a606a96b03f02d77.png';
import image_74eebc6728350e335d362d7bea7cbb21e6a66cee from 'figma:asset/74eebc6728350e335d362d7bea7cbb21e6a66cee.png';
import image_18626211cd5e1d2da86b120d80b84c9461087da8 from 'figma:asset/18626211cd5e1d2da86b120d80b84c9461087da8.png';
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useLanguage } from "../App";
import { AnimatedSection } from "./AnimatedSection";
import redesignImage from "figma:asset/7682a2963e304a9dbe71545b64fef594789ca23f.png";
import despensaAppImage from "figma:asset/86a0a7c0b53e4e3e9dd4cd10cbe52ae5dd3e97b9.png";
import newDespensaImage from "figma:asset/7618b1bb9b4b0ee4db55ce1c4e04fcfbf5dd5b3e.png";

export default function ProjectsSection() {
  const { isPortuguese } = useLanguage();

  const handleFirstCardClick = () => {
    window.open('https://www.behance.net/gallery/220855745/Re-design-Landing-Page', '_blank');
  };

  const handleSecondCardClick = () => {
    window.open('https://www.behance.net/gallery/86726659/Despensa-App?tracking_source=project_owner_other_projects', '_blank');
  };

  const handleThirdCardClick = () => {
    window.open('https://www.behance.net/gallery/91341513/PIGNUS', '_blank');
  };

  const handleFourthCardClick = () => {
    window.open('https://www.figma.com/deck/G2Kf2Vi38ojxe6w0DDhgWq/Blackly---Mentoring-App?node-id=1-42&t=CSDjkUYaNx2QXq7B-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1', '_blank');
  };

  const handleFifthCardClick = () => {
    window.open('https://medium.com/@matheusleite_53049/redesign-vitrine-de-servi%C3%A7os-ifood-fc52e60258c7', '_blank');
  };

  const handleSixthCardClick = () => {
    window.open('https://medium.com/@matheusleite_53049/do-0-ao-empreendedorismo-o-curso-de-empreendedorismo-para-universit%C3%A1rios-e54c579ad93d', '_blank');
  };



  const texts = {
    pt: {
      title: "Projetos Destacados",
      subtitle: "Alguns dos meus trabalhos mais recentes",
      viewProject: "Ver projeto",
      projects: [
        {
          title: "Redesign de Landing page",
          description: "Redesenho de uma landing page focada em um curso de inglês chamado Fale como um Nativo",
          image: redesignImage
        },
        {
          title: "Despensa App",
          description: "Um app para reduzir desperdício de alimentos",
          image: newDespensaImage
        },
        {
          title: "Pignus App",
          description: "segurança em tempo real para a comunidade",
          image: image_18626211cd5e1d2da86b120d80b84c9461087da8
        },
        {
          title: "Blackly",
          description: "Plataforma de mentoria para pessoas negras",
          image: image_74eebc6728350e335d362d7bea7cbb21e6a66cee
        },
        {
          title: "Portal de serviços",
          description: "Re-design do portal de serviço para restaurantes",
          image: image_f92c60e7bc4aa4aca84f1ce5a606a96b03f02d77
        },
        {
          title: "Gestão de projeto",
          description: "Desenvolvimento de curso de empreendedorismo",
          image: image_73624d94a6a4c99fc7fcb212d925f80c3a2734a1
        }
      ]
    },
    en: {
      title: "Featured Projects",
      subtitle: "A selection of my most recent work",
      viewProject: "View project",
      projects: [
        {
          title: "Landing Page Redesign",
          description: "Redesign of a landing page focused on an English course called Speak Like a Native",
          image: redesignImage
        },
        {
          title: "Despensa App",
          description: "An app to reduce food waste",
          image: newDespensaImage
        },
        {
          title: "Pignus App",
          description: "real-time security for the community",
          image: image_18626211cd5e1d2da86b120d80b84c9461087da8
        },
        {
          title: "Blackly",
          description: "Mentorship platform for Black people",
          image: image_74eebc6728350e335d362d7bea7cbb21e6a66cee
        },
        {
          title: "Services Portal",
          description: "Re-design of the service portal for restaurants",
          image: image_f92c60e7bc4aa4aca84f1ce5a606a96b03f02d77
        },
        {
          title: "Project Management",
          description: "Development of entrepreneurship course",
          image: image_73624d94a6a4c99fc7fcb212d925f80c3a2734a1
        }
      ]
    }
  };

  const t = isPortuguese ? texts.pt : texts.en;

  return (
    <section id="projects-section" className="py-20 bg-gray-950 px-6">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection animation="fade-in-up" className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl text-white mb-4">
            {t.title}
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-[20px]">
            {t.subtitle}
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.projects.map((project, index) => (
            <AnimatedSection 
              key={index} 
              animation="fade-in-up" 
              delay={`delay-${(index % 3 + 1) * 100}` as any}
              className="bg-gray-800/50 rounded-2xl overflow-hidden border border-gray-700/50 hover:border-blue-500/30 transition-all duration-300 group cursor-pointer"
              onClick={index === 0 ? handleFirstCardClick : index === 1 ? handleSecondCardClick : index === 2 ? handleThirdCardClick : index === 3 ? handleFourthCardClick : index === 4 ? handleFifthCardClick : index === 5 ? handleSixthCardClick : undefined}
            >
              <div className="aspect-video overflow-hidden">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}