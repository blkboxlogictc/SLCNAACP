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
    <nav className="bg-atlantic-blue shadow-xl fixed w-full top-0 z-50 backdrop-blur-sm bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-soft-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 overflow-hidden">
                <img
                  src="/naacp.png"
                  alt="NAACP Logo"
                  className="w-14 h-14 object-cover"
                />
              </div>
              <div className="text-soft-white">
                <div className="font-bold text-sm md:text-lg">NAACP</div>
                <div className="text-xs md:text-sm text-golden-sun">Saint Lucie County</div>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link href="/" className={`px-3 py-2 text-sm font-medium transition-all duration-300 rounded-lg ${location === '/' ? 'text-golden-sun bg-coastal-teal bg-opacity-20' : 'text-soft-white hover:text-golden-sun hover:bg-coastal-teal hover:bg-opacity-10'}`}>
                Home
              </Link>
              
              {/* About Us Dropdown */}
              <div className="relative group">
                <button className="text-soft-white hover:text-golden-sun px-3 py-2 text-sm font-medium transition-all duration-300 flex items-center rounded-lg hover:bg-coastal-teal hover:bg-opacity-10">
                  About Us
                  <ChevronDown className="ml-1 w-4 h-4 group-hover:rotate-180 transition-transform duration-300" />
                </button>
                <div className="absolute top-full left-0 mt-2 w-56 bg-soft-white rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 border border-light-sand">
                  <div className="py-2">
                    <Link href="/about" className="block px-4 py-3 text-sm text-gray-700 hover:bg-golden-sun hover:text-atlantic-blue transition-colors duration-200 rounded-lg mx-2">
                      About Our Chapter
                    </Link>
                    <Link href="/history" className="block px-4 py-3 text-sm text-gray-700 hover:bg-golden-sun hover:text-atlantic-blue transition-colors duration-200 rounded-lg mx-2">
                      Our History
                    </Link>
                    <Link href="/related-organizations" className="block px-4 py-3 text-sm text-gray-700 hover:bg-golden-sun hover:text-atlantic-blue transition-colors duration-200 rounded-lg mx-2">
                      Nearby Branches
                    </Link>
                  </div>
                </div>
              </div>

              <Link href="/get-involved" className={`px-3 py-2 text-sm font-medium transition-all duration-300 rounded-lg ${location === '/get-involved' ? 'text-golden-sun bg-coastal-teal bg-opacity-20' : 'text-soft-white hover:text-golden-sun hover:bg-coastal-teal hover:bg-opacity-10'}`}>
                Get Involved
              </Link>
              <Link href="/events" className={`px-3 py-2 text-sm font-medium transition-all duration-300 rounded-lg ${location === '/events' ? 'text-golden-sun bg-coastal-teal bg-opacity-20' : 'text-soft-white hover:text-golden-sun hover:bg-coastal-teal hover:bg-opacity-10'}`}>
                Events
              </Link>
              
              {/* Resources Dropdown */}
              <div className="relative group">
                <button className="text-soft-white hover:text-golden-sun px-3 py-2 text-sm font-medium transition-all duration-300 flex items-center rounded-lg hover:bg-coastal-teal hover:bg-opacity-10">
                  Resources
                  <ChevronDown className="ml-1 w-4 h-4 group-hover:rotate-180 transition-transform duration-300" />
                </button>
                <div className="absolute top-full left-0 mt-2 w-64 bg-soft-white rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 border border-light-sand">
                  <div className="py-2">
                    <Link href="/resources" className="block px-4 py-3 text-sm text-gray-700 hover:bg-golden-sun hover:text-atlantic-blue transition-colors duration-200 rounded-lg mx-2">
                      Resources & Organizations
                    </Link>
                    <a href="https://flnaacp.org/huricane-preparedness/" target="_blank" rel="noopener noreferrer" className="block px-4 py-3 text-sm text-gray-700 hover:bg-golden-sun hover:text-atlantic-blue transition-colors duration-200 rounded-lg mx-2">
                      Hurricane Preparedness
                    </a>
                    <Link href="/know-the-issues" className="block px-4 py-3 text-sm text-gray-700 hover:bg-golden-sun hover:text-atlantic-blue transition-colors duration-200 rounded-lg mx-2">
                      Know the Issues
                    </Link>
                    <Link href="/employment-discrimination-form" className="block px-4 py-3 text-sm text-gray-700 hover:bg-golden-sun hover:text-atlantic-blue transition-colors duration-200 rounded-lg mx-2">
                      Employment Discrimination Form
                    </Link>
                    <Link href="/general-discrimination-form" className="block px-4 py-3 text-sm text-gray-700 hover:bg-golden-sun hover:text-atlantic-blue transition-colors duration-200 rounded-lg mx-2">
                      General Discrimination Form
                    </Link>
                    <Link href="/police-complaint-form" className="block px-4 py-3 text-sm text-gray-700 hover:bg-golden-sun hover:text-atlantic-blue transition-colors duration-200 rounded-lg mx-2">
                      Police Complaint Form
                    </Link>
                  </div>
                </div>
              </div>
              <Link href="/news" className={`px-3 py-2 text-sm font-medium transition-all duration-300 rounded-lg ${location === '/news' ? 'text-golden-sun bg-coastal-teal bg-opacity-20' : 'text-soft-white hover:text-golden-sun hover:bg-coastal-teal hover:bg-opacity-10'}`}>
                News
              </Link>
              <Link href="/contact" className={`px-3 py-2 text-sm font-medium transition-all duration-300 rounded-lg ${location === '/contact' ? 'text-golden-sun bg-coastal-teal bg-opacity-20' : 'text-soft-white hover:text-golden-sun hover:bg-coastal-teal hover:bg-opacity-10'}`}>
                Contact
              </Link>
              <Link href="/donate" className="bg-golden-sun text-atlantic-blue px-4 py-2 rounded-xl text-sm font-bold hover:bg-yellow-300 transition-all duration-300 transform hover:scale-105 shadow-lg">
                Donate
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-soft-white hover:text-golden-sun focus:outline-none p-2 rounded-lg hover:bg-coastal-teal hover:bg-opacity-20 transition-all duration-300"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 bg-atlantic-blue border-t border-golden-sun bg-opacity-98 backdrop-blur-sm">
            <Link href="/" onClick={closeMenu} className="text-soft-white hover:text-golden-sun block w-full text-left px-3 py-2 text-base font-medium rounded-lg hover:bg-coastal-teal hover:bg-opacity-20 transition-all duration-300">
              Home
            </Link>
            
            {/* About Us Mobile Dropdown */}
            <div>
              <button
                onClick={() => setIsAboutDropdownOpen(!isAboutDropdownOpen)}
                className="text-soft-white hover:text-golden-sun block w-full text-left px-3 py-2 text-base font-medium flex items-center justify-between rounded-lg hover:bg-coastal-teal hover:bg-opacity-20 transition-all duration-300"
              >
                About Us
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isAboutDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              {isAboutDropdownOpen && (
                <div className="pl-6 space-y-1 mt-2">
                  <Link href="/about" onClick={closeMenu} className="text-soft-white hover:text-golden-sun block w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-coastal-teal hover:bg-opacity-20 transition-all duration-300">
                    About Our Chapter
                  </Link>
                  <Link href="/history" onClick={closeMenu} className="text-soft-white hover:text-golden-sun block w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-coastal-teal hover:bg-opacity-20 transition-all duration-300">
                    Our History
                  </Link>
                  <Link href="/related-organizations" onClick={closeMenu} className="text-soft-white hover:text-golden-sun block w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-coastal-teal hover:bg-opacity-20 transition-all duration-300">
                    Nearby Branches
                  </Link>
                </div>
              )}
            </div>

            <Link href="/get-involved" onClick={closeMenu} className="text-soft-white hover:text-golden-sun block w-full text-left px-3 py-2 text-base font-medium rounded-lg hover:bg-coastal-teal hover:bg-opacity-20 transition-all duration-300">
              Get Involved
            </Link>
            <Link href="/events" onClick={closeMenu} className="text-soft-white hover:text-golden-sun block w-full text-left px-3 py-2 text-base font-medium rounded-lg hover:bg-coastal-teal hover:bg-opacity-20 transition-all duration-300">
              Events
            </Link>
            
            {/* Resources Mobile Dropdown */}
            <div>
              <button
                onClick={() => setIsResourcesDropdownOpen(!isResourcesDropdownOpen)}
                className="text-soft-white hover:text-golden-sun block w-full text-left px-3 py-2 text-base font-medium flex items-center justify-between rounded-lg hover:bg-coastal-teal hover:bg-opacity-20 transition-all duration-300"
              >
                Resources
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isResourcesDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              {isResourcesDropdownOpen && (
                <div className="pl-6 space-y-1 mt-2">
                  <Link href="/resources" onClick={closeMenu} className="text-soft-white hover:text-golden-sun block w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-coastal-teal hover:bg-opacity-20 transition-all duration-300">
                    Resources & Organizations
                  </Link>
                  <a href="https://flnaacp.org/huricane-preparedness/" target="_blank" rel="noopener noreferrer" onClick={closeMenu} className="text-soft-white hover:text-golden-sun block w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-coastal-teal hover:bg-opacity-20 transition-all duration-300">
                    Hurricane Preparedness
                  </a>
                  <Link href="/know-the-issues" onClick={closeMenu} className="text-soft-white hover:text-golden-sun block w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-coastal-teal hover:bg-opacity-20 transition-all duration-300">
                    Know the Issues
                  </Link>
                  <Link href="/employment-discrimination-form" onClick={closeMenu} className="text-soft-white hover:text-golden-sun block w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-coastal-teal hover:bg-opacity-20 transition-all duration-300">
                    Employment Discrimination Form
                  </Link>
                  <Link href="/general-discrimination-form" onClick={closeMenu} className="text-soft-white hover:text-golden-sun block w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-coastal-teal hover:bg-opacity-20 transition-all duration-300">
                    General Discrimination Form
                  </Link>
                  <Link href="/police-complaint-form" onClick={closeMenu} className="text-soft-white hover:text-golden-sun block w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-coastal-teal hover:bg-opacity-20 transition-all duration-300">
                    Police Complaint Form
                  </Link>
                </div>
              )}
            </div>
            <Link href="/news" onClick={closeMenu} className="text-soft-white hover:text-golden-sun block w-full text-left px-3 py-2 text-base font-medium rounded-lg hover:bg-coastal-teal hover:bg-opacity-20 transition-all duration-300">
              News
            </Link>
            <Link href="/contact" onClick={closeMenu} className={`block w-full text-left px-3 py-2 text-base font-medium transition-all duration-300 rounded-lg hover:bg-coastal-teal hover:bg-opacity-20 ${location === '/contact' ? 'text-golden-sun' : 'text-soft-white hover:text-golden-sun'}`}>
              Contact
            </Link>
            <Link href="/donate" onClick={closeMenu} className="bg-golden-sun text-atlantic-blue block w-full text-left px-3 py-2 text-base font-bold rounded-xl mx-3 mt-4 text-center hover:bg-yellow-300 transition-all duration-300 transform hover:scale-105">
              Donate
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
