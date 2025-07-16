import { useState } from "react";
import { Heart, Users, Megaphone, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

export default function Donate() {
  const { toast } = useToast();
  const [selectedAmount, setSelectedAmount] = useState("");
  const [formData, setFormData] = useState({
    amount: "",
    type: "one-time",
    firstName: "",
    lastName: "",
    email: ""
  });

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

  const donationAmounts = [25, 50, 100, 250];

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount.toString());
    setFormData({...formData, amount: amount.toString()});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.amount || !formData.firstName || !formData.lastName || !formData.email) {
      toast({
        title: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    // In a real implementation, this would integrate with a secure payment processor
    toast({
      title: "Donation Processing",
      description: `Thank you for your ${formData.amount === selectedAmount ? '$' + formData.amount : 'custom'} donation! You will be redirected to our secure payment processor.`
    });

    // Reset form
    setFormData({
      amount: "",
      type: "one-time",
      firstName: "",
      lastName: "",
      email: ""
    });
    setSelectedAmount("");
  };

  return (
    <section id="donate" className="py-20 bg-naacp-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Support Our Mission</h2>
          <p className="text-xl max-w-3xl mx-auto">
            Your donation helps us continue the fight for civil rights and social justice in Saint Lucie County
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
                  <div className="bg-naacp-gold w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <area.icon className="text-naacp-navy w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-2">{area.title}</h4>
                    <p className="text-gray-300">{area.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Donation Form */}
          <div className="bg-white text-gray-800 p-8 rounded-xl">
            <h3 className="text-2xl font-bold text-naacp-navy mb-6 text-center">Make a Donation</h3>
            
            {/* Donation Amounts */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              {donationAmounts.map((amount) => (
                <button
                  key={amount}
                  onClick={() => handleAmountSelect(amount)}
                  className={`py-3 rounded-lg font-semibold transition-colors ${
                    selectedAmount === amount.toString()
                      ? 'bg-naacp-gold text-naacp-navy'
                      : 'border-2 border-naacp-gold text-naacp-navy hover:bg-naacp-gold'
                  }`}
                >
                  ${amount}
                </button>
              ))}
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label>Custom Amount</Label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-gray-500">$</span>
                  <Input 
                    type="number"
                    min="1"
                    placeholder="Enter amount"
                    className="pl-8"
                    value={formData.amount}
                    onChange={(e) => {
                      setFormData({...formData, amount: e.target.value});
                      setSelectedAmount("");
                    }}
                  />
                </div>
              </div>
              
              <div>
                <Label>Donation Type</Label>
                <Select value={formData.type} onValueChange={(value) => setFormData({...formData, type: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="one-time">One-time donation</SelectItem>
                    <SelectItem value="monthly">Monthly recurring</SelectItem>
                    <SelectItem value="quarterly">Quarterly recurring</SelectItem>
                    <SelectItem value="annual">Annual recurring</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>First Name</Label>
                  <Input 
                    type="text"
                    placeholder="Enter first name"
                    value={formData.firstName}
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <Label>Last Name</Label>
                  <Input 
                    type="text"
                    placeholder="Enter last name"
                    value={formData.lastName}
                    onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                    required
                  />
                </div>
              </div>
              
              <div>
                <Label>Email Address</Label>
                <Input 
                  type="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>
              
              <Button type="submit" className="w-full bg-naacp-gold text-naacp-navy hover:bg-yellow-400 font-semibold">
                <Heart className="w-4 h-4 mr-2" />
                Donate Now
              </Button>
              
              <p className="text-sm text-center text-gray-600">
                Your donation is secure and tax-deductible. You will receive a receipt via email.
              </p>
            </form>

            {/* Other Ways to Give */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <h4 className="font-semibold text-naacp-navy mb-4">Other Ways to Give</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <p>📧 Mail checks to: 123 MLK Jr. Blvd, Fort Pierce, FL 34950</p>
                <p>📞 Call us at (772) 555-NAACP to donate by phone</p>
                <p>🏢 Visit our office during business hours</p>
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
