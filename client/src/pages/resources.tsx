import { useState } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { ChevronDown, Download, ExternalLink, FileText, Video, Scale, Users, GraduationCap, Heart, Building } from "lucide-react";

export default function Resources() {
  const [expandedTopic, setExpandedTopic] = useState<string | null>(null);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const toggleTopic = (topicId: string) => {
    setExpandedTopic(expandedTopic === topicId ? null : topicId);
    setExpandedCategory(null); // Close categories when switching topics
  };

  const toggleCategory = (categoryId: string) => {
    setExpandedCategory(expandedCategory === categoryId ? null : categoryId);
  };

  const getResourceIcon = (type: string) => {
    switch (type) {
      case "PDF":
        return FileText;
      case "Video":
        return Video;
      case "Document":
        return FileText;
      case "External":
        return ExternalLink;
      default:
        return FileText;
    }
  };

  const resourceTopics = [
    {
      id: "civil-rights",
      title: "Civil Rights Education",
      icon: Scale,
      description: "Educational materials and organizations focused on civil rights history, laws, and current issues",
      categories: {
        organizations: [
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
        ],
        materials: [
          {
            type: "PDF",
            title: "Know Your Rights: A Citizen's Guide",
            description: "Comprehensive guide to understanding your constitutional rights",
            downloadUrl: "https://www.justice.gov/sites/default/files/usao-mn/legacy/2011/09/16/MN%20Civil%20Rights%20FINAL.pdf",
            size: "2.7 MB"
          },
          {
            type: "Video",
            title: "Civil Rights Timeline",
            description: "Interactive timeline of major civil rights milestones",
            externalUrl: "https://youtu.be/2NFZN9VPOLQ?si=W37sUw_pgqUabAe1",
            duration: "50 min"
          },
          {
            type: "Website",
            title: "Voting Rights Guide",
            description: "Everything you need to know about voting rights and registration",
            downloadUrl: "https://www.aclu.org/know-your-rights/voting-rights",
            size: "0.5 MB"
          }
        ]
      }
    },
    {
      id: "community-organizing",
      title: "Community Organizing",
      icon: Users,
      description: "Tools, guides, and partner organizations for effective community organizing and engagement",
      categories: {
        organizations: [
          {
            name: "Saint Lucie County Community Development",
            description: "Local government department focused on community improvement and development programs.",
            website: "https://www.stlucieco.gov/departments-and-services/planning-and-development-services/economic-development",
            focus: "Community development, housing assistance, and local services"
          },
          {
            name: "United Way of St. Lucie County",
            description: "Building stronger communities by bringing people and resources together to fight for the common good.",
            website: "https://uwslo.org/",
            focus: "Community support, health, education, and financial stability"
          },
          {
            name: "Treasure Coast Community Health",
            description: "Providing comprehensive healthcare services to underserved populations in our community.",
            website: "https://www.tcchinc.org/",
            focus: "Healthcare access, preventive care, and community health"
          }
        ],
        materials: [
          {
            type: "External",
            title: "Community Organizing Guides",
            description: "Step-by-step guides to organizing your community for change",
            downloadUrl: "https://activisthandbook.org/organising/models?gad_source=1&gad_campaignid=20760066479&gbraid=0AAAAAojphQTqpqo5GMSPZZnWQkSQScxN5&gclid=Cj0KCQjw_rPGBhCbARIsABjq9ceK9EPFlKG3X-2b6DLTf7mgiTFDEYvd39AaxyX-cxMJwetsVpD9rCUaAuwWEALw_wcB",
            size: "12 min read"
          },
          {
            type: "PDF",
            title: "Organizing Handbook",
            description: "Directions for planning effective movements",
            downloadUrl: "https://commonslibrary.org/wp-content/uploads/Organizers_Handbook.pdf",
            size: "1.5 MB"
          },
          {
            type: "PDF",
            title: "Advocacy Toolkit",
            description: "Tools for effective advocacy and policy change",
            downloadUrl: "https://naacp.org/resources/legislative-advocacy-toolkit",
            size: "2.1 MB"
          }
        ]
      }
    },
    {
      id: "legal-resources",
      title: "Legal Resources",
      icon: Scale,
      description: "Legal information, organizations, and resources for understanding your rights",
      categories: {
        organizations: [
          {
            name: "NAACP Legal Defense Fund",
            description: "America's premier legal organization fighting for racial justice through litigation, advocacy, and public education.",
            website: "https://www.naacpldf.org",
            focus: "Legal advocacy, litigation, and policy reform"
          },
          {
            name: "Funding Florida Legal Aid",
            description: "List of low cost or free legal assistance programs for low-income residents throughout Florida.",
            website: "https://fundingfla.org/florida-legal-aid-programs/",
            focus: "Civil legal aid, housing rights, and consumer protection"
          }
        ],
        materials: [
          {
            type: "PDF",
            title: "Guide to Interacting With Law Enforcement",
            description: "Learn about your rights when stopped by the police, and how to stay safe.",
            downloadUrl: "https://www.aclunc.org/sites/default/files/kyr_police_en.pdf",
            size: "148 KB"
          },
          {
            type: "External",
            title: "Catholic Charities of Palm Beach - Immigration Services",
            description: "Access to legal resources and services for immigrants",
            externalUrl: "https://www.immigrationadvocates.org/nonprofit/legaldirectory/organization.392773-Catholic_Charities_of_Palm_Beach_Immigration_Services_Stuart_Office",
            note: "External website"
          },
          {
            type: "PDF",
            title: "Housing Rights Guide",
            description: "Understanding your rights as a tenant or homeowner",
            downloadUrl: "https://www.flhousing.org/wp-content/uploads/2020/06/Affordable-Housing-Resource-Guide-FINAL-06.202033806.pdf",
            size: "2.4 MB"
          }
        ]
      }
    },
    {
      id: "educational-materials",
      title: "Educational Materials",
      icon: GraduationCap,
      description: "Educational resources and organizations for students, teachers, and families",
      categories: {
        organizations: [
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
        ],
        materials: [
          {
            type: "External",
            title: "Black History Curriculum Guide",
            description: "Comprehensive curriculum guide for teaching Black history",
            downloadUrl: "https://everfi.com/courses/k-12/online-african-american-history-curriculum/",
            size: "300 min total"
          },
          {
            type: "Video",
            title: "Youth Leadership Workshop Series",
            description: "Video series on developing leadership skills in young people",
            externalUrl: "https://youtu.be/D0KYSJtmMlU?si=6sG0qKY6O-qebmQn",
            duration: "90 min total"
          },
          {
            type: "External",
            title: "Scholarship Opportunities Guide",
            description: "List of scholarships available to students in our community",
            downloadUrl: "https://naacp.org/find-resources/scholarships-awards-internships/scholarships",
            size: "10 min read"
          }
        ]
      }
    },
    {
      id: "advocacy-social-justice",
      title: "Advocacy & Social Justice",
      icon: Heart,
      description: "Organizations and materials focused on advocacy, social justice, and policy reform",
      categories: {
        organizations: [
          {
            name: "Florida Rights Restoration Coalition",
            description: "Working to restore voting rights and civic participation for formerly incarcerated individuals.",
            website: "https://floridarrc.com",
            focus: "Voting rights restoration and criminal justice reform"
          },
          {
            name: "League of Women Voters of Saint Lucie County",
            description: "Encouraging informed and active participation in government and influencing public policy through education and advocacy.",
            website: "https://www.lwvslc.org/",
            focus: "Voter education, election integrity, and civic engagement"
          }
        ],
        materials: [
          {
            type: "PDF",
            title: "Advocacy Action Guide",
            description: "Practical guide to effective advocacy and policy influence",
            downloadUrl: "https://naacp.org/sites/default/files/documents/As%20American%20As%20Guide.pdf",
            size: "5.7 MB"
          },
          {
            type: "External",
            title: "Policy Tracker Florida",
            description: "Track current legislation affecting civil rights in Florida",
            externalUrl: "https://www.flsenate.gov",
            note: "External website"
          }
        ]
      }
    }
  ];

  const quickLinks = [
    {
      title: "NAACP National Resources",
      url: "https://www.naacp.org/resources",
      description: "Access to national NAACP educational materials and toolkits"
    },
    {
      title: "Florida Voter Information",
      url: "https://dos.fl.gov/elections/for-voters/voter-registration/",
      description: "Official Florida election and voter registration information"
    },
    {
      title: "Saint Lucie County Services",
      url: "https://www.stlucieco.gov",
      description: "Local government services and community resources"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-atlantic-blue text-soft-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Resources</h1>
            <p className="text-xl md:text-2xl text-golden-sun max-w-3xl mx-auto">
              Comprehensive collection of educational materials and similar organizations to empower your advocacy
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-light-sand coastal-texture">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-atlantic-blue mb-6">Knowledge Is Power</h2>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              Click on any topic below to explore available resources and organizations.
            </p>
          </div>
        </div>
      </section>

      {/* Collapsible Resource Topics */}
      <section className="py-20 bg-soft-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {resourceTopics.map((topic) => (
              <div key={topic.id} className="bg-light-sand rounded-2xl shadow-lg overflow-hidden">
                
                {/* Topic Header */}
                <button
                  onClick={() => toggleTopic(topic.id)}
                  className="w-full p-6 flex items-center justify-between hover:bg-opacity-80 transition-all duration-300"
                >
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-golden-sun rounded-full flex items-center justify-center mr-4">
                      <topic.icon className="text-atlantic-blue w-6 h-6" />
                    </div>
                    <div className="text-left">
                      <h3 className="text-2xl font-bold text-atlantic-blue">{topic.title}</h3>
                      <p className="text-gray-600 mt-1">{topic.description}</p>
                    </div>
                  </div>
                  <ChevronDown 
                    className={`w-6 h-6 text-atlantic-blue transition-transform duration-300 ${
                      expandedTopic === topic.id ? 'rotate-180' : ''
                    }`} 
                  />
                </button>

                {/* Topic Content */}
                {expandedTopic === topic.id && (
                  <div className="border-t border-gray-200">
                    
                    {/* Organizations Category */}
                    <div className="border-b border-gray-200">
                      <button
                        onClick={() => toggleCategory(`${topic.id}-organizations`)}
                        className="w-full p-4 flex items-center justify-between bg-soft-white hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-center">
                          <Building className="w-5 h-5 text-coastal-teal mr-3" />
                          <span className="text-lg font-semibold text-atlantic-blue">Organizations</span>
                        </div>
                        <ChevronDown 
                          className={`w-5 h-5 text-coastal-teal transition-transform duration-300 ${
                            expandedCategory === `${topic.id}-organizations` ? 'rotate-180' : ''
                          }`} 
                        />
                      </button>
                      
                      {expandedCategory === `${topic.id}-organizations` && (
                        <div className="p-6 bg-gray-50">
                          <div className="grid md:grid-cols-2 gap-6">
                            {topic.categories.organizations.map((org, index) => (
                              <div key={index} className="bg-soft-white p-4 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                                <h4 className="text-lg font-semibold text-atlantic-blue mb-2">{org.name}</h4>
                                <p className="text-gray-600 mb-3 text-sm">{org.description}</p>
                                <div className="mb-3">
                                  <span className="text-xs font-medium text-coastal-teal">Focus Areas:</span>
                                  <p className="text-xs text-gray-600 mt-1">{org.focus}</p>
                                </div>
                                <a
                                  href={org.website}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center text-atlantic-blue hover:text-coastal-teal transition-colors text-sm"
                                >
                                  Visit Website
                                  <ExternalLink className="ml-1 w-4 h-4" />
                                </a>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Materials Category */}
                    <div>
                      <button
                        onClick={() => toggleCategory(`${topic.id}-materials`)}
                        className="w-full p-4 flex items-center justify-between bg-soft-white hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-center">
                          <FileText className="w-5 h-5 text-coastal-teal mr-3" />
                          <span className="text-lg font-semibold text-atlantic-blue">Materials</span>
                        </div>
                        <ChevronDown 
                          className={`w-5 h-5 text-coastal-teal transition-transform duration-300 ${
                            expandedCategory === `${topic.id}-materials` ? 'rotate-180' : ''
                          }`} 
                        />
                      </button>
                      
                      {expandedCategory === `${topic.id}-materials` && (
                        <div className="p-6 bg-gray-50">
                          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {topic.categories.materials.map((resource, index) => {
                              const IconComponent = getResourceIcon(resource.type);
                              return (
                                <div key={index} className="bg-soft-white p-4 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                                  <div className="flex items-start mb-3">
                                    <div className="w-8 h-8 bg-golden-sun rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                                      <IconComponent className="text-atlantic-blue w-4 h-4" />
                                    </div>
                                    <div className="flex-1">
                                      <span className="text-xs font-medium text-atlantic-blue bg-golden-sun px-2 py-1 rounded">
                                        {resource.type}
                                      </span>
                                    </div>
                                  </div>
                                  
                                  <h4 className="text-md font-semibold text-atlantic-blue mb-2">{resource.title}</h4>
                                  <p className="text-gray-600 mb-3 text-sm">{resource.description}</p>
                                  
                                  <div className="flex items-center justify-between">
                                    <div className="text-xs text-gray-500">
                                      {'size' in resource && <span>{resource.size}</span>}
                                      {'duration' in resource && <span>{resource.duration}</span>}
                                      {'note' in resource && <span>{resource.note}</span>}
                                    </div>
                                    
                                    {'downloadUrl' in resource ? (
                                      <a
                                        href={resource.downloadUrl}
                                        className="flex items-center text-atlantic-blue hover:text-coastal-teal transition-colors text-sm"
                                        download
                                      >
                                        <Download className="w-4 h-4 mr-1" />
                                        Download
                                      </a>
                                    ) : (
                                      <a
                                        href={resource.externalUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center text-atlantic-blue hover:text-coastal-teal transition-colors text-sm"
                                      >
                                        <ExternalLink className="w-4 h-4 mr-1" />
                                        Visit
                                      </a>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-20 bg-ocean-wave text-soft-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-6">Quick Links</h2>
            <p className="text-lg text-golden-sun max-w-3xl mx-auto">
              Additional resources and websites that provide valuable information and services
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {quickLinks.map((link, index) => (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-soft-white bg-opacity-95 p-6 rounded-2xl hover:bg-opacity-100 transition-all group shadow-lg border border-golden-sun border-opacity-30"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-2 text-atlantic-blue group-hover:text-coastal-teal transition-colors">
                      {link.title}
                    </h3>
                    <p className="text-gray-700">{link.description}</p>
                  </div>
                  <ExternalLink className="w-5 h-5 text-golden-sun ml-4 flex-shrink-0 group-hover:text-coastal-teal transition-colors" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Request Resources */}
      <section className="py-20 bg-light-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-atlantic-blue mb-6">Need Something Specific?</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
            Can't find what you're looking for? Have a suggestion for additional resources or organizations?
            We're always looking to expand our network and resource library.
          </p>
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <a
              href="/contact"
              className="bg-atlantic-blue text-soft-white px-8 py-3 rounded-xl font-semibold hover:bg-coastal-teal transition-colors inline-block"
            >
              Contact Us
            </a>
            <a
              href="/news#stay-updated"
              onClick={(e) => {
                e.preventDefault();
                window.location.href = '/news#stay-updated';
                setTimeout(() => {
                  const element = document.getElementById('stay-updated');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="border-2 border-atlantic-blue text-atlantic-blue px-8 py-3 rounded-xl font-semibold hover:bg-atlantic-blue hover:text-soft-white transition-colors inline-block"
            >
              Subscribe for Updates
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}