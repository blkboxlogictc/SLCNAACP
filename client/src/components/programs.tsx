import { Scale, GraduationCap, TrendingUp, Users, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function Programs() {
  const programs = [
    {
      icon: Scale,
      title: "Criminal Justice",
      description: "Advocating for fair and equitable treatment in our criminal justice system",
      highlights: ["Police accountability", "Fair sentencing", "Reentry support"],
      accent: "justice" as const,
      link: "/get-involved"
    },
    {
      icon: GraduationCap,
      title: "Education",
      description: "Ensuring quality education and equal opportunities for all students",
      highlights: ["School equity", "Scholarship programs", "Educational advocacy"],
      accent: "education" as const,
      link: "/get-involved"
    },
    {
      icon: TrendingUp,
      title: "Economic Development",
      description: "Promoting economic empowerment and business opportunities",
      highlights: ["Small business support", "Job training", "Financial literacy"],
      accent: "programs" as const,
      link: "/get-involved"
    },
    {
      icon: Users,
      title: "Youth Engagement",
      description: "Empowering the next generation of civil rights leaders",
      highlights: ["Leadership development", "Mentorship programs", "College prep"],
      accent: "youth" as const,
      link: "/get-involved"
    }
  ];

  return (
    <section id="programs" className="py-20 bg-coastal-radial heritage-texture relative">
      {/* Subtle section divider */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-sky-blue to-transparent opacity-40"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16 px-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 md:mb-6">
            What We Do
          </h2>
          <p className="text-lg md:text-xl text-white text-opacity-90 max-w-3xl mx-auto leading-relaxed font-medium">
            Our comprehensive programs address the key areas where civil rights advocacy makes the greatest impact in our community
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 md:gap-8">
          {programs.map((program, index) => {
            const accentColors = {
              programs: 'bg-azure',
              youth: 'bg-grass',
              justice: 'bg-garnet',
              education: 'bg-purple',
              community: 'bg-sky-blue',
              events: 'bg-tangerine',
            };
            
            return (
              <div key={index} className={`naacp-card group accent-${program.accent}`}>
                {/* Icon */}
                <div className={`w-18 h-18 ${accentColors[program.accent]} rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-naacp-subtle`}>
                  <program.icon className="text-white w-8 h-8" />
                </div>
                
                {/* Content */}
                <h3 className="font-heading text-xl font-bold text-naacp-blue mb-4 text-center">
                  {program.title}
                </h3>
                <p className="text-gray-600 mb-6 text-center leading-relaxed font-medium">
                  {program.description}
                </p>
                
                {/* Highlights */}
                <ul className="space-y-3 mb-6 px-2">
                  {program.highlights.map((highlight, highlightIndex) => (
                    <li key={highlightIndex} className="flex items-center text-sm text-gray-700 font-medium">
                      <div className={`w-3 h-3 ${accentColors[program.accent]} rounded-full mr-4 flex-shrink-0 opacity-80`}></div>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="mt-12 md:mt-20 text-center">
          <div className="bg-gradient-to-r from-naacp-blue to-azure rounded-2xl md:rounded-3xl p-6 md:p-12 shadow-naacp-strong mx-4">
            <h3 className="font-heading text-2xl md:text-3xl xl:text-4xl font-bold text-white mb-4 md:mb-6">
              Ready to Make a Difference?
            </h3>
            <p className="text-base md:text-lg text-white text-opacity-90 mb-6 md:mb-8 max-w-2xl mx-auto leading-relaxed">
              Join us in our mission to advance civil rights and create positive change in Saint Lucie County.
              Every voice matters, every action counts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center">
              <Link href="/get-involved">
                <button className="btn-primary-gold text-base md:text-lg px-6 md:px-10 py-3 md:py-4 font-bold w-full sm:w-auto">
                  Join Our Team
                </button>
              </Link>
              <Link href="/events">
                <button className="btn-outline-yellow text-base md:text-lg px-6 md:px-10 py-3 md:py-4 font-bold w-full sm:w-auto">
                  View Events
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}