import { useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const isMobile = useIsMobile();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md z-50 border-b border-slate-600/20">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="text-xl font-bold font-mono text-blue-400">
            &lt;Portfolio Hamdani/&gt;
          </div>
          
          {!isMobile ? (
            <div className="hidden md:flex space-x-8">
              <button 
                onClick={() => scrollToSection("home")}
                className="hover:text-blue-400 transition-colors"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection("about")}
                className="hover:text-blue-400 transition-colors"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection("skills")}
                className="hover:text-blue-400 transition-colors"
              >
                Skills
              </button>
              <button 
                onClick={() => scrollToSection("projects")}
                className="hover:text-blue-400 transition-colors"
              >
                Projects
              </button>
              <button 
                onClick={() => scrollToSection("achievements")}
                className="hover:text-blue-400 transition-colors"
              >
                Achievements
              </button>
              <button 
                onClick={() => scrollToSection("research")}
                className="hover:text-blue-400 transition-colors"
              >
                Research
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="hover:text-blue-400 transition-colors"
              >
                Contact
              </button>
            </div>
          ) : (
            <button 
              className="md:hidden text-slate-200 hover:text-blue-400"
              onClick={() => setIsOpen(!isOpen)}
            >
              <i className="fas fa-bars text-xl"></i>
            </button>
          )}
        </div>
        
        {/* Mobile Menu */}
        {isMobile && isOpen && (
          <div className="md:hidden mt-4 pb-4">
            <div className="flex flex-col space-y-4">
              <button 
                onClick={() => scrollToSection("home")}
                className="hover:text-blue-400 transition-colors text-left"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection("about")}
                className="hover:text-blue-400 transition-colors text-left"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection("skills")}
                className="hover:text-blue-400 transition-colors text-left"
              >
                Skills
              </button>
              <button 
                onClick={() => scrollToSection("projects")}
                className="hover:text-blue-400 transition-colors text-left"
              >
                Projects
              </button>
              <button 
                onClick={() => scrollToSection("achievements")}
                className="hover:text-blue-400 transition-colors text-left"
              >
                Achievements
              </button>
              <button 
                onClick={() => scrollToSection("research")}
                className="hover:text-blue-400 transition-colors text-left"
              >
                Research
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="hover:text-blue-400 transition-colors text-left"
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
