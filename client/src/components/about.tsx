import { Scale, GraduationCap, TrendingUp, Heart, Check } from "lucide-react";

export default function About() {
  const focusAreas = [
    {
      icon: Scale,
      title: "Civil Rights",
      description: "Fighting the adverse effects of discrimination and ensuring equal treatment under the law for all citizens."
    },
    {
      icon: GraduationCap,
      title: "Education", 
      description: "Dedicated to eliminating racial inequities in education and ensuring quality learning opportunities for all students."
    },
    {
      icon: TrendingUp,
      title: "Economics",
      description: "Ensuring every person has equal opportunity to achieve economic success and prosperity in our community."
    },
    {
      icon: Heart,
      title: "Health",
      description: "Committed to ending racial health disparities and promoting healthcare equality in Saint Lucie County."
    }
  ];

  const missionPoints = [
    "Ensure political, educational, social, and economic equality of all citizens",
    "Achieve equality of rights and eliminate racial prejudice", 
    "Remove barriers of racial discrimination through democratic processes"
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-naacp-navy mb-6">About NAACP Saint Lucie County</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Fighting for civil rights and social justice in our community since our founding
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Community gathering and civil rights meeting" 
              className="rounded-xl shadow-lg w-full h-auto"
            />
          </div>
          
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-naacp-navy">Our History & Mission</h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              Founded in 1909, the NAACP is the nation's oldest and largest civil rights organization. Our Saint Lucie County branch continues this proud tradition, serving as a vital force for social justice in our community.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              We are dedicated to ensuring the political, educational, social, and economic equality of all citizens in Saint Lucie County. From voter registration drives to educational advocacy, we work tirelessly to eliminate racial discrimination and promote equal opportunities for all.
            </p>

            <div className="space-y-4 mt-8">
              {missionPoints.map((point, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="bg-naacp-gold w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="text-naacp-navy w-4 h-4" />
                  </div>
                  <p className="text-gray-700">{point}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20">
          <h3 className="text-3xl font-bold text-naacp-navy text-center mb-12">We Are on the Front Line</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {focusAreas.map((area, index) => (
              <div key={index} className="text-center bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-naacp-gold rounded-full flex items-center justify-center mx-auto mb-6">
                  <area.icon className="text-naacp-navy w-8 h-8" />
                </div>
                <h4 className="text-xl font-semibold text-naacp-navy mb-4">{area.title}</h4>
                <p className="text-gray-600">{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
