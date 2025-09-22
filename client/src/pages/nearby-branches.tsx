import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { MapPin, Phone, User, Mail, ExternalLink } from "lucide-react";

export default function NearbyBranches() {
  const nearbyBranches = [
    {
      county: "Martin County",
      branchName: "NAACP Martin County Branch",
      address: "720 SE Martin Luther King Jr. Blvd., Suite 5 Stuart, FL 34994",
      phone: "(772) 215-2411",
      president: "Jimmy Smith",
      email: "martinnaacp@gmail.com",
      website: "https://www.martincountynaacp.org/index.html",
      distance: "20 miles South"
    },
    {
      county: "West Palm Beach",
      branchName: "NAACP West Palm Beach Branch",
      address: "PO Box 3104, West Palm Beach, FL 33402",
      phone: "(561) 801-3986",
      president: "Alfred Fields",
      email: "president.naacpwpb@gmail.com", 
      website: "https://www.naacpwpb.org/",
      distance: "55 miles South"
    },
    {
      county: "Indian River County",
      branchName: "NAACP Indian River County Branch",
      address: "P.O. BOX 5083, Vero Beach, FL 32961",
      phone: "(772) 218-1138",
      president: "Anthony Brown",
      email: "bustason01@yahoo.com",
      website: "http://www.indianrivernaacp.org/",
      distance: "25 miles North"
    },
    {
      county: "Osceola County",
      branchName: "NAACP Osceola County Branch",
      address: "PO BOX 450778, Kissimmee, FL 34745",
      phone: "(321) 236-1232",
      president: "Nina Glee-Hill",
      email: "naacp5121president@gmail.com",
      website: "https://osceolanaacp.org/",
      distance: "100 miles Northwest"
    },
    {
      county: "South Brevard County",
      branchName: "NAACP South Brevard County Branch",
      address: "P.O. Box 2031, Melbourne, FL 32902",
      phone: "(321) 728-4622",
      president: "Atty. Rodney Edwards",
      email: "info@sbnaacp.org",
      website: "https://www.sbnaacp.org/",
      distance: "60 miles North"
    },
    {
      county: "South Palm Beach County",
      branchName: "NAACP South Palm Beach County Branch",
      address: "P.O. Box 6104, Delray Beach, FL 33445",
      phone: "(561) 877-1132",
      president: "Dedrick D. Straghn",
      email: "presidentspbcb@yahoo.com",
      website: "https://www.facebook.com/Southpalmbeachnaacp/",
      distance: "90 miles South"
    }
  ];

  const collaborationAreas = [
    {
      title: "Regional Advocacy",
      description: "Coordinating advocacy efforts across multiple counties for maximum impact"
    },
    {
      title: "Resource Sharing",
      description: "Sharing educational materials, training programs, and best practices"
    },
    {
      title: "Joint Events",
      description: "Organizing collaborative events and conferences for the region"
    },
    {
      title: "Legislative Action",
      description: "Working together on state-level legislative and policy initiatives"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-atlantic-blue text-soft-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Nearby NAACP Branches</h1>
            <p className="text-xl md:text-2xl text-golden-sun max-w-3xl mx-auto">
              Connect with NAACP branches in surrounding counties for regional collaboration and support
            </p>
          </div>
        </div>
      </section>

      {/* Nearby Branches */}
      <section className="py-20 bg-soft-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-atlantic-blue mb-6">Branch Directory</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Contact information for NAACP branches in counties near Saint Lucie County
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {nearbyBranches.map((branch, index) => (
              <div key={index} className="bg-light-sand rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-atlantic-blue mb-2">{branch.county}</h3>
                  <span className="text-sm text-gray-600 bg-golden-sun bg-opacity-20 px-3 py-1 rounded-full">
                    {branch.distance}
                  </span>
                </div>
                
                <h4 className="text-lg font-semibold text-coastal-teal mb-4">{branch.branchName}</h4>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-start space-x-3">
                    <MapPin className="text-golden-sun w-5 h-5 mt-1 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{branch.address}</span>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Phone className="text-golden-sun w-5 h-5 flex-shrink-0" />
                    <a href={`tel:${branch.phone}`} className="text-gray-700 text-sm hover:text-atlantic-blue transition-colors">
                      {branch.phone}
                    </a>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <User className="text-golden-sun w-5 h-5 flex-shrink-0" />
                    <div>
                      <span className="text-gray-700 text-sm">President: </span>
                      <span className="font-medium text-atlantic-blue">{branch.president}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Mail className="text-golden-sun w-5 h-5 flex-shrink-0" />
                    <a href={`mailto:${branch.email}`} className="text-gray-700 text-sm hover:text-atlantic-blue transition-colors">
                      {branch.email}
                    </a>
                  </div>
                </div>
                
                <a
                  href={branch.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-atlantic-blue hover:text-coastal-teal transition-colors font-medium"
                >
                  Visit Branch Website
                  <ExternalLink className="ml-2 w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Regional Collaboration */}
      <section className="py-20 bg-light-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-atlantic-blue mb-6">Regional Collaboration</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              How our branches work together to create greater impact across central and south Florida
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {collaborationAreas.map((area, index) => (
              <div key={index} className="bg-soft-white p-6 rounded-2xl shadow-lg text-center hover:shadow-xl transition-shadow">
                <h3 className="text-lg font-semibold text-atlantic-blue mb-3">{area.title}</h3>
                <p className="text-gray-600 text-sm">{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-ocean-wave text-soft-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Connect with Regional Branches</h2>
          <p className="text-xl text-golden-sun mb-8 max-w-3xl mx-auto">
            Interested in connecting with other NAACP branches in Florida? Want to collaborate on regional initiatives?
            We encourage cross-branch partnerships and resource sharing.
          </p>
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <a
              href="/contact"
              className="bg-golden-sun text-atlantic-blue px-8 py-3 rounded-xl font-semibold hover:bg-yellow-300 transition-colors inline-block"
            >
              Contact Our Branch
            </a>
            <a
              href="https://flnaacp.org/branch-roster/"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-golden-sun text-golden-sun px-8 py-3 rounded-xl font-semibold hover:bg-golden-sun hover:text-atlantic-blue transition-colors inline-block"
            >
              Find All NAACP Branches
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}