import { Users, Star, Heart } from "lucide-react";
import { Link } from "wouter";

export default function About() {
  const stats = [
    {
      icon: Users,
      number: "115+",
      label: "Years",
      description: "Of fighting for civil rights"
    },
    {
      icon: Star,
      number: "2M+",
      label: "Members",
      description: "Nationwide advocacy network"
    },
    {
      icon: Heart,
      number: "Local",
      label: "Impact",
      description: "Serving Saint Lucie County"
    }
  ];

  return (
    <section id="about" className="py-12 md:py-20 bg-white heritage-texture relative">
      {/* Subtle section divider */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-naacp-yellow to-transparent opacity-30"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center">
          {/* Left side - Leadership Quote */}
          <div className="relative order-2 lg:order-1">
            <div className="naacp-card p-6 md:p-10 border-l-4 border-l-azure">
              <div className="absolute -top-4 -left-4 md:-top-6 md:-left-6 w-12 h-12 md:w-16 md:h-16 bg-naacp-yellow rounded-full flex items-center justify-center shadow-naacp-subtle">
                <span className="text-2xl md:text-3xl font-bold text-naacp-blue">"</span>
              </div>
              <blockquote className="serif-accent text-lg md:text-xl text-naacp-blue mb-6 md:mb-8 leading-relaxed">
                "The NAACP remains committed to ensuring that the promise of America is fulfilled for all citizens, regardless of race, color, or creed."
              </blockquote>
              <div className="flex items-center">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-azure rounded-xl flex items-center justify-center mr-3 md:mr-4 shadow-naacp-subtle">
                  <span className="text-white font-heading font-bold text-sm md:text-lg">SLC</span>
                </div>
                <div>
                  <p className="font-heading font-semibold text-naacp-blue text-sm md:text-base">Branch Leadership</p>
                  <p className="text-gray-600 text-xs md:text-sm font-medium">NAACP Saint Lucie County</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - About Content */}
          <div className="space-y-6 md:space-y-8 order-1 lg:order-2">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-naacp-blue mb-4 md:mb-6">About the NAACP</h2>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed font-medium">
              Founded in 1909, the NAACP is America's oldest and largest civil rights organization.
              Our Saint Lucie County branch carries forward this legacy of fighting for justice,
              equality, and opportunity for all.
            </p>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed font-medium">
              From the shores of the Treasure Coast to the halls of government, we work to ensure
              that every person has access to the American Dream through education, advocacy,
              and community engagement.
            </p>
            
            <div className="pt-4 md:pt-6">
              <Link href="/history">
                <button className="btn-primary-blue w-full sm:w-auto">
                  Learn Our History
                </button>
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
