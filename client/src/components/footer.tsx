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
    <footer className="bg-atlantic-blue text-soft-white py-16 coastal-texture">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Organization Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-soft-white rounded-full flex items-center justify-center overflow-hidden">
                <img
                  src="/naacp.png"
                  alt="NAACP Logo"
                  className="w-12 h-12 object-cover"
                />
              </div>
              <div>
                <div className="font-bold text-lg">NAACP</div>
                <div className="text-golden-sun">Saint Lucie County Branch</div>
              </div>
            </div>
            <p className="text-light-sand mb-6 max-w-md leading-relaxed">
              Empowering our future and preserving our legacy through dedicated advocacy for civil rights,
              social justice, and community empowerment along the Treasure Coast.
            </p>
            
            {/* Social Media Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 bg-coastal-teal rounded-full flex items-center justify-center transition-all duration-300 hover:bg-golden-sun hover:text-atlantic-blue transform hover:scale-110"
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
            <h3 className="font-semibold text-lg mb-4 text-golden-sun">Navigation</h3>
            <ul className="space-y-3">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <a className="text-light-sand hover:text-golden-sun transition-colors duration-300">
                      {link.name}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Resources */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-golden-sun">Support & Resources</h3>
            <ul className="space-y-3 mb-6">
              {supportLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <a className="text-light-sand hover:text-golden-sun transition-colors duration-300">
                      {link.name}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>

            {/* Contact Info */}
            <div className="space-y-3 text-light-sand">
              <div className="flex items-start space-x-3">
                <MapPin className="text-golden-sun w-5 h-5 mt-1 flex-shrink-0" />
                <div>
                  PO Box 3103<br />
                  Fort Pierce, FL 34954
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="text-golden-sun w-5 h-5" />
                <span>(772) 672-7357</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="text-golden-sun w-5 h-5" />
                <span>info@naacpsaintlucie.org</span>
              </div>
            </div>
          </div>
        </div>

        {/* Donation CTA */}
        <div className="bg-coastal-teal rounded-2xl p-8 mb-8 text-center">
          <h3 className="text-2xl font-bold text-soft-white mb-4">Support Our Mission</h3>
          <p className="text-light-sand mb-6 max-w-2xl mx-auto">
            Your support helps us continue fighting for civil rights and creating positive change in our community.
          </p>
          <Link href="/donate">
            <button className="bg-golden-sun text-atlantic-blue px-8 py-3 rounded-xl font-bold hover:bg-yellow-300 transition-all duration-300 transform hover:scale-105">
              Donate Today
            </button>
          </Link>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-coastal-teal pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-light-sand text-sm mb-4 md:mb-0">
              © 2025 NAACP Saint Lucie County Branch. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <button className="text-light-sand hover:text-golden-sun transition-colors">
                Privacy Policy
              </button>
              <button className="text-light-sand hover:text-golden-sun transition-colors">
                Terms of Service
              </button>
              <button className="text-light-sand hover:text-golden-sun transition-colors">
                Accessibility
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
