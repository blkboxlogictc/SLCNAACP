import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Heart, CreditCard, DollarSign, Users, Shield, Gift } from "lucide-react";

export default function DonatePage() {
  const handleDonate = (amount?: number) => {
    // This would link to the official NAACP donation portal or a configured 3rd party service
    let donationUrl = 'https://donate.naacp.org/';
    if (amount) {
      donationUrl += `?amount=${amount}&chapter=saint-lucie-county`;
    }
    window.open(donationUrl, '_blank');
  };

  const donationLevels = [
    {
      amount: 30,
      title: "Supporter",
      description: "Help us cover basic operational costs and community outreach materials",
      impact: "Provides educational materials for 5 community members"
    },
    {
      amount: 75,
      title: "Advocate",
      description: "Support our advocacy efforts and voter registration drives",
      impact: "Funds voter registration materials for 25 people"
    },
    {
      amount: 150,
      title: "Champion",
      description: "Enable comprehensive civil rights education and training programs",
      impact: "Sponsors a civil rights workshop for 15 participants"
    },
    {
      amount: 300,
      title: "Leader",
      description: "Power major community initiatives and legal advocacy efforts",
      impact: "Supports legal consultation services for 10 community members"
    },
    {
      amount: 500,
      title: "Patron",
      description: "Fund scholarship programs and youth development initiatives",
      impact: "Provides scholarship assistance to 2 deserving students"
    }
  ];

  const impactStats = [
    {
      amount: "$25",
      impact: "Provides civil rights educational materials for one family"
    },
    {
      amount: "$50",
      impact: "Funds voter registration outreach to 15 community members"
    },
    {
      amount: "$100",
      impact: "Sponsors a youth leadership workshop for 10 participants"
    },
    {
      amount: "$250",
      impact: "Supports legal assistance consultation for 5 individuals"
    }
  ];

  const donationMethods = [
    {
      icon: CreditCard,
      title: "Online Donation",
      description: "Secure online donations through our official portal",
      action: "Donate Online",
      primary: true
    },
    {
      icon: Gift,
      title: "Monthly Giving",
      description: "Set up recurring monthly donations for sustained impact",
      action: "Set Up Monthly",
      primary: false
    },
    {
      icon: Heart,
      title: "Legacy Giving",
      description: "Include NAACP in your will or estate planning",
      action: "Learn More",
      primary: false
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-atlantic-blue text-soft-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Support Our Mission</h1>
            <p className="text-xl md:text-2xl text-golden-sun max-w-3xl mx-auto">
              Every donation directly helps Saint Lucie County
            </p>
          </div>
        </div>
      </section>

      {/* Ways to Give */}
      <section className="py-16 bg-light-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-atlantic-blue mb-6">Ways to Give</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Every donation, regardless of size, helps us fight for justice, equality, and civil rights. Your contribution directly impacts our community programs and advocacy efforts.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {donationMethods.map((method, index) => (
              <div key={index} className="bg-soft-white p-6 rounded-2xl shadow-lg text-center hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 bg-golden-sun rounded-full flex items-center justify-center mx-auto mb-4">
                  <method.icon className="text-atlantic-blue w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-atlantic-blue mb-3">{method.title}</h3>
                <p className="text-gray-600 mb-4 text-sm">{method.description}</p>
                <button
                  onClick={() => handleDonate()}
                  className={`px-4 py-2 rounded-lg font-semibold transition-colors text-sm ${
                    method.primary
                      ? 'bg-golden-sun text-atlantic-blue hover:bg-yellow-300'
                      : 'border-2 border-atlantic-blue text-atlantic-blue hover:bg-atlantic-blue hover:text-soft-white'
                  }`}
                >
                  {method.action}
                </button>
              </div>
            ))}
          </div>

          {/* Security & Transparency Footnotes */}
          <div className="mt-12 text-center">
            <div className="grid md:grid-cols-3 gap-6 text-sm text-gray-600">
              <div className="flex items-center justify-center space-x-2">
                <Shield className="w-4 h-4 text-golden-sun" />
                <span>Secure encrypted transactions</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <Heart className="w-4 h-4 text-golden-sun" />
                <span>100% goes to our programs</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <Users className="w-4 h-4 text-golden-sun" />
                <span>Tax-deductible 501(c)(3)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Donation Levels */}
      <section className="py-16 bg-soft-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-atlantic-blue mb-4">Donation Levels</h2>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
            {donationLevels.map((level, index) => (
              <div key={index} className="bg-light-sand p-4 rounded-xl text-center hover:shadow-lg transition-shadow relative">
                {index === 2 && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-golden-sun text-atlantic-blue px-3 py-1 rounded-full text-xs font-semibold">
                      Popular
                    </span>
                  </div>
                )}
                
                <div className="mb-4">
                  <div className="text-2xl font-bold text-atlantic-blue mb-1">${level.amount}</div>
                  <div className="text-lg font-semibold text-coastal-teal">{level.title}</div>
                </div>
                
                <button
                  onClick={() => handleDonate(level.amount)}
                  className="w-full bg-atlantic-blue text-soft-white py-2 rounded-lg hover:bg-coastal-teal transition-colors font-semibold text-sm"
                >
                  Donate
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Amount Section */}
      <section className="py-20 bg-ocean-wave text-soft-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Make a Custom Donation</h2>
          <p className="text-xl text-golden-sun mb-12 max-w-3xl mx-auto">
            Every amount makes a difference. Choose your own donation amount that fits your budget and passion for our cause.
          </p>
          
          <div className="bg-soft-white bg-opacity-10 p-8 rounded-2xl max-w-md mx-auto">
            <div className="mb-6">
              <label className="block text-sm font-medium text-golden-sun mb-2">
                Enter Custom Amount
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="number"
                  min="1"
                  placeholder="50"
                  className="w-full pl-10 pr-4 py-3 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-golden-sun"
                />
              </div>
            </div>
            
            <button
              onClick={() => handleDonate()}
              className="w-full bg-golden-sun text-atlantic-blue py-3 rounded-xl font-semibold hover:bg-yellow-300 transition-colors"
            >
              Donate Now
            </button>
          </div>
        </div>
      </section>


      {/* Alternative Ways to Support */}
      <section className="py-20 bg-light-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-atlantic-blue mb-6">Other Ways to Support</h2>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Can't donate right now? There are other valuable ways to support our mission and community.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-soft-white p-6 rounded-2xl shadow-lg">
              <h3 className="text-lg font-semibold text-atlantic-blue mb-3">Volunteer Your Time</h3>
              <p className="text-gray-600 mb-4">
                Join our volunteer team and contribute your skills to advance civil rights.
              </p>
              <a
                href="/get-involved"
                className="text-atlantic-blue hover:text-coastal-teal transition-colors font-medium"
              >
                Learn About Volunteering →
              </a>
            </div>
            
            <div className="bg-soft-white p-6 rounded-2xl shadow-lg">
              <h3 className="text-lg font-semibold text-atlantic-blue mb-3">Spread the Word</h3>
              <p className="text-gray-600 mb-4">
                Share our mission with friends, family, and on social media.
              </p>
              <a
                href="/news"
                className="text-atlantic-blue hover:text-coastal-teal transition-colors font-medium"
              >
                Get Our Latest News →
              </a>
            </div>
            
            <div className="bg-soft-white p-6 rounded-2xl shadow-lg">
              <h3 className="text-lg font-semibold text-atlantic-blue mb-3">Become a Member</h3>
              <p className="text-gray-600 mb-4">
                Join the NAACP and be part of our advocacy efforts.
              </p>
              <a
                href="/get-involved"
                className="text-atlantic-blue hover:text-coastal-teal transition-colors font-medium"
              >
                Join Today →
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}