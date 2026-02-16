import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Link } from "wouter";

export default function Footer() {
  const navigationLinks = [
    { name: "Home", href: "/" },
    { name: "History", href: "/history" },
    { name: "Get Involved", href: "/get-involved" },
    { name: "Events", href: "/events" },
    { name: "Resources", href: "/resources" },
    { name: "News", href: "/news" }
  ];

  const supportLinks = [
    { name: "Contact", href: "/contact" },
    { name: "Donate", href: "/donate" },
    { name: "Related Organizations", href: "/related-organizations" },
    { name: "Newsletter Archive", href: "/newsletter" }
  ];

  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "https://www.facebook.com/p/Saint-Lucie-Branch-of-NAACP-Unit-5219-B-61569113386822/" },
    { name: "Instagram", icon: Instagram, href: "#" },
    { name: "Twitter", icon: Twitter, href: "#" },
    { name: "YouTube", icon: Youtube, href: "#" }
  ];

  return (
    <footer className="bg-naacp-blue text-white py-20 heritage-texture relative">
      {/* Gradient top border */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-sky-blue via-naacp-yellow to-sky-blue opacity-60"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          {/* Organization Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-12 h-12 bg-white border-2 border-naacp-yellow rounded-full flex items-center justify-center overflow-hidden p-1">
                <img
                  src="/naacp-logo-910x512-Photoroom.png"
                  alt="NAACP Logo"
                  className="w-full h-full object-cover scale-125"
                />
              </div>
              <div>
                <div className="font-heading font-bold text-xl text-white">NAACP</div>
                <div className="text-naacp-yellow font-medium">Saint Lucie County Branch</div>
              </div>
            </div>
            <p className="text-gray-200 mb-8 max-w-md leading-relaxed font-medium">
              Empowering our future and preserving our legacy through dedicated advocacy for civil rights,
              social justice, and community empowerment along the Treasure Coast.
            </p>
            
            {/* Social Media Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-12 h-12 bg-azure rounded-xl flex items-center justify-center transition-all duration-300 hover:bg-naacp-yellow hover:text-naacp-blue transform hover:scale-110 shadow-naacp-subtle"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="font-heading font-semibold text-xl mb-6 text-naacp-yellow">Navigation</h3>
            <ul className="space-y-4">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <a className="text-gray-300 hover:text-naacp-yellow transition-colors duration-300 font-medium hover:translate-x-1 transform inline-block">
                      {link.name}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Resources */}
          <div>
            <h3 className="font-heading font-semibold text-xl mb-6 text-naacp-yellow">Support & Resources</h3>
            <ul className="space-y-4 mb-8">
              {supportLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <a className="text-gray-300 hover:text-naacp-yellow transition-colors duration-300 font-medium hover:translate-x-1 transform inline-block">
                      {link.name}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>

            {/* Contact Info */}
            <div className="space-y-4 text-gray-300">
              <div className="flex items-start space-x-3">
                <MapPin className="text-naacp-yellow w-5 h-5 mt-1 flex-shrink-0" />
                <div className="font-medium leading-relaxed">
                  PO Box 3103<br />
                  Fort Pierce, FL 34954
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="text-naacp-yellow w-5 h-5" />
                <span className="font-medium">(772) 672-7357</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="text-naacp-yellow w-5 h-5" />
                <span className="font-medium">info@naacpsaintlucie.org</span>
              </div>
            </div>
          </div>
        </div>

        {/* Donation CTA */}
        <div className="bg-gradient-to-r from-azure to-sky-blue rounded-2xl p-8 mb-12 text-center shadow-naacp-strong">
          <h3 className="font-heading text-3xl font-bold text-white mb-4">Support Our Mission</h3>
          <p className="text-white text-opacity-90 mb-8 max-w-2xl mx-auto text-lg leading-relaxed">
            Your support helps us continue fighting for civil rights and creating positive change in our community.
          </p>
          <Link href="/donate">
            <button className="btn-primary-gold text-lg px-10 py-4 font-bold shadow-naacp-glow">
              Donate Today
            </button>
          </Link>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-naacp-yellow border-opacity-20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-300 text-sm mb-4 md:mb-0 font-medium">
              © {new Date().getFullYear()} NAACP Saint Lucie County Branch. All rights reserved.
            </div>
            <div className="flex space-x-8 text-sm">
              <button className="text-gray-300 hover:text-naacp-yellow transition-colors font-medium">
                Privacy Policy
              </button>
              <button className="text-gray-300 hover:text-naacp-yellow transition-colors font-medium">
                Terms of Service
              </button>
              <button className="text-gray-300 hover:text-naacp-yellow transition-colors font-medium">
                Accessibility
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
