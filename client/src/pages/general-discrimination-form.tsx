import { useState } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Scale, AlertTriangle, Send } from "lucide-react";

export default function GeneralDiscriminationForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    sex: '',
    email: '',
    cellPhone: '',
    homePhone: '',
    zipCode: '',
    incidentLocation: '',
    businessName: '',
    contactPerson: '',
    dateOfIncident: '',
    timeOfIncident: '',
    typeOfDiscrimination: '',
    witnesses: '',
    detailedDescription: '',
    actionTaken: '',
    isMember: '',
    agreeToTerms: false
  });

  const { toast } = useToast();

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.detailedDescription) {
      toast({
        title: "Please fill in required fields",
        description: "All required fields must be completed.",
        variant: "destructive"
      });
      return;
    }

    if (!formData.agreeToTerms) {
      toast({
        title: "Agreement Required",
        description: "You must agree to the terms before submitting.",
        variant: "destructive"
      });
      return;
    }

    // Here you would typically send the form data to your backend
    console.log('General discrimination complaint submitted:', formData);
    
    toast({
      title: "Complaint Submitted Successfully",
      description: "Thank you for filing your complaint. We will review your case and contact you within 5-7 business days."
    });
    
    // Reset form
    setFormData({
      firstName: '',
      lastName: '',
      dateOfBirth: '',
      sex: '',
      email: '',
      cellPhone: '',
      homePhone: '',
      zipCode: '',
      incidentLocation: '',
      businessName: '',
      contactPerson: '',
      dateOfIncident: '',
      timeOfIncident: '',
      typeOfDiscrimination: '',
      witnesses: '',
      detailedDescription: '',
      actionTaken: '',
      isMember: '',
      agreeToTerms: false
    });
  };

  const discriminationTypes = [
    "Housing Discrimination",
    "Public Accommodations",
    "Education/School Related",
    "Healthcare Services",
    "Financial Services",
    "Government Services",
    "Retail/Commercial Services",
    "Transportation",
    "Other"
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-atlantic-blue text-soft-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">General Discrimination Complaint Form</h1>
            <p className="text-xl text-golden-sun max-w-3xl mx-auto">
              Report non-employment discrimination and seek assistance from our Legal Redress Committee
            </p>
          </div>
        </div>
      </section>

      {/* Form Introduction */}
      <section className="py-12 bg-light-sand">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-soft-white p-8 rounded-2xl shadow-lg">
            <div className="flex items-start space-x-4 mb-6">
              <AlertTriangle className="text-golden-sun w-8 h-8 flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-2xl font-bold text-atlantic-blue mb-4">Important Information</h2>
                <div className="space-y-3 text-gray-700">
                  <p>
                    This form is for reporting discrimination that occurred outside of employment situations, such as in housing, 
                    public accommodations, education, healthcare, or other services.
                  </p>
                  <p>
                    To conduct a complete and thorough investigation of your complaint, we need you to answer the following questions. 
                    Please be as specific as possible.
                  </p>
                  <p>
                    At the NAACP's discretion, I hereby authorize the evaluation of my allegation of discrimination, 
                    and I authorize the NAACP to file a complaint as an interested third-party with the appropriate agency.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20 bg-soft-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Personal Information */}
            <div className="bg-light-sand p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-atlantic-blue mb-6 flex items-center">
                <Scale className="w-6 h-6 mr-3" />
                Personal Information
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="dateOfBirth">Date of Birth</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                  />
                </div>
                
                <div>
                  <Label htmlFor="sex">Sex</Label>
                  <select
                    id="sex"
                    value={formData.sex}
                    onChange={(e) => handleInputChange('sex', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue"
                  >
                    <option value="">Select</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                  </select>
                </div>
                
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="zipCode">Zip Code</Label>
                  <Input
                    id="zipCode"
                    value={formData.zipCode}
                    onChange={(e) => handleInputChange('zipCode', e.target.value)}
                  />
                </div>
                
                <div>
                  <Label htmlFor="cellPhone">Cell Phone Number *</Label>
                  <Input
                    id="cellPhone"
                    type="tel"
                    value={formData.cellPhone}
                    onChange={(e) => handleInputChange('cellPhone', e.target.value)}
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="homePhone">Home Phone</Label>
                  <Input
                    id="homePhone"
                    type="tel"
                    value={formData.homePhone}
                    onChange={(e) => handleInputChange('homePhone', e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Incident Information */}
            <div className="bg-light-sand p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-atlantic-blue mb-6">Incident Information</h3>
              
              <div className="space-y-6">
                <div>
                  <Label htmlFor="typeOfDiscrimination">Type of Discrimination *</Label>
                  <select
                    id="typeOfDiscrimination"
                    value={formData.typeOfDiscrimination}
                    onChange={(e) => handleInputChange('typeOfDiscrimination', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue"
                    required
                  >
                    <option value="">Select Type</option>
                    {discriminationTypes.map((type, index) => (
                      <option key={index} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <Label htmlFor="incidentLocation">Location of Incident (Full Address) *</Label>
                  <Input
                    id="incidentLocation"
                    value={formData.incidentLocation}
                    onChange={(e) => handleInputChange('incidentLocation', e.target.value)}
                    placeholder="Include street address, city, state, and zip code"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="businessName">Business/Organization Name</Label>
                  <Input
                    id="businessName"
                    value={formData.businessName}
                    onChange={(e) => handleInputChange('businessName', e.target.value)}
                  />
                </div>
                
                <div>
                  <Label htmlFor="contactPerson">Contact Person/Manager</Label>
                  <Input
                    id="contactPerson"
                    value={formData.contactPerson}
                    onChange={(e) => handleInputChange('contactPerson', e.target.value)}
                  />
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="dateOfIncident">Date of Incident</Label>
                    <Input
                      id="dateOfIncident"
                      type="date"
                      value={formData.dateOfIncident}
                      onChange={(e) => handleInputChange('dateOfIncident', e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="timeOfIncident">Time of Incident</Label>
                    <Input
                      id="timeOfIncident"
                      type="time"
                      value={formData.timeOfIncident}
                      onChange={(e) => handleInputChange('timeOfIncident', e.target.value)}
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="witnesses">Witnesses (Names and Contact Information)</Label>
                  <Textarea
                    id="witnesses"
                    placeholder="Please provide names and contact information for any witnesses"
                    value={formData.witnesses}
                    onChange={(e) => handleInputChange('witnesses', e.target.value)}
                    rows={4}
                  />
                </div>
                
                <div>
                  <Label htmlFor="detailedDescription">Detailed Description of Incident *</Label>
                  <Textarea
                    id="detailedDescription"
                    placeholder="Please provide a detailed account of what happened, including specific actions, words used, and circumstances surrounding the incident."
                    value={formData.detailedDescription}
                    onChange={(e) => handleInputChange('detailedDescription', e.target.value)}
                    rows={6}
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="actionTaken">What action have you taken so far?</Label>
                  <Textarea
                    id="actionTaken"
                    placeholder="Have you filed a complaint with the business, contacted other agencies, spoken with an attorney, etc.?"
                    value={formData.actionTaken}
                    onChange={(e) => handleInputChange('actionTaken', e.target.value)}
                    rows={4}
                  />
                </div>
              </div>
            </div>

            {/* Membership and Agreement */}
            <div className="bg-light-sand p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-atlantic-blue mb-6">Additional Information</h3>
              
              <div className="space-y-6">
                <div>
                  <Label htmlFor="isMember">Are you an NAACP member?</Label>
                  <select
                    id="isMember"
                    value={formData.isMember}
                    onChange={(e) => handleInputChange('isMember', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue"
                  >
                    <option value="">Select</option>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                </div>
                
                <div className="bg-white border-2 border-atlantic-blue p-6 rounded-xl">
                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      id="agreeToTerms"
                      checked={formData.agreeToTerms}
                      onChange={(e) => handleInputChange('agreeToTerms', e.target.checked)}
                      className="mt-1 w-4 h-4 text-atlantic-blue border-gray-300 rounded focus:ring-atlantic-blue"
                      required
                    />
                    <label htmlFor="agreeToTerms" className="text-sm text-gray-800">
                      I certify that the information provided in this complaint is true and accurate to the best of my knowledge.
                      I understand that providing false information may result in the dismissal of my complaint and potential legal consequences.
                      I authorize the NAACP to investigate this matter and take appropriate action on my behalf. I understand that the NAACP
                      is not obligated to contact me regarding the investigation and is not responsible for the evaluation of this complaint
                      by any agency.
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <Button
                type="submit"
                className="bg-atlantic-blue text-soft-white hover:bg-coastal-teal px-12 py-4 text-lg font-semibold"
              >
                <Send className="w-5 h-5 mr-3" />
                Submit Complaint
              </Button>
            </div>
          </form>
        </div>
      </section>

      {/* Additional Resources */}
      <section className="py-16 bg-ocean-wave text-soft-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Need Additional Help?</h2>
          <p className="text-lg text-golden-sun mb-8 max-w-3xl mx-auto">
            If you have questions about filing this complaint or need immediate assistance, 
            please don't hesitate to contact our Legal Redress Committee.
          </p>
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <a
              href="/contact"
              className="bg-golden-sun text-atlantic-blue px-8 py-3 rounded-xl font-semibold hover:bg-yellow-300 transition-colors inline-block"
            >
              Contact Us
            </a>
            <a
              href="/resources"
              className="border-2 border-golden-sun text-golden-sun px-8 py-3 rounded-xl font-semibold hover:bg-golden-sun hover:text-atlantic-blue transition-colors inline-block"
            >
              View Resources
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}