import image_d73d2a3ac76b6941adeaac04d17be7f15a47383f from "figma:asset/d73d2a3ac76b6941adeaac04d17be7f15a47383f.png";
import image_1d0a6bd25a5d5ca88224dc05cfb90de7cdd73803 from "figma:asset/1d0a6bd25a5d5ca88224dc05cfb90de7cdd73803.png";
import image_5ac32166f49e2723b882fab00d556104a50265ce from "figma:asset/5ac32166f49e2723b882fab00d556104a50265ce.png";
import image_3fb7f6c9e6c577debbcb9ff4e91681dd2a8aadba from "figma:asset/3fb7f6c9e6c577debbcb9ff4e91681dd2a8aadba.png";
import { Button } from "./ui/button";
import { useLanguage } from "../App";
import {
  Dribbble,
  Github,
  Linkedin,
  FileText,
} from "lucide-react";
import exampleImage from "figma:asset/d12c5c9b88bbf701f0502180931c6aca10ea902a.png";
import { AnimatedSection } from "./AnimatedSection";

export default function AboutPage() {
  const { isPortuguese } = useLanguage();

  const texts = {
    pt: {
      title: "Sobre mim",
      description:
        "Olá, sou Designer de Produto com experiência em UX e desenvolvimento de produtos digitais. Natural do Brasil, sou formado em Design Gráfico com pós em Economia Comportamental e Dados e formação em Gestão de projetos na universidade de Ohio. Tenho habilidades em design visual, pesquisa com usuários, prototipação, métricas de produto, front-end, uso de ferramentas de IA e também faço algumas artes visuais. Sou apaixonado por usar design e tecnologia para criar soluções inovadoras e de impacto social.",
      contactMe: "Entre em contato",
      interests: "Meus interesses",
      sports: {
        title: "Esportes",
        description:
          "Exercitar o corpo e sentir a adrenalina é minha terapia favorita.",
      },
      socialImpact: {
        title: "Impacto social",
        description:
          "Sou apaixonado por criar um impacto positivo na comunidade.",
      },
      art: {
        title: "Arte",
        description:
          "Vejo arte como uma forma de me expressar com liberdade.",
      },
      innovation: {
        title: "Inovação",
        description:
          "Suporto tecnologias emergentes para criar novas possibilidades.",
      },
      resume: {
        title: "Meu Currículo",
        description:
          "Aqui está meu currículo com um pouco mais sobre minha carreira profissional.",
        viewResume: "Ver Currículo",
      },
    },
    en: {
      title: "About me",
      description:
        "Hi, I'm a Product Designer with experience in UX and digital product development. Natural from Brazil, I have a degree in Graphic Design with postgraduate studies in Behavioral Economics and Data, and training in Project Management at Ohio University. I have skills in visual design, user research, prototyping, product metrics, front-end development, AI tools usage, and I also create some visual arts. I'm passionate about using design and technology to create innovative solutions with social impact.",
      contactMe: "Contact me",
      interests: "My interests",
      sports: {
        title: "Sports",
        description:
          "Exercising my body and feeling the adrenaline is my favorite therapy.",
      },
      socialImpact: {
        title: "Social impact",
        description:
          "I'm passionate to do social and create a positive impact in community.",
      },
      art: {
        title: "Art",
        description:
          "I see art as a way something myself to the freedom.",
      },
      innovation: {
        title: "Innovation",
        description:
          "Supportive of emerging technologies to new ways problems.",
      },
      resume: {
        title: "My Resume",
        description:
          "Here is my curriculum with a little bit more about my professional career.",
        viewResume: "View Resume",
      },
    },
  };

  const t = isPortuguese ? texts.pt : texts.en;

  return (
    <div className="min-h-screen bg-gray-900 pt-20">
      {/* About Me Section */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl text-blue-400 mb-8">
                {t.title}
              </h1>
              <p className="text-gray-300 leading-relaxed mb-8 text-lg text-[20px]">
                {t.description}
              </p>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg">
                {t.contactMe}
              </Button>
            </div>

            <div className="flex justify-center">
              <div className="relative">
                <img
                  src={
                    image_d73d2a3ac76b6941adeaac04d17be7f15a47383f
                  }
                  alt="Matheus Marcondes"
                  className="w-96 h-96 object-cover rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* My Interests Section */}
      <section className="px-6 py-20 bg-gray-950/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl text-blue-400 text-center mb-16">
            {t.interests}
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 hover:border-blue-500/30 transition-all duration-300">
              <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-blue-400"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
              </div>
              <h3 className="text-xl text-white mb-3">
                {t.sports.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {t.sports.description}
              </p>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 hover:border-blue-500/30 transition-all duration-300">
              <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-blue-400"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
              </div>
              <h3 className="text-xl text-white mb-3">
                {t.socialImpact.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {t.socialImpact.description}
              </p>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 hover:border-blue-500/30 transition-all duration-300">
              <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-blue-400"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
              </div>
              <h3 className="text-xl text-white mb-3">
                {t.art.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {t.art.description}
              </p>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 hover:border-blue-500/30 transition-all duration-300">
              <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-blue-400"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
              </div>
              <h3 className="text-xl text-white mb-3">
                {t.innovation.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {t.innovation.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Resume Section */}
      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-800/30 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-red-500/10 rounded-xl flex items-center justify-center">
                <FileText className="w-8 h-8 text-red-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl text-white mb-2">
                  {t.resume.title}
                </h3>
                <p className="text-gray-400 mb-4">
                  {t.resume.description}
                </p>
                <Button
                  variant="link"
                  className="text-blue-400 hover:text-blue-300 p-0 h-auto underline"
                  onClick={() =>
                    window.open(
                      "https://drive.google.com/file/d/1BVCy5_zT2V6Op6BPtXAXQEkBAw1AXRKt/view?usp=sharing",
                      "_blank",
                    )
                  }
                >
                  {t.resume.viewResume}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}