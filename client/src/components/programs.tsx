import { Scale, GraduationCap, TrendingUp, Users, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function Programs() {
  const programs = [
    {
      icon: Scale,
      title: "Criminal Justice",
      description: "Advocating for fair and equitable treatment in our criminal justice system",
      highlights: ["Police accountability", "Fair sentencing", "Reentry support"],
      color: "bg-coastal-teal",
      link: "/get-involved"
    },
    {
      icon: GraduationCap,
      title: "Education",
      description: "Ensuring quality education and equal opportunities for all students",
      highlights: ["School equity", "Scholarship programs", "Educational advocacy"],
      color: "bg-golden-sun",
      link: "/get-involved"
    },
    {
      icon: TrendingUp,
      title: "Economic Development",
      description: "Promoting economic empowerment and business opportunities",
      highlights: ["Small business support", "Job training", "Financial literacy"],
      color: "bg-coral-red",
      link: "/get-involved"
    },
    {
      icon: Users,
      title: "Youth Engagement",
      description: "Empowering the next generation of civil rights leaders",
      highlights: ["Leadership development", "Mentorship programs", "College prep"],
      color: "bg-coastal-teal",
      link: "/get-involved"
    }
  ];

  return (
    <section id="programs" className="py-20 bg-light-sand coastal-texture">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-atlantic-blue mb-6">
            What We Do
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Our comprehensive programs address the key areas where civil rights advocacy makes the greatest impact in our community
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((program, index) => (
            <div key={index} className="group bg-soft-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              {/* Icon */}
              <div className={`w-16 h-16 ${program.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <program.icon className="text-soft-white w-8 h-8" />
              </div>
              
              {/* Content */}
              <h3 className="text-xl font-bold text-atlantic-blue mb-4 text-center">
                {program.title}
              </h3>
              <p className="text-gray-600 mb-6 text-center leading-relaxed">
                {program.description}
              </p>
              
              {/* Highlights */}
              <ul className="space-y-2 mb-6">
                {program.highlights.map((highlight, highlightIndex) => (
                  <li key={highlightIndex} className="flex items-center text-sm text-gray-600">
                    <div className="w-2 h-2 bg-golden-sun rounded-full mr-3 flex-shrink-0"></div>
                    {highlight}
                  </li>
                ))}
              </ul>
              
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-ocean-wave rounded-3xl p-12">
            <h3 className="text-3xl font-bold text-soft-white mb-6">
              Ready to Make a Difference?
            </h3>
            <p className="text-lg text-light-sand mb-8 max-w-2xl mx-auto">
              Join us in our mission to advance civil rights and create positive change in Saint Lucie County. 
              Every voice matters, every action counts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/get-involved">
                <button className="bg-golden-sun text-atlantic-blue px-8 py-4 rounded-xl font-bold hover:bg-yellow-300 transition-all duration-300 transform hover:scale-105">
                  Join Our Team
                </button>
              </Link>
              <Link href="/events">
                <button className="border-2 border-golden-sun text-golden-sun px-8 py-4 rounded-xl font-bold hover:bg-golden-sun hover:text-atlantic-blue transition-all duration-300 transform hover:scale-105">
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