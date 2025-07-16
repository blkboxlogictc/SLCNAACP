import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isMobile = useIsMobile();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navHeight = 80;
      const targetPosition = element.offsetTop - navHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-naacp-navy shadow-lg fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-naacp-gold rounded-full flex items-center justify-center">
                <span className="text-naacp-navy font-bold text-lg md:text-xl">N</span>
              </div>
              <div className="text-white">
                <div className="font-bold text-sm md:text-lg">NAACP</div>
                <div className="text-xs md:text-sm text-naacp-gold">Saint Lucie County</div>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button onClick={() => scrollToSection('home')} className="text-white hover:text-naacp-gold px-3 py-2 text-sm font-medium transition-colors">
                Home
              </button>
              <button onClick={() => scrollToSection('about')} className="text-white hover:text-naacp-gold px-3 py-2 text-sm font-medium transition-colors">
                About Us
              </button>
              <button onClick={() => scrollToSection('membership')} className="text-white hover:text-naacp-gold px-3 py-2 text-sm font-medium transition-colors">
                Membership
              </button>
              <button onClick={() => scrollToSection('events')} className="text-white hover:text-naacp-gold px-3 py-2 text-sm font-medium transition-colors">
                Events
              </button>
              <button onClick={() => scrollToSection('youth')} className="text-white hover:text-naacp-gold px-3 py-2 text-sm font-medium transition-colors">
                Youth Council
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-white hover:text-naacp-gold px-3 py-2 text-sm font-medium transition-colors">
                Contact
              </button>
              <button onClick={() => scrollToSection('donate')} className="bg-naacp-gold text-naacp-navy px-4 py-2 rounded-md text-sm font-medium hover:bg-yellow-400 transition-colors">
                Donate
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-naacp-gold focus:outline-none"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 bg-naacp-navy border-t border-naacp-gold">
            <button onClick={() => scrollToSection('home')} className="text-white hover:text-naacp-gold block w-full text-left px-3 py-2 text-base font-medium">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="text-white hover:text-naacp-gold block w-full text-left px-3 py-2 text-base font-medium">
              About Us
            </button>
            <button onClick={() => scrollToSection('membership')} className="text-white hover:text-naacp-gold block w-full text-left px-3 py-2 text-base font-medium">
              Membership
            </button>
            <button onClick={() => scrollToSection('events')} className="text-white hover:text-naacp-gold block w-full text-left px-3 py-2 text-base font-medium">
              Events
            </button>
            <button onClick={() => scrollToSection('youth')} className="text-white hover:text-naacp-gold block w-full text-left px-3 py-2 text-base font-medium">
              Youth Council
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-white hover:text-naacp-gold block w-full text-left px-3 py-2 text-base font-medium">
              Contact
            </button>
            <button onClick={() => scrollToSection('donate')} className="bg-naacp-gold text-naacp-navy block w-full text-left px-3 py-2 text-base font-medium rounded-md mx-3 mt-4 text-center">
              Donate
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
