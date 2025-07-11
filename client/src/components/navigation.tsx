import { useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import { Link, useLocation } from "wouter";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const isMobile = useIsMobile();
  const [location] = useLocation();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  const isHomePage = location === "/";

  return (
    <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md z-50 border-b border-slate-600/20">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-xl font-bold font-mono text-blue-400 hover:text-blue-300 transition-colors">
            &lt;Portfolio/&gt;
          </Link>
          
          {!isMobile ? (
            <div className="hidden md:flex space-x-8">
              {isHomePage ? (
                <>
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
                    onClick={() => scrollToSection("contact")}
                    className="hover:text-blue-400 transition-colors"
                  >
                    Contact
                  </button>
                </>
              ) : (
                <>
                  <Link 
                    href="/"
                    className="hover:text-blue-400 transition-colors"
                  >
                    Home
                  </Link>
                  <Link 
                    href="/business"
                    className={`hover:text-blue-400 transition-colors ${location === "/business" ? "text-blue-400" : ""}`}
                  >
                    Business
                  </Link>
                  <Link 
                    href="/youtube"
                    className={`hover:text-blue-400 transition-colors ${location === "/youtube" ? "text-blue-400" : ""}`}
                  >
                    YouTube
                  </Link>
                </>
              )}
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
              {isHomePage ? (
                <>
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
                    onClick={() => scrollToSection("contact")}
                    className="hover:text-blue-400 transition-colors text-left"
                  >
                    Contact
                  </button>
                </>
              ) : (
                <>
                  <Link 
                    href="/"
                    className="hover:text-blue-400 transition-colors text-left"
                    onClick={() => setIsOpen(false)}
                  >
                    Home
                  </Link>
                  <Link 
                    href="/business"
                    className={`hover:text-blue-400 transition-colors text-left ${location === "/business" ? "text-blue-400" : ""}`}
                    onClick={() => setIsOpen(false)}
                  >
                    Business
                  </Link>
                  <Link 
                    href="/youtube"
                    className={`hover:text-blue-400 transition-colors text-left ${location === "/youtube" ? "text-blue-400" : ""}`}
                    onClick={() => setIsOpen(false)}
                  >
                    YouTube
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
