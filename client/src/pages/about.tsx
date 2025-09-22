import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import {
  Users, Shield, GraduationCap, Heart, DollarSign, Building, Vote, Scale, Church, UserCheck,
  Megaphone, Briefcase, Hammer, FileText, UserPlus, Crown, Baby
} from "lucide-react";

export default function About() {
  // Complete list of NAACP Standing Committees with icons
  // Only committees with chairs will display until Sanity CMS integration
  const allStandingCommittees = [
    {
      name: "Armed Forces/Veterans Affairs",
      chair: "Wesley Sands",
      icon: Shield,
      description: "Supporting veterans and active military personnel in our community with advocacy and resources.",
      isActive: true
    },
    {
      name: "Communication / Press Publicity",
      chair: null, // Will be populated from Sanity CMS
      icon: Megaphone,
      description: "Managing public relations, media outreach, and communication strategies for the chapter.",
      isActive: false
    },
    {
      name: "Community Coordination",
      chair: "Pastor Pinkie Hendley",
      icon: Users,
      description: "Building partnerships and coordinating community initiatives for maximum impact.",
      isActive: true
    },
    {
      name: "Economic Development",
      chair: "Pastor Pinkie Hendley",
      icon: Building,
      description: "Promoting economic opportunities and business development in underserved communities.",
      isActive: true
    },
    {
      name: "Education",
      chair: "Delores Johnson",
      icon: GraduationCap,
      description: "Advocating for quality education and equal educational opportunities for all students.",
      isActive: true
    },
    {
      name: "Finance",
      chair: null, // Will be populated from Sanity CMS
      icon: Briefcase,
      description: "Overseeing financial planning, budgeting, and fiscal responsibility for the chapter.",
      isActive: false
    },
    {
      name: "Freedom Fund",
      chair: "Felicia Forbes",
      icon: DollarSign,
      description: "Raising funds to support NAACP programs and civil rights initiatives.",
      isActive: true
    },
    {
      name: "Health",
      chair: "Delores Johnson",
      icon: Heart,
      description: "Addressing health disparities and promoting wellness in our community.",
      isActive: true
    },
    {
      name: "Labor & Industry",
      chair: null, // Will be populated from Sanity CMS
      icon: Hammer,
      description: "Advocating for fair labor practices and workers' rights in various industries.",
      isActive: false
    },
    {
      name: "Legal Redress",
      chair: null, // Will be populated from Sanity CMS
      icon: FileText,
      description: "Providing legal advocacy and support for civil rights violations and discrimination cases.",
      isActive: false
    },
    {
      name: "Membership",
      chair: null, // Will be populated from Sanity CMS
      icon: UserPlus,
      description: "Recruiting new members and maintaining engagement with current membership base.",
      isActive: false
    },
    {
      name: "Political Action",
      chair: "Kim Johnson",
      icon: Vote,
      description: "Organizing voter registration drives and promoting civic engagement.",
      isActive: true
    },
    {
      name: "Prison Branch Support",
      chair: "Vicky Sands",
      icon: Scale,
      description: "Supporting incarcerated individuals and advocating for criminal justice reform.",
      isActive: true
    },
    {
      name: "Religious Affairs",
      chair: "Ruben Mitchell",
      icon: Church,
      description: "Building bridges with faith communities to advance civil rights.",
      isActive: true
    },
    {
      name: "W.I.N (Women in the NAACP)",
      chair: null, // Will be populated from Sanity CMS
      icon: Crown,
      description: "Empowering women through leadership development and advocacy initiatives.",
      isActive: false
    },
    {
      name: "Young Adult",
      chair: "Gregory Jones",
      icon: UserCheck,
      description: "Engaging young adults in civil rights advocacy and leadership development.",
      isActive: true
    },
    {
      name: "Youth",
      chair: null, // Will be populated from Sanity CMS
      icon: Baby,
      description: "Developing leadership skills and civil rights awareness among youth members.",
      isActive: false
    }
  ];

  // Filter to show only active committees (with chairs) for current display
  const standingCommittees = allStandingCommittees.filter(committee => committee.isActive);

  const leadershipStats = [
    {
      number: "10",
      label: "Active Committees",
      description: "Working for our community"
    },
    {
      number: "58+",
      label: "Years of Service",
      description: "In Saint Lucie County"
    },
    {
      number: "100+",
      label: "Local Members",
      description: "United in our mission"
    }
  ];

  const leadershipTeam = [
    {
      position: "President",
      name: "LaShawn Floyd-Bell",
      tenure: "Since 2024",
      email: "president@naacpslc.org",
      initials: "LFB",
      description: "Provides overall leadership and represents the chapter in all official capacities."
    },
    {
      position: "1st Vice President",
      name: "Wesley A Sands Jr.",
      email: "vicepresident@naacpslc.org",
      initials: "WAS",
      description: "Assists the president and leads initiatives in their absence."
    },
    {
      position: "2nd Vice President",
      name: "Ruben Mitchell",
      email: "vicepresident2@naacpslc.org",
      initials: "RM",
      description: "Supports executive leadership and coordinates special projects."
    },
    {
      position: "Secretary",
      name: "Fatrina Hammond",
      email: "secretary@naacpslc.org",
      initials: "FH",
      description: "Maintains official records and manages chapter communications."
    },
    {
      position: "Treasurer",
      name: "Shervonn Kellogg",
      email: "treasurer@naacpslc.org",
      initials: "SK",
      description: "Oversees financial operations and manages chapter funds."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-atlantic-blue text-soft-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">About Our Chapter</h1>
            <p className="text-xl md:text-2xl text-golden-sun max-w-3xl mx-auto">
              NAACP Saint Lucie County Branch - Leading the fight for civil rights along the Treasure Coast
            </p>
          </div>
        </div>
      </section>

      {/* Chapter Overview */}
      <section className="py-20 bg-light-sand coastal-texture">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-atlantic-blue mb-6">Our Mission in Saint Lucie County</h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Since 1965, the NAACP Saint Lucie County Branch has been the premier organization working to ensure the political, 
                educational, social, and economic equality of all persons in our community. We are part of the nation's oldest 
                and largest civil rights organization.
              </p>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Our branch serves Fort Pierce, Port St. Lucie, and the greater Saint Lucie County area, addressing local civil 
                rights issues while supporting the national NAACP mission. Through our Standing Committees, we tackle everything 
                from voter registration to education advocacy, veteran support to criminal justice reform.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                We work tirelessly to eliminate racial prejudice and remove all barriers of racial discrimination through 
                democratic processes, while building bridges across communities along the beautiful Treasure Coast.
              </p>
            </div>
            <div className="bg-soft-white p-8 rounded-2xl shadow-xl">
              <h3 className="text-2xl font-bold text-atlantic-blue mb-6 text-center">Our Impact</h3>
              <div className="space-y-6">
                {leadershipStats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold text-coastal-teal mb-2">{stat.number}</div>
                    <div className="text-lg font-semibold text-atlantic-blue mb-1">{stat.label}</div>
                    <div className="text-gray-600">{stat.description}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-ocean-wave text-soft-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-6">Our Core Values</h2>
            <p className="text-lg text-golden-sun max-w-3xl mx-auto">
              These principles guide everything we do as we work toward equality and justice in Saint Lucie County
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-golden-sun rounded-full flex items-center justify-center mx-auto mb-4">
                <Scale className="text-atlantic-blue w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Justice</h3>
              <p className="text-light-sand">Fighting for equal treatment under the law for all people</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-golden-sun rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-atlantic-blue w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Unity</h3>
              <p className="text-light-sand">Building bridges across communities and backgrounds</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-golden-sun rounded-full flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="text-atlantic-blue w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Education</h3>
              <p className="text-light-sand">Promoting knowledge and awareness of civil rights</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-golden-sun rounded-full flex items-center justify-center mx-auto mb-4">
                <Vote className="text-atlantic-blue w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Empowerment</h3>
              <p className="text-light-sand">Encouraging civic participation and community leadership</p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-soft-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-atlantic-blue mb-6">Our Leadership Team</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Meet the dedicated leaders who guide our chapter's mission and ensure we remain effective advocates for civil rights in Saint Lucie County.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {leadershipTeam.map((leader, index) => (
              <div key={index} className="bg-light-sand rounded-2xl p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-20 h-20 bg-ocean-wave rounded-full flex items-center justify-center mx-auto mb-6 text-golden-sun text-lg font-bold">
                  {leader.initials}
                </div>
                
                <h3 className="text-xl font-bold text-atlantic-blue mb-2 text-center">{leader.position}</h3>
                
                <div className="text-center mb-4">
                  <span className="text-lg font-medium text-coastal-teal">
                    {leader.name}
                  </span>
                  {leader.tenure && (
                    <div className="text-sm text-gray-600 mt-1">
                      {leader.tenure}
                    </div>
                  )}
                </div>
                
                <p className="text-gray-600 text-center leading-relaxed mb-4">{leader.description}</p>
                
                <div className="text-center">
                  <a
                    href={`mailto:${leader.email}`}
                    className="text-sm text-atlantic-blue hover:text-coastal-teal transition-colors underline"
                  >
                    {leader.email}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Standing Committees */}
      <section className="py-20 bg-light-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-atlantic-blue mb-6">Our Standing Committees</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our dedicated committees work year-round to address critical issues affecting our community. 
              Each committee is led by committed volunteers who bring expertise and passion to their work.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {standingCommittees.map((committee, index) => (
              <div key={index} className="bg-light-sand rounded-2xl p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-coastal-gradient rounded-full flex items-center justify-center mx-auto mb-6">
                  <committee.icon className="text-soft-white w-8 h-8" />
                </div>
                
                <h3 className="text-xl font-bold text-atlantic-blue mb-3 text-center">{committee.name}</h3>
                
                <div className="text-center mb-4">
                  <span className="text-sm font-medium text-atlantic-blue bg-golden-sun px-3 py-1 rounded-full">
                    Chair: {committee.chair}
                  </span>
                </div>
                
                <p className="text-gray-600 text-center leading-relaxed">{committee.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}