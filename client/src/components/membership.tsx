import { Users, Heart, Star, ArrowRight, Shield, Vote, GraduationCap, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Membership() {
  const membershipOptions = [
    { type: "Individual", price: "$30" },
    { type: "Family", price: "$45" },
    { type: "Youth/Student", price: "$10" },
    { type: "Senior 62+", price: "$20" }
  ];

  const whyJoinReasons = [
    {
      icon: Users,
      title: "Community Impact",
      description: "Make a direct difference in your community through organized civil rights advocacy and social justice initiatives."
    },
    {
      icon: Heart,
      title: "Networking & Resources",
      description: "Connect with like-minded individuals and access valuable resources for personal and professional development."
    },
    {
      icon: Vote,
      title: "Political Engagement",
      description: "Participate in voter registration drives, candidate forums, and policy advocacy efforts that shape our community."
    },
    {
      icon: Shield,
      title: "Legal Support",
      description: "Access to legal guidance and support for civil rights issues through our Legal Redress Committee."
    }
  ];

  const handleJoinClick = () => {
    // Link to local membership application form
    window.location.href = '/membership-application';
  };

  return (
    <section id="membership" className="py-20 bg-light-sand coastal-texture">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-atlantic-blue mb-6">
            Join the Movement
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Be part of the fight for social justice and civil rights in Saint Lucie County
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - Why Join */}
          <div>
            <h3 className="text-3xl font-bold text-atlantic-blue mb-8">Why Join the NAACP?</h3>
            <div className="space-y-6">
              {whyJoinReasons.map((reason, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-golden-sun rounded-full flex items-center justify-center flex-shrink-0">
                    <reason.icon className="text-atlantic-blue w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-atlantic-blue mb-2">{reason.title}</h4>
                    <p className="text-gray-600 leading-relaxed">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Membership Options */}
            <div className="mt-12">
              <h4 className="text-xl font-semibold text-atlantic-blue mb-6">Membership Options</h4>
              <div className="space-y-3">
                {membershipOptions.map((option, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-soft-white rounded-lg shadow-sm">
                    <span className="font-medium text-gray-700">{option.type}</span>
                    <span className="font-bold text-atlantic-blue">{option.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side - Become a Member */}
          <div className="bg-ocean-wave text-soft-white p-8 rounded-xl text-center">
            <h3 className="text-3xl font-bold mb-6">Become a Member Today</h3>
            
            <p className="text-lg text-light-sand mb-8">
              Ready to join the fight for civil rights? Click below to complete your membership application through our secure online portal.
            </p>
            
            {/* Large Join Button */}
            <Button
              onClick={handleJoinClick}
              className="w-full bg-golden-sun text-atlantic-blue hover:bg-yellow-300 font-bold text-xl py-6 mb-6 shadow-lg hover:shadow-xl transition-all"
            >
              <Users className="w-6 h-6 mr-3" />
              Join the NAACP
              <ExternalLink className="w-5 h-5 ml-3" />
            </Button>
            
            <p className="text-sm text-light-sand opacity-80">
              You'll be redirected to our secure membership portal where you can select your membership type and complete the application.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
