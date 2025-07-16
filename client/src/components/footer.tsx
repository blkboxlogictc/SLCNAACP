import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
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
  };

  const quickLinks = [
    { name: "About Us", id: "about" },
    { name: "Membership", id: "membership" },
    { name: "Events", id: "events" },
    { name: "Youth Council", id: "youth" },
    { name: "Contact", id: "contact" },
    { name: "Donate", id: "donate" }
  ];

  const socialLinks = [
    { name: "Facebook", icon: "fab fa-facebook-f", className: "bg-blue-600 hover:bg-blue-700" },
    { name: "Instagram", icon: "fab fa-instagram", className: "bg-pink-600 hover:bg-pink-700" },
    { name: "Twitter", icon: "fab fa-twitter", className: "bg-blue-400 hover:bg-blue-500" },
    { name: "YouTube", icon: "fab fa-youtube", className: "bg-red-600 hover:bg-red-700" }
  ];

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Organization Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-naacp-gold rounded-full flex items-center justify-center">
                <span className="text-naacp-navy font-bold text-xl">N</span>
              </div>
              <div>
                <div className="font-bold text-lg">NAACP</div>
                <div className="text-naacp-gold">Saint Lucie County Branch</div>
              </div>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Ensuring the political, educational, social, and economic equality of rights of all persons and eliminating race-based discrimination in Saint Lucie County since our founding.
            </p>
            
            {/* Social Media Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <button
                  key={social.name}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${social.className}`}
                  onClick={() => console.log(`Opening ${social.name}`)}
                >
                  <i className={social.icon}></i>
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-naacp-gold">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button 
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-300 hover:text-naacp-gold transition-colors"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-naacp-gold">Contact Info</h3>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-start space-x-3">
                <MapPin className="text-naacp-gold w-5 h-5 mt-1 flex-shrink-0" />
                <div>
                  123 MLK Jr. Boulevard<br />
                  Fort Pierce, FL 34950
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="text-naacp-gold w-5 h-5" />
                <span>(772) 555-NAACP</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="text-naacp-gold w-5 h-5" />
                <span>info@naacpsaintlucie.org</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 NAACP Saint Lucie County Branch. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <button className="text-gray-400 hover:text-naacp-gold transition-colors">
                Privacy Policy
              </button>
              <button className="text-gray-400 hover:text-naacp-gold transition-colors">
                Terms of Service
              </button>
              <button className="text-gray-400 hover:text-naacp-gold transition-colors">
                Accessibility
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
