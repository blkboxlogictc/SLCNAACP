import { Heart, Users, Megaphone, Home, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Donate() {

  const impactAreas = [
    {
      icon: Users,
      title: "Legal Assistance",
      description: "Supporting our \"Ask the Law\" program and providing legal resources for civil rights cases."
    },
    {
      icon: Users,
      title: "Youth Programs",
      description: "Funding leadership development, ACT-SO competitions, and scholarship opportunities for young people."
    },
    {
      icon: Megaphone,
      title: "Advocacy Campaigns", 
      description: "Supporting voter registration drives, community education, and policy advocacy efforts."
    },
    {
      icon: Home,
      title: "Branch Operations",
      description: "Maintaining our office, organizing events, and keeping our programs running effectively."
    }
  ];

  const handleDonateClick = () => {
    // This would link to the official NAACP donation portal or a configured 3rd party service
    window.open('https://donate.naacp.org/', '_blank');
  };

  return (
    <section id="donate" className="py-20 bg-ocean-wave text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Support Our Mission</h2>
          <p className="text-xl max-w-3xl mx-auto">
            Your donation helps us continue the fight for civil rights and social justice in Saint Lucie County. Every contribution makes a difference!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h3 className="text-3xl font-bold">Your Impact</h3>
            <p className="text-lg leading-relaxed">
              Every donation directly supports our advocacy efforts, legal assistance programs, youth development initiatives, and community outreach activities. Together, we can create lasting change in Saint Lucie County.
            </p>

            <div className="space-y-6">
              {impactAreas.map((area, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="bg-golden-sun w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <area.icon className="text-atlantic-blue w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-2">{area.title}</h4>
                    <p className="text-gray-300">{area.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Simplified Donation Section */}
          <div className="bg-white text-gray-800 p-8 rounded-xl text-center">
            <h3 className="text-3xl font-bold text-atlantic-blue mb-6">Make a Donation</h3>
            
            <p className="text-lg text-gray-700 mb-8">
              Ready to support our mission? Click below to donate securely through our official donation portal.
            </p>
            
            {/* Large Donation Button */}
            <Button
              onClick={handleDonateClick}
              className="w-full bg-golden-sun text-atlantic-blue hover:bg-yellow-400 font-bold text-xl py-6 mb-8 shadow-lg hover:shadow-xl transition-all"
            >
              <Heart className="w-6 h-6 mr-3" />
              Donate Now
              <ExternalLink className="w-5 h-5 ml-3" />
            </Button>
            
            <p className="text-sm text-gray-600 mb-8">
              You'll be redirected to our secure donation platform where you can choose your amount and payment method.
            </p>

            {/* Other Ways to Give */}
            <div className="pt-6 border-t border-gray-200">
              <h4 className="font-semibold text-atlantic-blue mb-4 text-lg">Other Ways to Give</h4>
              <div className="space-y-3 text-gray-700">
                <div className="flex items-center justify-center space-x-2">
                  <span>📧</span>
                  <span>Mail checks to: PO Box 3103, Fort Pierce, FL 34954</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <span>📞</span>
                  <span>Call us at (772) 672-7357 to donate by phone</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <span>🏢</span>
                  <span>Visit our office during business hours</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Transparency Statement */}
        <div className="mt-16 text-center">
          <div className="bg-white bg-opacity-10 p-8 rounded-xl">
            <h4 className="text-xl font-semibold mb-4">Financial Transparency</h4>
            <p className="text-gray-300 max-w-3xl mx-auto">
              The NAACP Saint Lucie County Branch is committed to financial transparency. We are a 501(c)(3) nonprofit organization, and your donations are tax-deductible to the fullest extent allowed by law. Financial reports are available upon request.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
