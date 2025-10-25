import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import ServicesSection from "./components/ServicesSection";
import ProjectsSection from "./components/ProjectsSection";  
import Footer from "./components/Footer";
import AboutPage from "./components/AboutPage";
import { createContext, useContext, useState } from "react";

interface LanguageContextType {
  isPortuguese: boolean;
  toggleLanguage: () => void;
  t: {
    about: string;
    projects: string;
    contact: string;
    button: string;
    language: string;
  };
}

interface NavigationContextType {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);
const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};

export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error("useNavigation must be used within a NavigationProvider");
  }
  return context;
};

const texts = {
  pt: {
    about: "Sobre",
    projects: "Projetos", 
    contact: "Contato",
    button: "Vamos conversar",
    language: "Idioma"
  },
  en: {
    about: "About",
    projects: "Projects",
    contact: "Contact", 
    button: "Let's talk",
    language: "Language"
  }
};

export default function App() {
  const [isPortuguese, setIsPortuguese] = useState(true);
  const [currentPage, setCurrentPage] = useState("home");

  const toggleLanguage = () => setIsPortuguese(!isPortuguese);

  const t = isPortuguese ? texts.pt : texts.en;

  const renderPage = () => {
    switch (currentPage) {
      case "about":
        return <AboutPage />;
      case "home":
      default:
        return (
          <>
            <HeroSection />
            <ServicesSection />
            <ProjectsSection />
          </>
        );
    }
  };

  return (
    <LanguageContext.Provider value={{ isPortuguese, toggleLanguage, t }}>
      <NavigationContext.Provider value={{ currentPage, setCurrentPage }}>
        <div className="min-h-screen bg-gray-900">
          <Header />
          {renderPage()}
          <Footer />
        </div>
      </NavigationContext.Provider>
    </LanguageContext.Provider>
  );
}