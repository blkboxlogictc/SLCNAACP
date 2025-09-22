import { useState } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Users, Heart, Shield, Vote, HandHeart, ExternalLink, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export default function GetInvolved() {
  const [isVolunteerFormOpen, setIsVolunteerFormOpen] = useState(false);
  const [volunteerForm, setVolunteerForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    interests: '',
    availability: '',
    experience: '',
    skills: '',
    motivation: ''
  });
  const { toast } = useToast();

  const handleVolunteerFormChange = (field: string, value: string) => {
    setVolunteerForm(prev => ({ ...prev, [field]: value }));
  };

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!volunteerForm.firstName || !volunteerForm.lastName || !volunteerForm.email) {
      toast({
        title: "Please fill in required fields",
        description: "First name, last name, and email are required.",
        variant: "destructive"
      });
      return;
    }

    // Here you would typically send the form data to your backend
    console.log('Volunteer form submitted:', volunteerForm);
    
    toast({
      title: "Application Submitted!",
      description: "Thank you for your interest in volunteering. We'll contact you soon with next steps."
    });
    
    // Reset form and close dialog
    setVolunteerForm({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      interests: '',
      availability: '',
      experience: '',
      skills: '',
      motivation: ''
    });
    setIsVolunteerFormOpen(false);
  };
  const membershipBenefits = [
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

  const membershipOptions = [
    { type: "Individual", price: "$30" },
    { type: "Family", price: "$45" },
    { type: "Youth/Student", price: "$10" },
    { type: "Senior 62+", price: "$20" }
  ];

  const volunteersNeeded = [
    "Event coordinators for upcoming fundraising events",
    "Social media volunteers to help spread our message",
    "Graphic designers for promotional materials",
    "Translators for bilingual community outreach",
    "Youth mentors for our educational programs",
    "Administrative assistants for office support",
    "Helpers to register voters to ensure everyone's voice is heard."
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-atlantic-blue text-soft-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Get Involved</h1>
            <p className="text-xl md:text-2xl text-golden-sun max-w-3xl mx-auto">
              Join the movement for civil rights and social justice in Saint Lucie County
            </p>
          </div>
        </div>
      </section>

      {/* Become a Member Section */}
      <section className="py-20 bg-light-sand coastal-texture">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-atlantic-blue mb-6">
              Become a Member
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Join the nation's oldest and largest civil rights organization and be part of the fight for justice and equality
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Side - Benefits */}
            <div>
              <h3 className="text-3xl font-bold text-atlantic-blue mb-8">Why Join the NAACP?</h3>
              <div className="space-y-6">
                {membershipBenefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-golden-sun rounded-full flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="text-atlantic-blue w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-atlantic-blue mb-2">{benefit.title}</h4>
                      <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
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

            {/* Right Side - Join Now */}
            <div className="bg-ocean-wave text-soft-white p-8 rounded-xl text-center">
              <h3 className="text-3xl font-bold mb-6">Join Today</h3>
              
              <p className="text-lg text-light-sand mb-8">
                Ready to make a difference? Join the NAACP today and become part of a powerful network fighting for civil rights and social justice.
              </p>
              
              {/* Large Join Button */}
              <Button
                onClick={() => window.location.href = '/membership-application'}
                className="w-full bg-golden-sun text-atlantic-blue hover:bg-yellow-300 font-bold text-xl py-6 mb-6 shadow-lg hover:shadow-xl transition-all"
              >
                <Users className="w-6 h-6 mr-3" />
                Join the NAACP
              </Button>
              
              <p className="text-sm text-light-sand opacity-80">
                Complete your membership application through our secure local portal where you can select your membership type.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Volunteer Opportunities */}
      <section className="py-20 bg-soft-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-atlantic-blue mb-6">Volunteer Needs</h2>
              <p className="text-lg text-gray-600 mb-8">
                We're currently seeking volunteers with various skills and interests.
                Find an opportunity that matches your passion and availability.
              </p>
              
              <div className="space-y-4">
                {volunteersNeeded.map((need, index) => (
                  <div key={index} className="flex items-start">
                    <Users className="text-golden-sun w-5 h-5 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">{need}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Dialog open={isVolunteerFormOpen} onOpenChange={setIsVolunteerFormOpen}>
                  <DialogTrigger asChild>
                    <Button className="bg-golden-sun text-atlantic-blue px-8 py-3 rounded-xl font-semibold hover:bg-yellow-300 transition-colors">
                      Apply to Volunteer
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle className="text-2xl font-bold text-atlantic-blue">Volunteer Application</DialogTitle>
                    </DialogHeader>
                    
                    <form onSubmit={handleVolunteerSubmit} className="space-y-6">
                      {/* Personal Information */}
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-atlantic-blue">Personal Information</h3>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="firstName">First Name *</Label>
                            <Input
                              id="firstName"
                              value={volunteerForm.firstName}
                              onChange={(e) => handleVolunteerFormChange('firstName', e.target.value)}
                              required
                            />
                          </div>
                          <div>
                            <Label htmlFor="lastName">Last Name *</Label>
                            <Input
                              id="lastName"
                              value={volunteerForm.lastName}
                              onChange={(e) => handleVolunteerFormChange('lastName', e.target.value)}
                              required
                            />
                          </div>
                        </div>
                        
                        <div>
                          <Label htmlFor="email">Email Address *</Label>
                          <Input
                            id="email"
                            type="email"
                            value={volunteerForm.email}
                            onChange={(e) => handleVolunteerFormChange('email', e.target.value)}
                            required
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input
                            id="phone"
                            type="tel"
                            value={volunteerForm.phone}
                            onChange={(e) => handleVolunteerFormChange('phone', e.target.value)}
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="address">Address</Label>
                          <Input
                            id="address"
                            value={volunteerForm.address}
                            onChange={(e) => handleVolunteerFormChange('address', e.target.value)}
                          />
                        </div>
                        
                        <div className="grid grid-cols-3 gap-4">
                          <div>
                            <Label htmlFor="city">City</Label>
                            <Input
                              id="city"
                              value={volunteerForm.city}
                              onChange={(e) => handleVolunteerFormChange('city', e.target.value)}
                            />
                          </div>
                          <div>
                            <Label htmlFor="state">State</Label>
                            <Input
                              id="state"
                              value={volunteerForm.state}
                              onChange={(e) => handleVolunteerFormChange('state', e.target.value)}
                            />
                          </div>
                          <div>
                            <Label htmlFor="zipCode">Zip Code</Label>
                            <Input
                              id="zipCode"
                              value={volunteerForm.zipCode}
                              onChange={(e) => handleVolunteerFormChange('zipCode', e.target.value)}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Volunteer Information */}
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-atlantic-blue">Volunteer Information</h3>
                        
                        <div>
                          <Label htmlFor="interests">Areas of Interest</Label>
                          <Textarea
                            id="interests"
                            placeholder="Which volunteer opportunities interest you most? (e.g., Event coordination, Social media, Youth mentoring, etc.)"
                            value={volunteerForm.interests}
                            onChange={(e) => handleVolunteerFormChange('interests', e.target.value)}
                            rows={3}
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="availability">Availability</Label>
                          <Textarea
                            id="availability"
                            placeholder="When are you available to volunteer? (days of week, times, frequency)"
                            value={volunteerForm.availability}
                            onChange={(e) => handleVolunteerFormChange('availability', e.target.value)}
                            rows={3}
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="experience">Relevant Experience</Label>
                          <Textarea
                            id="experience"
                            placeholder="Do you have any relevant volunteer or professional experience?"
                            value={volunteerForm.experience}
                            onChange={(e) => handleVolunteerFormChange('experience', e.target.value)}
                            rows={3}
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="skills">Special Skills</Label>
                          <Textarea
                            id="skills"
                            placeholder="What special skills or talents can you bring to our organization?"
                            value={volunteerForm.skills}
                            onChange={(e) => handleVolunteerFormChange('skills', e.target.value)}
                            rows={3}
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="motivation">Why do you want to volunteer with us?</Label>
                          <Textarea
                            id="motivation"
                            placeholder="Tell us what motivates you to volunteer with the NAACP Saint Lucie County Branch"
                            value={volunteerForm.motivation}
                            onChange={(e) => handleVolunteerFormChange('motivation', e.target.value)}
                            rows={4}
                          />
                        </div>
                      </div>

                      {/* Submit Button */}
                      <div className="flex justify-end space-x-4 pt-6">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setIsVolunteerFormOpen(false)}
                        >
                          Cancel
                        </Button>
                        <Button
                          type="submit"
                          className="bg-atlantic-blue text-soft-white hover:bg-coastal-teal"
                        >
                          Submit Application
                        </Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>
            </div>

            <div className="bg-ocean-wave text-soft-white p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-6">Volunteer Benefits</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-golden-sun rounded-full mt-3 mr-4 flex-shrink-0"></span>
                  <span>Make a meaningful impact in your community</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-golden-sun rounded-full mt-3 mr-4 flex-shrink-0"></span>
                  <span>Develop new skills and gain valuable experience</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-golden-sun rounded-full mt-3 mr-4 flex-shrink-0"></span>
                  <span>Connect with like-minded community members</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-golden-sun rounded-full mt-3 mr-4 flex-shrink-0"></span>
                  <span>Access to exclusive training and workshops</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-golden-sun rounded-full mt-3 mr-4 flex-shrink-0"></span>
                  <span>Recognition and appreciation events</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Support Us Section */}
      <section className="py-20 bg-light-sand coastal-texture">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-atlantic-blue mb-6">Support Us</h2>
              <p className="text-lg text-gray-600 mb-8">
                Your financial support helps us continue our vital work in the community. Every donation,
                no matter the size, makes a difference in advancing civil rights and social justice.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <Heart className="text-golden-sun w-5 h-5 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Fund legal advocacy and civil rights cases</span>
                </div>
                <div className="flex items-start">
                  <Heart className="text-golden-sun w-5 h-5 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Support youth programs and scholarships</span>
                </div>
                <div className="flex items-start">
                  <Heart className="text-golden-sun w-5 h-5 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Enable community outreach and education</span>
                </div>
                <div className="flex items-start">
                  <Heart className="text-golden-sun w-5 h-5 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Maintain our office and operations</span>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href="/donate"
                  className="bg-golden-sun text-atlantic-blue px-8 py-3 rounded-xl font-semibold hover:bg-yellow-300 transition-colors inline-block"
                >
                  Make a Donation
                </a>
              </div>
            </div>

            <div className="bg-ocean-wave text-soft-white p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-6">Other Ways to Give</h3>
              <div className="space-y-4">
                <div className="p-4 bg-white bg-opacity-10 rounded-lg">
                  <h4 className="font-semibold mb-2">Monthly Giving</h4>
                  <p className="text-sm text-light-sand">Set up a recurring monthly donation for sustained support</p>
                </div>
                <div className="p-4 bg-white bg-opacity-10 rounded-lg">
                  <h4 className="font-semibold mb-2">Legacy Gifts</h4>
                  <p className="text-sm text-light-sand">Include the NAACP in your estate planning</p>
                </div>
                <div className="p-4 bg-white bg-opacity-10 rounded-lg">
                  <h4 className="font-semibold mb-2">Corporate Sponsorship</h4>
                  <p className="text-sm text-light-sand">Partner with us to support civil rights initiatives</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-ocean-wave text-soft-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-golden-sun mb-8 max-w-3xl mx-auto">
            Have questions about getting involved? Want to learn more about a specific opportunity?
            We're here to help you find the perfect way to contribute to our mission.
          </p>
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <a
              href="#contact"
              className="bg-golden-sun text-atlantic-blue px-8 py-3 rounded-xl font-semibold hover:bg-yellow-300 transition-colors inline-block"
            >
              Contact Us
            </a>
            <a
              href="#membership"
              className="border-2 border-golden-sun text-golden-sun px-8 py-3 rounded-xl font-semibold hover:bg-golden-sun hover:text-atlantic-blue transition-colors inline-block"
            >
              Become a Member
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}