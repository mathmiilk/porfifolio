import { Button } from "./ui/button";
import { useLanguage } from "../App";
import { AnimatedSection } from "./AnimatedSection";

export default function Footer() {
  const { isPortuguese } = useLanguage();

  const texts = {
    pt: {
      title: "Vamos trabalhar juntos?",
      description: "Estou sempre aberto a discutir novos projetos, ideias criativas ou oportunidades para fazer parte da sua visão.",
      button: "Iniciar projeto",
      contact: "Contato",
      email: "Email",
      phone: "Telefone",
      social: "Redes sociais"
    },
    en: {
      title: "Let's work together?",
      description: "I'm always open to discussing new projects, creative ideas or opportunities to be part of your vision.",
      button: "Start project",
      contact: "Contact",
      email: "Email", 
      phone: "Phone",
      social: "Social media"
    }
  };

  const t = isPortuguese ? texts.pt : texts.en;

  return (
    <footer className="bg-gray-900 border-t border-gray-800 px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <AnimatedSection animation="slide-in-left" className="my-[0px] mt-[0px] mr-[32px] mb-[0px] ml-[6px]">
            <h3 className="text-2xl text-white mb-4">
              {t.title}
            </h3>
            <p className="text-gray-400 mb-6 max-w-md">
              {t.description}
            </p>
            
          </AnimatedSection>
          
          <AnimatedSection animation="slide-in-right" className="text-right">
            <div className="mb-6">
              <p className="text-gray-400 mb-2">Email</p>
              <a 
                href="mailto:matheus.marcondes13@gmail.com" 
                className="text-white hover:text-blue-400 transition-colors"
              >
                matheus.marcondes13@gmail.com
              </a>
            </div>
          

            <div className="flex justify-end gap-4">
              <a 
                href="https://www.linkedin.com/in/matheus-m-9a2161138/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400 transition-colors"
              >
                LinkedIn
              </a>
              
              <a 
                href="https://www.behance.net/MatheusMarcondes" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400 transition-colors"
              >
                Behance
              </a>
            </div>
          </AnimatedSection>
        </div>
        
        <AnimatedSection animation="fade-in" className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-500">
            © 2025 Matheus Marcondes. Todos os direitos reservados.
          </p>
        </AnimatedSection>
      </div>
    </footer>
  );
}