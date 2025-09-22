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
    <section id="about" className="py-20 bg-light-sand coastal-texture">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Leadership Quote */}
          <div className="relative">
            <div className="bg-soft-white p-8 rounded-2xl shadow-lg">
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-golden-sun rounded-full flex items-center justify-center">
                <span className="text-3xl">"</span>
              </div>
              <blockquote className="text-xl text-gray-700 italic mb-6 leading-relaxed">
                "The NAACP remains committed to ensuring that the promise of America is fulfilled for all citizens, regardless of race, color, or creed."
              </blockquote>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-coastal-teal rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-lg">SLC</span>
                </div>
                <div>
                  <p className="font-semibold text-atlantic-blue">Branch Leadership</p>
                  <p className="text-gray-600 text-sm">NAACP Saint Lucie County</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - About Content */}
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-atlantic-blue mb-6">About the NAACP</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Founded in 1909, the NAACP is America's oldest and largest civil rights organization.
              Our Saint Lucie County branch carries forward this legacy of fighting for justice,
              equality, and opportunity for all.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              From the shores of the Treasure Coast to the halls of government, we work to ensure
              that every person has access to the American Dream through education, advocacy,
              and community engagement.
            </p>
            
            <div className="pt-6">
              <Link href="/history">
                <button className="bg-coastal-teal text-white px-8 py-3 rounded-xl font-semibold hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105">
                  Learn Our History
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20">
          <div className="grid md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center bg-soft-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-ocean-wave rounded-full flex items-center justify-center mx-auto mb-6">
                  <stat.icon className="text-soft-white w-8 h-8" />
                </div>
                <div className="text-3xl font-bold text-atlantic-blue mb-2">{stat.number}</div>
                <div className="text-lg font-semibold text-coastal-teal mb-2">{stat.label}</div>
                <p className="text-gray-600">{stat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
