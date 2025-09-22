import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { ExternalLink, Users, Heart, Scale, GraduationCap } from "lucide-react";

export default function RelatedOrganizations() {
  const organizations = [
    {
      category: "Civil Rights Organizations",
      icon: Scale,
      groups: [
        {
          name: "NAACP National",
          description: "Our national organization, the oldest and largest civil rights organization in the United States.",
          website: "https://naacp.org",
          focus: "Civil rights advocacy, legal defense, and political empowerment"
        },
        {
          name: "ACLU of Florida",
          description: "Defending individual rights and liberties guaranteed by the Constitution and laws of the United States.",
          website: "https://www.aclufl.org",
          focus: "Constitutional rights, criminal justice reform, and voting rights"
        },
        {
          name: "Southern Poverty Law Center",
          description: "Fighting hate and bigotry and seeking justice for the most vulnerable members of our society.",
          website: "https://www.splcenter.org",
          focus: "Hate group monitoring, legal advocacy, and education"
        }
      ]
    },
    {
      category: "Educational Organizations",
      icon: GraduationCap,
      groups: [
        {
          name: "United Negro College Fund",
          description: "Providing scholarships and support to students attending historically black colleges and universities.",
          website: "https://uncf.org",
          focus: "Higher education scholarships and student support"
        },
        {
          name: "National Urban League",
          description: "Empowering communities and changing lives through economic empowerment, education, and civil rights.",
          website: "https://nul.org",
          focus: "Education, economic development, and civil rights"
        },
        {
          name: "Children's Defense Fund",
          description: "Ensuring every child a healthy start, a head start, a fair start, a safe start, and a moral start in life.",
          website: "https://www.childrensdefense.org",
          focus: "Child advocacy, education, and poverty alleviation"
        }
      ]
    },
    {
      category: "Community Organizations",
      icon: Users,
      groups: [
        {
          name: "Saint Lucie County Community Development",
          description: "Local government department focused on community improvement and development programs.",
          website: "https://www.stlucieco.gov",
          focus: "Community development, housing assistance, and local services"
        },
        {
          name: "United Way of St. Lucie County",
          description: "Building stronger communities by bringing people and resources together to fight for the common good.",
          website: "https://www.unitedwaystlucie.org",
          focus: "Community support, health, education, and financial stability"
        },
        {
          name: "Treasure Coast Community Health",
          description: "Providing comprehensive healthcare services to underserved populations in our community.",
          website: "https://www.tchchealth.org",
          focus: "Healthcare access, preventive care, and community health"
        }
      ]
    },
    {
      category: "Advocacy & Social Justice",
      icon: Heart,
      groups: [
        {
          name: "Florida Rights Restoration Coalition",
          description: "Working to restore voting rights and civic participation for formerly incarcerated individuals.",
          website: "https://floridarrc.com",
          focus: "Voting rights restoration and criminal justice reform"
        },
        {
          name: "NAACP Legal Defense Fund",
          description: "America's premier legal organization fighting for racial justice through litigation, advocacy, and public education.",
          website: "https://www.naacpldf.org",
          focus: "Legal advocacy, litigation, and policy reform"
        },
        {
          name: "League of Women Voters of Florida",
          description: "Encouraging informed and active participation in government and influencing public policy through education and advocacy.",
          website: "https://www.lwvfl.org",
          focus: "Voter education, election integrity, and civic engagement"
        }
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Related Organizations</h1>
            <p className="text-xl md:text-2xl text-golden-sun max-w-3xl mx-auto">
              Partner organizations working together for civil rights, social justice, and community empowerment
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-light-sand coastal-texture">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-atlantic-blue mb-6">Our Network of Partners</h2>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              The fight for civil rights and social justice requires collaboration. We work closely with these organizations
              to amplify our impact and create meaningful change in our community and beyond. Together, we're stronger.
            </p>
          </div>
        </div>
      </section>

      {/* Organizations by Category */}
      {organizations.map((category, categoryIndex) => (
        <section key={categoryIndex} className={`py-20 ${categoryIndex % 2 === 0 ? 'bg-soft-white' : 'bg-light-sand'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="w-16 h-16 bg-golden-sun rounded-full flex items-center justify-center mx-auto mb-6">
                <category.icon className="text-atlantic-blue w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold text-atlantic-blue mb-4">{category.category}</h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {category.groups.map((org, orgIndex) => (
                <div key={orgIndex} className="bg-soft-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  <h3 className="text-xl font-semibold text-atlantic-blue mb-3">{org.name}</h3>
                  <p className="text-gray-600 mb-4">{org.description}</p>
                  <div className="mb-4">
                    <span className="text-sm font-medium text-coastal-teal">Focus Areas:</span>
                    <p className="text-sm text-gray-600 mt-1">{org.focus}</p>
                  </div>
                  <a
                    href={org.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-atlantic-blue hover:text-coastal-teal transition-colors"
                  >
                    Visit Website
                    <ExternalLink className="ml-2 w-4 h-4" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Partnership CTA */}
      <section className="py-20 bg-ocean-wave text-soft-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Join Our Network</h2>
          <p className="text-xl text-golden-sun mb-8 max-w-3xl mx-auto">
            Are you part of an organization that shares our commitment to civil rights and social justice?
            We welcome partnerships and collaborations that strengthen our collective impact.
          </p>
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <a
              href="#contact"
              className="bg-golden-sun text-atlantic-blue px-8 py-3 rounded-xl font-semibold hover:bg-yellow-300 transition-colors inline-block"
            >
              Contact Us About Partnerships
            </a>
            <a
              href="#membership"
              className="border-2 border-golden-sun text-golden-sun px-8 py-3 rounded-xl font-semibold hover:bg-golden-sun hover:text-atlantic-blue transition-colors inline-block"
            >
              Learn About Membership
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}