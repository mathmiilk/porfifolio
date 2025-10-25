import { Button } from "./ui/button";
import { Switch } from "./ui/switch";
import { Menu, X, Globe } from "lucide-react";
import { useState } from "react";
import { useLanguage, useNavigation } from "../App";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isPortuguese, toggleLanguage, t } = useLanguage();
  const { currentPage, setCurrentPage } = useNavigation();

  const scrollToFooter = () => {
    if (currentPage !== "home") {
      setCurrentPage("home");
      setTimeout(() => {
        const footer = document.querySelector('footer');
        if (footer) {
          footer.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 300);
    } else {
      const footer = document.querySelector('footer');
      if (footer) {
        footer.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <header className="w-full px-6 py-4 bg-gray-900/50 backdrop-blur-sm fixed top-0 z-50 border-b border-gray-800">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => setCurrentPage("home")}
          >
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-semibold">MM</span>
            </div>
            <span className="text-white font-medium">Matheus</span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <nav className="flex items-center gap-8">
              <button 
                onClick={() => setCurrentPage("about")} 
                className="text-gray-300 hover:text-white transition-colors"
              >
                {t.about}
              </button>
              <button 
                onClick={() => {
                  setCurrentPage("home");
                  setTimeout(() => {
                    const projectsSection = document.getElementById("projects-section");
                    if (projectsSection) {
                      projectsSection.scrollIntoView({ behavior: "smooth" });
                    }
                  }, 100);
                }} 
                className="text-gray-300 hover:text-white transition-colors"
              >
                {t.projects}
              </button>
              <button 
                onClick={scrollToFooter}
                className="text-gray-300 hover:text-white transition-colors"
              >
                {t.contact}
              </button>
            </nav>

            {/* Desktop Language Switch */}
            <div className="flex items-center gap-2 px-3 py-2 bg-gray-800/50 backdrop-blur-sm rounded-lg border border-gray-700/50">
              <Globe className="text-gray-400" size={16} />
              <span className="text-gray-300 text-sm">PT</span>
              <Switch 
                checked={!isPortuguese}
                onCheckedChange={toggleLanguage}
                className="data-[state=checked]:bg-blue-500 scale-75"
              />
              <span className="text-gray-300 text-sm">EN</span>
            </div>

            <Button 
              onClick={scrollToFooter}
              className="bg-blue-500/20 backdrop-blur-md border border-blue-400/30 hover:bg-blue-500/30 hover:border-blue-300/50 text-white transition-all duration-300 shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 hover:shadow-xl"
            >
              {t.button}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white p-2 hover:bg-gray-800/50 rounded-lg transition-colors z-[70]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-gray-950/95 backdrop-blur-lg z-[60] flex flex-col">
          {/* Close Button */}
          <div className="flex justify-end p-4 pt-6">
            <button 
              onClick={closeMenu}
              className="text-white p-3 hover:bg-red-500/20 hover:text-red-400 rounded-lg transition-all duration-200 relative z-[70] bg-gray-800/30 border border-gray-600/50"
              aria-label="Fechar menu"
            >
              <X size={28} strokeWidth={2} />
            </button>
          </div>
          
          {/* Menu Content */}
          <div className="flex-1 flex flex-col items-center justify-center gap-8 px-6 -mt-16">
            <nav className="flex flex-col items-center gap-6">
              <button 
                onClick={() => {
                  setCurrentPage("about");
                  closeMenu();
                }}
                className="text-white hover:text-blue-400 transition-colors text-2xl font-medium py-4 px-8 rounded-lg hover:bg-gray-800/30"
              >
                {t.about}
              </button>
              <button 
                onClick={() => {
                  setCurrentPage("home");
                  closeMenu();
                  setTimeout(() => {
                    const projectsSection = document.getElementById("projects-section");
                    if (projectsSection) {
                      projectsSection.scrollIntoView({ behavior: "smooth" });
                    }
                  }, 100);
                }}
                className="text-white hover:text-blue-400 transition-colors text-2xl font-medium py-4 px-8 rounded-lg hover:bg-gray-800/30"
              >
                {t.projects}
              </button>
              <button 
                onClick={() => {
                  closeMenu();
                  scrollToFooter();
                }}
                className="text-white hover:text-blue-400 transition-colors text-2xl font-medium py-4 px-8 rounded-lg hover:bg-gray-800/30"
              >
                {t.contact}
              </button>
            </nav>
            
            <Button 
              className="bg-blue-500/20 backdrop-blur-md border border-blue-400/30 hover:bg-blue-500/30 hover:border-blue-300/50 text-white transition-all duration-300 shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 hover:shadow-xl mt-6 px-8 py-3 text-lg"
              onClick={() => {
                closeMenu();
                scrollToFooter();
              }}
            >
              {t.button}
            </Button>

            {/* Language Switch */}
            <div className="flex items-center gap-3 mt-8 p-4 bg-gray-800/50 backdrop-blur-sm rounded-lg border border-gray-700/50">
              <Globe className="text-gray-400" size={20} />
              <span className="text-gray-300 text-sm">PT</span>
              <Switch 
                checked={!isPortuguese}
                onCheckedChange={toggleLanguage}
                className="data-[state=checked]:bg-blue-500"
              />
              <span className="text-gray-300 text-sm">EN</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}