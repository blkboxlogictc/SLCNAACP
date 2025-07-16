import { useState } from "react";
import { Users, Network, Vote, Shield, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

export default function Membership() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    membershipType: ""
  });

  const benefits = [
    {
      icon: Users,
      title: "Community Impact",
      description: "Make a direct difference in your community through organized civil rights advocacy and social justice initiatives."
    },
    {
      icon: Network,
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

  const membershipOptions = [
    { value: "individual", label: "Individual ($30)", price: "$30" },
    { value: "family", label: "Family ($45)", price: "$45" },
    { value: "youth", label: "Youth/Student ($10)", price: "$10" },
    { value: "senior", label: "Senior 62+ ($20)", price: "$20" }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.membershipType) {
      toast({
        title: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    // In a real implementation, this would redirect to NAACP national membership system
    toast({
      title: "Membership Application Started",
      description: "You will be redirected to complete payment securely. Thank you for joining the fight for civil rights!"
    });

    // Reset form
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      membershipType: ""
    });
  };

  return (
    <section id="membership" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-naacp-navy mb-6">Join the Movement</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Be part of the fight for social justice and civil rights in Saint Lucie County
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h3 className="text-3xl font-bold text-naacp-navy">Why Join the NAACP?</h3>
            
            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="bg-naacp-gold w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <benefit.icon className="text-naacp-navy w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg text-naacp-navy mb-2">{benefit.title}</h4>
                    <p className="text-gray-700">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h4 className="font-semibold text-lg text-naacp-navy mb-4">Membership Options</h4>
              <ul className="space-y-2 text-gray-700">
                {membershipOptions.map((option, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <Check className="text-naacp-gold w-5 h-5" />
                    <span>{option.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-naacp-navy p-8 rounded-xl text-white">
            <h3 className="text-2xl font-bold mb-6 text-center">Become a Member Today</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-white">First Name</Label>
                  <Input 
                    type="text"
                    placeholder="Enter first name"
                    className="bg-white text-gray-900 border-0"
                    value={formData.firstName}
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <Label className="text-white">Last Name</Label>
                  <Input 
                    type="text"
                    placeholder="Enter last name"
                    className="bg-white text-gray-900 border-0"
                    value={formData.lastName}
                    onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                    required
                  />
                </div>
              </div>
              
              <div>
                <Label className="text-white">Email Address</Label>
                <Input 
                  type="email"
                  placeholder="Enter email address"
                  className="bg-white text-gray-900 border-0"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>
              
              <div>
                <Label className="text-white">Phone Number</Label>
                <Input 
                  type="tel"
                  placeholder="Enter phone number"
                  className="bg-white text-gray-900 border-0"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              
              <div>
                <Label className="text-white">Membership Type</Label>
                <Select value={formData.membershipType} onValueChange={(value) => setFormData({...formData, membershipType: value})}>
                  <SelectTrigger className="bg-white text-gray-900 border-0">
                    <SelectValue placeholder="Select membership type" />
                  </SelectTrigger>
                  <SelectContent>
                    {membershipOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <Button type="submit" className="w-full bg-naacp-gold text-naacp-navy hover:bg-yellow-400 font-semibold py-3">
                Join the NAACP
              </Button>
              
              <p className="text-sm text-center text-gray-300">
                You will be redirected to complete payment securely
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
