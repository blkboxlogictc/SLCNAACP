import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Clock, Users, Award, BookOpen, Crown } from "lucide-react";

export default function History() {
  const milestones = [
    {
      year: "1965",
      title: "Chapter Founded",
      description: "NAACP Saint Lucie County Branch established to serve the local community's civil rights needs."
    },
    {
      year: "1970s",
      title: "School Integration Advocacy",
      description: "Actively supported the integration of Saint Lucie County schools and equal educational opportunities."
    },
    {
      year: "1980s",
      title: "Voter Registration Drives",
      description: "Launched comprehensive voter registration campaigns to increase civic participation in the community."
    },
    {
      year: "1990s",
      title: "Community Outreach Expansion",
      description: "Expanded programs to include youth mentorship, job training, and community development initiatives."
    },
    {
      year: "2000s",
      title: "Digital Age Advocacy",
      description: "Embraced technology to reach broader audiences and organize more effective advocacy campaigns."
    },
    {
      year: "2020s",
      title: "Modern Civil Rights",
      description: "Continues fighting for voting rights, criminal justice reform, and economic equality in the digital age."
    }
  ];

  const achievements = [
    {
      icon: Users,
      title: "Community Mobilization",
      description: "Successfully organized thousands of community members for various civil rights initiatives."
    },
    {
      icon: Award,
      title: "Legal Victories",
      description: "Supported landmark cases that advanced civil rights and equality in Saint Lucie County."
    },
    {
      icon: BookOpen,
      title: "Educational Impact",
      description: "Helped establish scholarship programs and educational initiatives serving hundreds of students."
    }
  ];

  const pastPresidents = [
    {
      name: "LaShawn Floyd-Bell",
      tenure: "2024 - Present",
      achievements: "Current president leading the chapter into a new era of digital advocacy and community engagement."
    },
    {
      name: "Dr. Robert Johnson",
      tenure: "2018 - 2023",
      achievements: "Expanded youth programs and led successful voter registration initiatives during critical election cycles."
    },
    {
      name: "Rev. Patricia Williams",
      tenure: "2012 - 2017",
      achievements: "Strengthened community partnerships and established the annual scholarship program."
    },
    {
      name: "Mr. Charles Washington",
      tenure: "2008 - 2011",
      achievements: "Led the chapter's transition to digital organizing and social media advocacy."
    },
    {
      name: "Ms. Dorothy Thompson",
      tenure: "2002 - 2007",
      achievements: "Pioneered the chapter's educational outreach programs in local schools."
    },
    {
      name: "Rev. Michael Davis",
      tenure: "1995 - 2001",
      achievements: "Expanded the chapter's legal advocacy work and community organizing efforts."
    },
    {
      name: "Dr. Sarah Brown",
      tenure: "1988 - 1994",
      achievements: "Led major voter registration drives that significantly increased civic participation."
    },
    {
      name: "Mr. James Wilson",
      tenure: "1980 - 1987",
      achievements: "Established key community partnerships and advocacy programs."
    },
    {
      name: "Mrs. Rosa Martinez",
      tenure: "1972 - 1979",
      achievements: "Championed school integration efforts and educational equality initiatives."
    },
    {
      name: "Rev. William Jackson",
      tenure: "1965 - 1971",
      achievements: "Founding president who established the chapter and its core mission in Saint Lucie County."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-atlantic-blue text-soft-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Our History</h1>
            <p className="text-xl md:text-2xl text-golden-sun max-w-3xl mx-auto">
              Nearly six decades of fighting for civil rights and social justice in Saint Lucie County
            </p>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-light-sand coastal-texture">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-atlantic-blue mb-6">Our Journey Through Time</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From our founding in 1965 to today, we've been at the forefront of civil rights advocacy
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-golden-sun hidden md:block"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className="flex-1 md:w-1/2">
                    <div className={`bg-soft-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                      <div className="flex items-center mb-4">
                        <Clock className="text-golden-sun w-6 h-6 mr-3" />
                        <span className="text-2xl font-bold text-atlantic-blue">{milestone.year}</span>
                      </div>
                      <h3 className="text-xl font-semibold text-atlantic-blue mb-3">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                  
                  {/* Timeline Dot */}
                  <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-golden-sun rounded-full border-4 border-soft-white shadow-lg"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Past Presidents Section */}
      <section className="py-20 bg-soft-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-atlantic-blue mb-6">Past Presidents</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Honoring the leaders who have guided our chapter through nearly six decades of civil rights advocacy
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pastPresidents.map((president, index) => (
              <div key={index} className="bg-light-sand rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-golden-sun rounded-full flex items-center justify-center mx-auto mb-6">
                  <Crown className="text-atlantic-blue w-8 h-8" />
                </div>
                
                <div className="text-center mb-4">
                  <h3 className="text-xl font-bold text-atlantic-blue mb-2">{president.name}</h3>
                  <span className="text-sm font-medium text-soft-white bg-atlantic-blue px-3 py-1 rounded-full">
                    {president.tenure}
                  </span>
                  {index === 0 && (
                    <div className="mt-2">
                      <span className="text-xs bg-golden-sun text-atlantic-blue px-2 py-1 rounded-full font-semibold">
                        Current
                      </span>
                    </div>
                  )}
                </div>
                
                <p className="text-gray-600 text-center leading-relaxed text-sm">{president.achievements}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}