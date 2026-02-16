import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { Link, useLocation } from "wouter";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState(false);
  const [isResourcesDropdownOpen, setIsResourcesDropdownOpen] = useState(false);
  const isMobile = useIsMobile();
  const [location] = useLocation();

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsAboutDropdownOpen(false);
    setIsResourcesDropdownOpen(false);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navHeight = 96; // Updated for increased navbar height (24 * 4 = 96px on desktop)
      const targetPosition = element.offsetTop - navHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-naacp-blue shadow-xl fixed w-full top-0 z-50 backdrop-blur-sm bg-opacity-95 border-b border-naacp-yellow border-opacity-25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 md:h-24">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-white border-2 border-naacp-yellow rounded-full flex items-center justify-center group-hover:scale-105 group-hover:shadow-naacp-glow transition-all duration-300 overflow-hidden p-1">
                <img
                  src="/naacp-logo-910x512-Photoroom.png"
                  alt="NAACP Logo"
                  className="w-full h-full object-cover scale-125"
                />
              </div>
              <div className="text-white">
                <div className="font-heading font-bold text-xl md:text-2xl text-naacp-yellow">SLC</div>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              <Link href="/" className={`px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg ${location === '/' ? 'text-naacp-yellow bg-azure bg-opacity-20 shadow-sm' : 'text-white hover:text-naacp-yellow hover:bg-azure hover:bg-opacity-15'}`}>
                Home
              </Link>
              
              {/* About Us Dropdown */}
              <div className="relative group">
                <button className="text-white hover:text-naacp-yellow px-4 py-2 text-sm font-medium transition-all duration-300 flex items-center rounded-lg hover:bg-azure hover:bg-opacity-15">
                  About Us
                  <ChevronDown className="ml-1 w-4 h-4 group-hover:rotate-180 transition-transform duration-300" />
                </button>
                <div className="absolute top-full left-0 mt-3 w-56 bg-white rounded-xl shadow-naacp-strong opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 border border-naacp-yellow border-opacity-20">
                  <div className="py-2">
                    <Link href="/about" className="block px-4 py-3 text-sm text-naacp-blue hover:bg-naacp-yellow hover:text-naacp-blue font-medium transition-colors duration-200 rounded-lg mx-2">
                      About Our Chapter
                    </Link>
                    <Link href="/history" className="block px-4 py-3 text-sm text-naacp-blue hover:bg-naacp-yellow hover:text-naacp-blue font-medium transition-colors duration-200 rounded-lg mx-2">
                      Our History
                    </Link>
                    <Link href="/related-organizations" className="block px-4 py-3 text-sm text-naacp-blue hover:bg-naacp-yellow hover:text-naacp-blue font-medium transition-colors duration-200 rounded-lg mx-2">
                      Nearby Branches
                    </Link>
                  </div>
                </div>
              </div>

              <Link href="/get-involved" className={`px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg ${location === '/get-involved' ? 'text-naacp-yellow bg-azure bg-opacity-20 shadow-sm' : 'text-white hover:text-naacp-yellow hover:bg-azure hover:bg-opacity-15'}`}>
                Get Involved
              </Link>
              <Link href="/events" className={`px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg ${location === '/events' ? 'text-naacp-yellow bg-azure bg-opacity-20 shadow-sm' : 'text-white hover:text-naacp-yellow hover:bg-azure hover:bg-opacity-15'}`}>
                Events
              </Link>
              
              {/* Resources Dropdown */}
              <div className="relative group">
                <button className="text-white hover:text-naacp-yellow px-4 py-2 text-sm font-medium transition-all duration-300 flex items-center rounded-lg hover:bg-azure hover:bg-opacity-15">
                  Resources
                  <ChevronDown className="ml-1 w-4 h-4 group-hover:rotate-180 transition-transform duration-300" />
                </button>
                <div className="absolute top-full right-0 mt-3 w-72 bg-white rounded-xl shadow-naacp-strong opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 border border-naacp-yellow border-opacity-20">
                  <div className="py-2">
                    <Link href="/resources" className="block px-4 py-3 text-sm text-naacp-blue hover:bg-naacp-yellow hover:text-naacp-blue font-medium transition-colors duration-200 rounded-lg mx-2">
                      Resources & Organizations
                    </Link>
                    <a href="https://flnaacp.org/huricane-preparedness/" target="_blank" rel="noopener noreferrer" className="block px-4 py-3 text-sm text-naacp-blue hover:bg-naacp-yellow hover:text-naacp-blue font-medium transition-colors duration-200 rounded-lg mx-2">
                      Hurricane Preparedness
                    </a>
                    <Link href="/know-the-issues" className="block px-4 py-3 text-sm text-naacp-blue hover:bg-naacp-yellow hover:text-naacp-blue font-medium transition-colors duration-200 rounded-lg mx-2">
                      Know the Issues
                    </Link>
                    <Link href="/employment-discrimination-form" className="block px-4 py-3 text-sm text-naacp-blue hover:bg-naacp-yellow hover:text-naacp-blue font-medium transition-colors duration-200 rounded-lg mx-2">
                      Employment Discrimination Form
                    </Link>
                    <Link href="/general-discrimination-form" className="block px-4 py-3 text-sm text-naacp-blue hover:bg-naacp-yellow hover:text-naacp-blue font-medium transition-colors duration-200 rounded-lg mx-2">
                      General Discrimination Form
                    </Link>
                    <Link href="/police-complaint-form" className="block px-4 py-3 text-sm text-naacp-blue hover:bg-naacp-yellow hover:text-naacp-blue font-medium transition-colors duration-200 rounded-lg mx-2">
                      Police Complaint Form
                    </Link>
                  </div>
                </div>
              </div>
              <Link href="/news" className={`px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg ${location === '/news' ? 'text-naacp-yellow bg-azure bg-opacity-20 shadow-sm' : 'text-white hover:text-naacp-yellow hover:bg-azure hover:bg-opacity-15'}`}>
                News
              </Link>
              <Link href="/contact" className={`px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg ${location === '/contact' ? 'text-naacp-yellow bg-azure bg-opacity-20 shadow-sm' : 'text-white hover:text-naacp-yellow hover:bg-azure hover:bg-opacity-15'}`}>
                Contact
              </Link>
              <Link href="/donate" className="btn-primary-gold ml-2 font-bold shadow-naacp-glow">
                Donate
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-naacp-yellow focus:outline-none p-3 rounded-lg hover:bg-azure hover:bg-opacity-20 transition-all duration-300 border border-naacp-yellow border-opacity-30"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-4 pt-4 pb-6 space-y-2 bg-naacp-blue border-t-2 border-naacp-yellow bg-opacity-98 backdrop-blur-sm shadow-naacp-medium">
            <Link href="/" onClick={closeMenu} className="text-white hover:text-naacp-yellow block w-full text-left px-4 py-3 text-base font-medium rounded-lg hover:bg-azure hover:bg-opacity-20 transition-all duration-300">
              Home
            </Link>
            
            {/* About Us Mobile Dropdown */}
            <div>
              <button
                onClick={() => setIsAboutDropdownOpen(!isAboutDropdownOpen)}
                className="text-white hover:text-naacp-yellow block w-full text-left px-4 py-3 text-base font-medium flex items-center justify-between rounded-lg hover:bg-azure hover:bg-opacity-20 transition-all duration-300"
              >
                About Us
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isAboutDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              {isAboutDropdownOpen && (
                <div className="pl-6 space-y-1 mt-2 bg-azure bg-opacity-10 rounded-lg py-2">
                  <Link href="/about" onClick={closeMenu} className="text-white hover:text-naacp-yellow block w-full text-left px-4 py-2 text-sm rounded-lg hover:bg-azure hover:bg-opacity-20 transition-all duration-300">
                    About Our Chapter
                  </Link>
                  <Link href="/history" onClick={closeMenu} className="text-white hover:text-naacp-yellow block w-full text-left px-4 py-2 text-sm rounded-lg hover:bg-azure hover:bg-opacity-20 transition-all duration-300">
                    Our History
                  </Link>
                  <Link href="/related-organizations" onClick={closeMenu} className="text-white hover:text-naacp-yellow block w-full text-left px-4 py-2 text-sm rounded-lg hover:bg-azure hover:bg-opacity-20 transition-all duration-300">
                    Nearby Branches
                  </Link>
                </div>
              )}
            </div>

            <Link href="/get-involved" onClick={closeMenu} className="text-white hover:text-naacp-yellow block w-full text-left px-4 py-3 text-base font-medium rounded-lg hover:bg-azure hover:bg-opacity-20 transition-all duration-300">
              Get Involved
            </Link>
            <Link href="/events" onClick={closeMenu} className="text-white hover:text-naacp-yellow block w-full text-left px-4 py-3 text-base font-medium rounded-lg hover:bg-azure hover:bg-opacity-20 transition-all duration-300">
              Events
            </Link>
            
            {/* Resources Mobile Dropdown */}
            <div>
              <button
                onClick={() => setIsResourcesDropdownOpen(!isResourcesDropdownOpen)}
                className="text-white hover:text-naacp-yellow block w-full text-left px-4 py-3 text-base font-medium flex items-center justify-between rounded-lg hover:bg-azure hover:bg-opacity-20 transition-all duration-300"
              >
                Resources
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isResourcesDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              {isResourcesDropdownOpen && (
                <div className="pl-6 space-y-1 mt-2 bg-azure bg-opacity-10 rounded-lg py-2">
                  <Link href="/resources" onClick={closeMenu} className="text-white hover:text-naacp-yellow block w-full text-left px-4 py-2 text-sm rounded-lg hover:bg-azure hover:bg-opacity-20 transition-all duration-300">
                    Resources & Organizations
                  </Link>
                  <a href="https://flnaacp.org/huricane-preparedness/" target="_blank" rel="noopener noreferrer" onClick={closeMenu} className="text-white hover:text-naacp-yellow block w-full text-left px-4 py-2 text-sm rounded-lg hover:bg-azure hover:bg-opacity-20 transition-all duration-300">
                    Hurricane Preparedness
                  </a>
                  <Link href="/know-the-issues" onClick={closeMenu} className="text-white hover:text-naacp-yellow block w-full text-left px-4 py-2 text-sm rounded-lg hover:bg-azure hover:bg-opacity-20 transition-all duration-300">
                    Know the Issues
                  </Link>
                  <Link href="/employment-discrimination-form" onClick={closeMenu} className="text-white hover:text-naacp-yellow block w-full text-left px-4 py-2 text-sm rounded-lg hover:bg-azure hover:bg-opacity-20 transition-all duration-300">
                    Employment Discrimination Form
                  </Link>
                  <Link href="/general-discrimination-form" onClick={closeMenu} className="text-white hover:text-naacp-yellow block w-full text-left px-4 py-2 text-sm rounded-lg hover:bg-azure hover:bg-opacity-20 transition-all duration-300">
                    General Discrimination Form
                  </Link>
                  <Link href="/police-complaint-form" onClick={closeMenu} className="text-white hover:text-naacp-yellow block w-full text-left px-4 py-2 text-sm rounded-lg hover:bg-azure hover:bg-opacity-20 transition-all duration-300">
                    Police Complaint Form
                  </Link>
                </div>
              )}
            </div>
            <Link href="/news" onClick={closeMenu} className="text-white hover:text-naacp-yellow block w-full text-left px-4 py-3 text-base font-medium rounded-lg hover:bg-azure hover:bg-opacity-20 transition-all duration-300">
              News
            </Link>
            <Link href="/contact" onClick={closeMenu} className={`block w-full text-left px-4 py-3 text-base font-medium transition-all duration-300 rounded-lg hover:bg-azure hover:bg-opacity-20 ${location === '/contact' ? 'text-naacp-yellow' : 'text-white hover:text-naacp-yellow'}`}>
              Contact
            </Link>
            <div className="pt-4">
              <Link href="/donate" onClick={closeMenu} className="btn-primary-gold block w-full text-center font-bold shadow-naacp-glow">
                Donate
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
