import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Heart, Scale, Leaf, Vote, Gavel, DollarSign, GraduationCap } from "lucide-react";

export default function KnowTheIssues() {
  const issues = [
    {
      id: "health",
      title: "Health and Well Being",
      subtitle: "An inclusive culture of health and equitable social health system",
      icon: Heart,
      description: [
        "The mission of the NAACP is to ensure equal political, educational, social, and economic rights for all persons and to eliminate race-based discrimination. This mission includes a focus on the right of African Americans and other people of color to have optimal health outcomes and access to timely, quality, affordable health care.",
        "African Americans continue to have the highest incidence, prevalence and mortality rates from chronic diseases like cardiovascular disease, diabetes and obesity, and issues like HIV/AIDS continue to overwhelm the Black community more so than any other racial or ethnic group.",
        "The NAACP is committed to eliminating the racial and ethnic inequities that exist within our healthcare system that undermine communities of color their life opportunities and their ability to contribute fully to the common good. Everyone will have equal access to affordable, high-quality health care, and racially disparate health outcomes will end."
      ]
    },
    {
      id: "race-justice",
      title: "Race & Justice",
      subtitle: "Racial equity and justice through discourse and policy change",
      icon: Scale,
      description: [
        "The NAACP, along with our half-million adult and youth members throughout the United States, are frontline advocates committed to raising awareness for political, educational, social and economic equality of minority group citizens in the electoral process.",
        "Every American will have free, open, equal, and protected access to the vote and fair representation at all levels of the political process. By protecting democracy, enhancing equity, and increasing democratic participation and civic engagement, African Americans will be proportionally elected to political office.",
        "With approximately 2,000 adult branches, youth councils, and college chapters in 49 states, 5 countries and the District of Columbia, the NAACP is actively engaged in increasing the African American responsiveness of citizens to be fully engaged in the democratic process."
      ]
    },
    {
      id: "environmental",
      title: "Environmental Climate Justice",
      subtitle: "An environmental, social, and economic revolution",
      icon: Leaf,
      description: [
        "Toxic facilities, like coal-fired power plants and incinerators, emit mercury, arsenic, lead, and other contaminants into the water, food, and lungs of communities. Many of these same facilities also emit carbon dioxide and methane — the No. 1 and No. 2 drivers of climate change.",
        "But not all people are equally impacted. Race — even more than class — is the number one indicator for the placement of toxic facilities in this country hit by climate change."
      ]
    },
    {
      id: "civic-engagement",
      title: "Civic Engagement",
      subtitle: "Protect and enhance voting rights and fair representation",
      icon: Vote,
      description: [
        "The NAACP, along with our half-million adult and youth members throughout the United States, are frontline advocates committed to raising awareness for political, educational, social and economic equality of minority group citizens in the electoral process.",
        "Every American will have free, open, equal, and protected access to the vote and fair representation at all levels of the political process. By protecting democracy, enhancing equity, and increasing democratic participation and civic engagement, African Americans will be proportionally elected to political office.",
        "With approximately 2,000 adult branches, youth councils, and college chapters in 49 states, 5 countries and the District of Columbia, the NAACP is actively engaged in increasing the African American responsiveness of citizens to be fully engaged in the democratic process."
      ]
    },
    {
      id: "criminal-justice",
      title: "Criminal Justice",
      subtitle: "Equitable dispensation of justice for all",
      icon: Gavel,
      description: [
        "The NAACP advocates for smarter, results-based criminal justice policies to keep our communities safe, including treatment for addiction and mental health problems, judicial discretion in sentencing, and an end to racial disparities at all levels of the system.",
        "Disproportionate incarceration, racially motivated policing strategies, and racially biased, discriminatory, and mandatory minimum sentencing will end. Incarceration will be greatly reduced, and communities will be safer.",
        "The United States is home to the world's largest prison population. As \"tough on crime\" laws have put an unprecedented number of non-violent offenders behind bars in recent years, our neighborhoods feel no more secure.",
        "We pursue police accountability on their treatment of African American citizens, provide legal rights seminars for the formerly incarcerated, and creating a more diverse law enforcement project-training recruits to take law enforcement tests monitoring police body camera implication in law enforcement agencies."
      ]
    },
    {
      id: "economic-development",
      title: "Economic Development",
      subtitle: "A chance to live the American Dream for all",
      icon: DollarSign,
      description: [
        "Every person will have equal opportunity to achieve economic success, sustainability, and financial security. The NAACP Economic Department recognizes the importance of the economy and economic issues in advancing an equal opportunity society and aims to address the challenging economic realities facing our country including poverty, lack of jobs and disproportionate high unemployment, lack of affordable housing, foreclosures, etc.",
        "The NAACP Economic Department's work enhances the capacity of African Americans and other underserved groups through financial economic education; individual and community asset building initiatives; diversity and inclusion in business hiring, career advancement and procurement; and monitoring financial banking practices."
      ],
      goals: [
        "Empowering local communities with the necessary education, resources and partnerships to develop sustainable economic models that advance diversity and equity.",
        "Ensuring that government and industry are knowledgeable, and committed to bridging racial inequality particularly as it relates to employment, wealth, lending and business ownership.",
        "Growing a movement of concerned citizens and organization who work together to produce an inclusive and strong middle class economy for the 21st century."
      ]
    },
    {
      id: "education",
      title: "Education",
      subtitle: "A free, high-quality, public education for all",
      icon: GraduationCap,
      description: [
        "The NAACP works to ensure that every disadvantaged student and student of color graduates ready for college or a career by ensuring access to great teaching, fair discipline, equitable resources and challenging curriculum.",
        "We are dedicated to eliminating the severe racial inequities that continue to plague our education system. Our ultimate goal is that every student of color receives a quality public education that prepares him or her to be a contributing member of a democracy."
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-atlantic-blue text-soft-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Know the Issues</h1>
            <p className="text-xl md:text-2xl text-golden-sun max-w-3xl mx-auto">
              Understanding the key civil rights issues that drive our advocacy and community work
            </p>
          </div>
        </div>
      </section>

      {/* Issues Overview */}
      <section className="py-16 bg-light-sand coastal-texture">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-atlantic-blue mb-6">Our Focus Areas</h2>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              The NAACP addresses critical issues affecting communities of color through targeted advocacy, 
              policy reform, and community organizing. Learn about our key focus areas and how they impact our community.
            </p>
          </div>
        </div>
      </section>

      {/* Issues Sections */}
      <div className="space-y-0">
        {issues.map((issue, index) => (
          <section 
            key={issue.id} 
            className={`py-20 ${index % 2 === 0 ? 'bg-soft-white' : 'bg-light-sand'}`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-3">
                  <div className="sticky top-32">
                    <div className="w-16 h-16 bg-atlantic-blue rounded-full flex items-center justify-center mb-6">
                      <issue.icon className="text-golden-sun w-8 h-8" />
                    </div>
                    <h2 className="text-3xl font-bold text-atlantic-blue mb-3">{issue.title}</h2>
                    <p className="text-lg text-coastal-teal font-medium">{issue.subtitle}</p>
                  </div>
                </div>
                
                <div className="lg:col-span-9">
                  <div className="space-y-6">
                    {issue.description.map((paragraph, pIndex) => (
                      <p key={pIndex} className="text-gray-700 leading-relaxed text-lg">
                        {paragraph}
                      </p>
                    ))}
                    
                    {issue.goals && (
                      <div className="mt-8">
                        <h3 className="text-xl font-semibold text-atlantic-blue mb-4">Goals of the Economic Department:</h3>
                        <ul className="space-y-3">
                          {issue.goals.map((goal, gIndex) => (
                            <li key={gIndex} className="flex items-start">
                              <div className="w-2 h-2 bg-golden-sun rounded-full mt-3 mr-4 flex-shrink-0"></div>
                              <span className="text-gray-700 leading-relaxed">{goal}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Call to Action */}
      <section className="py-20 bg-ocean-wave text-soft-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Get Involved in These Issues</h2>
          <p className="text-xl text-golden-sun mb-8 max-w-3xl mx-auto">
            Ready to take action on these critical civil rights issues? Join our committees, 
            attend our events, or contact our leadership to learn how you can make a difference.
          </p>
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <a
              href="/get-involved"
              className="bg-golden-sun text-atlantic-blue px-8 py-3 rounded-xl font-semibold hover:bg-yellow-300 transition-colors inline-block"
            >
              Get Involved
            </a>
            <a
              href="/contact"
              className="border-2 border-golden-sun text-golden-sun px-8 py-3 rounded-xl font-semibold hover:bg-golden-sun hover:text-atlantic-blue transition-colors inline-block"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}