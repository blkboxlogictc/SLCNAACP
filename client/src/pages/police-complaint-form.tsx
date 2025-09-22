import { useState } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Shield, AlertTriangle, Send, ArrowLeft, ArrowRight, User, FileText, CheckCircle } from "lucide-react";

export default function PoliceComplaintForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1: Contact Information
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    sex: '',
    email: '',
    cellPhone: '',
    homePhone: '',
    workPhone: '',
    zipCode: '',
    
    // Step 2: Police Incident Information
    complaintType: '',
    incidentDate: '',
    incidentTime: '',
    incidentLocation: '',
    policeAgency: '',
    officerNames: '',
    officerDetails: '',
    warrantsPresented: '',
    reasonForStop: '',
    handcuffed: '',
    injuries: '',
    medicalAttention: '',
    arrested: '',
    ticketsIssued: '',
    chargesDetails: '',
    finalAction: '',
    witnesses: '',
    witnessDetails: '',
    priorIncidents: '',
    complaintFiled: '',
    attorneyContacted: '',
    criminalHistory: '',
    isMember: '',
    swornStatement: '',
    naacpPresent: '',
    detailedDescription: '',
    
    // Step 3: Agreement
    agreeToTerms: false
  });

  const { toast } = useToast();

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (currentStep === 1) {
      // Validate Step 1
      if (!formData.firstName || !formData.lastName || !formData.email || !formData.cellPhone) {
        toast({
          title: "Please fill in required fields",
          description: "Name, email, and cell phone are required.",
          variant: "destructive"
        });
        return;
      }
    }
    
    if (currentStep === 2) {
      // Validate Step 2
      if (!formData.detailedDescription || !formData.incidentLocation) {
        toast({
          title: "Please fill in required fields",
          description: "Incident location and detailed description are required.",
          variant: "destructive"
        });
        return;
      }
    }
    
    setCurrentStep(prev => Math.min(prev + 1, 3));
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.agreeToTerms) {
      toast({
        title: "Agreement Required",
        description: "You must agree to the terms before submitting.",
        variant: "destructive"
      });
      return;
    }

    // Here you would typically send the form data to your backend
    console.log('Police complaint submitted:', formData);
    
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
      workPhone: '',
      zipCode: '',
      complaintType: '',
      incidentDate: '',
      incidentTime: '',
      incidentLocation: '',
      policeAgency: '',
      officerNames: '',
      officerDetails: '',
      warrantsPresented: '',
      reasonForStop: '',
      handcuffed: '',
      injuries: '',
      medicalAttention: '',
      arrested: '',
      ticketsIssued: '',
      chargesDetails: '',
      finalAction: '',
      witnesses: '',
      witnessDetails: '',
      priorIncidents: '',
      complaintFiled: '',
      attorneyContacted: '',
      criminalHistory: '',
      isMember: '',
      swornStatement: '',
      naacpPresent: '',
      detailedDescription: '',
      agreeToTerms: false
    });
    setCurrentStep(1);
  };

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center mb-8">
      {[1, 2, 3].map((step) => (
        <div key={step} className="flex items-center">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
            step === currentStep ? 'bg-atlantic-blue text-soft-white' :
            step < currentStep ? 'bg-golden-sun text-atlantic-blue' :
            'bg-gray-300 text-gray-600'
          }`}>
            {step < currentStep ? <CheckCircle className="w-5 h-5" /> : step}
          </div>
          {step < 3 && (
            <div className={`w-12 h-1 ${step < currentStep ? 'bg-golden-sun' : 'bg-gray-300'}`} />
          )}
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-atlantic-blue text-soft-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Police Complaint Form</h1>
            <p className="text-xl text-golden-sun max-w-3xl mx-auto">
              Report police misconduct and seek assistance from our Legal Redress Committee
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
                <h2 className="text-2xl font-bold text-atlantic-blue mb-4">Police Complaint Center</h2>
                <div className="space-y-3 text-gray-700">
                  <p>
                    To conduct a complete and thorough investigation of your complaint, we need you to answer the following questions. 
                    Please be as specific as possible.
                  </p>
                  <p>
                    At the NAACP's discretion, I hereby authorize the evaluation of my allegation of brutality/misconduct, 
                    and I authorize the NAACP to file a complaint as an interested third-party with the law enforcement agency I have identified.
                  </p>
                  <p>
                    I understand that the NAACP is not obligated to contact me regarding the investigation of this complaint. 
                    The NAACP is not responsible for the evaluation of this complaint by the law enforcement agency identified in this complaint.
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
          {renderStepIndicator()}
          
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Step 1: Contact Information */}
            {currentStep === 1 && (
              <div className="bg-light-sand p-8 rounded-2xl">
                <h3 className="text-2xl font-bold text-atlantic-blue mb-6 flex items-center">
                  <User className="w-6 h-6 mr-3" />
                  Step 1: Contact Information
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
                  
                  <div>
                    <Label htmlFor="workPhone">Work Phone Number</Label>
                    <Input
                      id="workPhone"
                      type="tel"
                      value={formData.workPhone}
                      onChange={(e) => handleInputChange('workPhone', e.target.value)}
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
                </div>
                
                <div className="mt-8 text-center">
                  <Button type="button" onClick={nextStep} className="bg-atlantic-blue text-soft-white hover:bg-coastal-teal px-8 py-3">
                    Next: Police Incident Information
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 2: Police Incident Information */}
            {currentStep === 2 && (
              <div className="bg-light-sand p-8 rounded-2xl">
                <h3 className="text-2xl font-bold text-atlantic-blue mb-6 flex items-center">
                  <FileText className="w-6 h-6 mr-3" />
                  Step 2: Police Incident Information
                </h3>
                
                <div className="space-y-6">
                  <div>
                    <Label htmlFor="complaintType">Please Select your complaint</Label>
                    <select
                      id="complaintType"
                      value={formData.complaintType}
                      onChange={(e) => handleInputChange('complaintType', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue"
                    >
                      <option value="">Select</option>
                      <option value="Police Misconduct">Police Misconduct</option>
                      <option value="Excessive Force">Excessive Force</option>
                      <option value="Racial Profiling">Racial Profiling</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="incidentDate">Date of the Incident</Label>
                      <Input
                        id="incidentDate"
                        type="date"
                        value={formData.incidentDate}
                        onChange={(e) => handleInputChange('incidentDate', e.target.value)}
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="incidentTime">Time of the Incident</Label>
                      <Input
                        id="incidentTime"
                        type="time"
                        value={formData.incidentTime}
                        onChange={(e) => handleInputChange('incidentTime', e.target.value)}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="incidentLocation">Location of the incident (Full Address) *</Label>
                    <Input
                      id="incidentLocation"
                      value={formData.incidentLocation}
                      onChange={(e) => handleInputChange('incidentLocation', e.target.value)}
                      placeholder="Include street address, city, state, and zip code"
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="policeAgency">Name of police agency involved</Label>
                    <Input
                      id="policeAgency"
                      value={formData.policeAgency}
                      onChange={(e) => handleInputChange('policeAgency', e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="officerNames">List the Names of the officers Involved</Label>
                    <Input
                      id="officerNames"
                      value={formData.officerNames}
                      onChange={(e) => handleInputChange('officerNames', e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="officerDetails">List any names, badge numbers, vehicle numbers and/or license plate numbers, and/or provide physical descriptions of all the officer(s) involved, including race and gender of each officer</Label>
                    <Textarea
                      id="officerDetails"
                      value={formData.officerDetails}
                      onChange={(e) => handleInputChange('officerDetails', e.target.value)}
                      rows={4}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="warrantsPresented">Did officers present any warrants as a basis for this encounter? *</Label>
                    <select
                      id="warrantsPresented"
                      value={formData.warrantsPresented}
                      onChange={(e) => handleInputChange('warrantsPresented', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue"
                    >
                      <option value="">Choose one</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                  
                  <div>
                    <Label htmlFor="reasonForStop">What was the reason for the stop or encounter as stated by the officer?</Label>
                    <Input
                      id="reasonForStop"
                      value={formData.reasonForStop}
                      onChange={(e) => handleInputChange('reasonForStop', e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="handcuffed">Were you handcuffed, fingerprinted, taped or photographed? *</Label>
                    <select
                      id="handcuffed"
                      value={formData.handcuffed}
                      onChange={(e) => handleInputChange('handcuffed', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue"
                    >
                      <option value="">Choose one</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                  
                  <div>
                    <Label htmlFor="injuries">Did you sustain any injuries? *</Label>
                    <select
                      id="injuries"
                      value={formData.injuries}
                      onChange={(e) => handleInputChange('injuries', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue"
                    >
                      <option value="">Choose one</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                  
                  <div>
                    <Label htmlFor="medicalAttention">Did you receive any medical attention? *</Label>
                    <select
                      id="medicalAttention"
                      value={formData.medicalAttention}
                      onChange={(e) => handleInputChange('medicalAttention', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue"
                    >
                      <option value="">Choose one</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                  
                  <div>
                    <Label htmlFor="arrested">Were you arrested? *</Label>
                    <select
                      id="arrested"
                      value={formData.arrested}
                      onChange={(e) => handleInputChange('arrested', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue"
                    >
                      <option value="">Choose one</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                  
                  <div>
                    <Label htmlFor="ticketsIssued">Were you issued any tickets? *</Label>
                    <select
                      id="ticketsIssued"
                      value={formData.ticketsIssued}
                      onChange={(e) => handleInputChange('ticketsIssued', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue"
                    >
                      <option value="">Choose one</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                  
                  <div>
                    <Label htmlFor="chargesDetails">If yes to either question, please list the charges filed and/or citations issued and the disposition</Label>
                    <Textarea
                      id="chargesDetails"
                      value={formData.chargesDetails}
                      onChange={(e) => handleInputChange('chargesDetails', e.target.value)}
                      rows={3}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="finalAction">What was the final action taken by the law enforcement officers? *</Label>
                    <select
                      id="finalAction"
                      value={formData.finalAction}
                      onChange={(e) => handleInputChange('finalAction', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue"
                    >
                      <option value="">Choose one</option>
                      <option value="Released with no action">Released with no action</option>
                      <option value="Arrested">Arrested</option>
                      <option value="Citation issued">Citation issued</option>
                      <option value="Warning given">Warning given</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  
                  <div>
                    <Label htmlFor="witnesses">Were there witnesses who observed the incident? *</Label>
                    <select
                      id="witnesses"
                      value={formData.witnesses}
                      onChange={(e) => handleInputChange('witnesses', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue"
                    >
                      <option value="">Choose one</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                  
                  <div className="md:col-span-2">
                    <Label htmlFor="witnessDetails">Provide full names, addresses, phone numbers, and any other identifying data</Label>
                    <Textarea
                      id="witnessDetails"
                      value={formData.witnessDetails}
                      onChange={(e) => handleInputChange('witnessDetails', e.target.value)}
                      rows={4}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="priorIncidents">Have you been the victim of excessive force or police misconduct in the past 12 months? *</Label>
                    <select
                      id="priorIncidents"
                      value={formData.priorIncidents}
                      onChange={(e) => handleInputChange('priorIncidents', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue"
                    >
                      <option value="">Choose one</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                  
                  <div>
                    <Label htmlFor="complaintFiled">Have you already tried to file a complaint or grievance with the law enforcement agency? *</Label>
                    <select
                      id="complaintFiled"
                      value={formData.complaintFiled}
                      onChange={(e) => handleInputChange('complaintFiled', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue"
                    >
                      <option value="">Choose one</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                  
                  <div>
                    <Label htmlFor="attorneyContacted">Have you contacted an attorney? *</Label>
                    <select
                      id="attorneyContacted"
                      value={formData.attorneyContacted}
                      onChange={(e) => handleInputChange('attorneyContacted', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue"
                    >
                      <option value="">Choose one</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                  
                  <div>
                    <Label htmlFor="criminalHistory">Do you have prior criminal history? *</Label>
                    <select
                      id="criminalHistory"
                      value={formData.criminalHistory}
                      onChange={(e) => handleInputChange('criminalHistory', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue"
                    >
                      <option value="">Choose one</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                  
                  <div>
                    <Label htmlFor="isMember">Are you an NAACP member? *</Label>
                    <select
                      id="isMember"
                      value={formData.isMember}
                      onChange={(e) => handleInputChange('isMember', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue"
                    >
                      <option value="">Choose one</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                  
                  <div>
                    <Label htmlFor="swornStatement">Are you willing to make a sworn statement in person? *</Label>
                    <select
                      id="swornStatement"
                      value={formData.swornStatement}
                      onChange={(e) => handleInputChange('swornStatement', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue"
                    >
                      <option value="">Choose one</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                  
                  <div>
                    <Label htmlFor="naacpPresent">Do you want NAACP representatives present when making this statement? *</Label>
                    <select
                      id="naacpPresent"
                      value={formData.naacpPresent}
                      onChange={(e) => handleInputChange('naacpPresent', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue"
                    >
                      <option value="">Choose one</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                  
                  <div>
                    <Label htmlFor="detailedDescription">Please give a detailed accounting of what happened *</Label>
                    <Textarea
                      id="detailedDescription"
                      placeholder="Provide a complete and detailed description of the incident, including what was said and done by all parties involved."
                      value={formData.detailedDescription}
                      onChange={(e) => handleInputChange('detailedDescription', e.target.value)}
                      rows={6}
                      required
                    />
                  </div>
                </div>
                
                <div className="mt-8 flex justify-between">
                  <Button type="button" onClick={prevStep} variant="outline" className="px-8 py-3">
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    Previous
                  </Button>
                  <Button type="button" onClick={nextStep} className="bg-atlantic-blue text-soft-white hover:bg-coastal-teal px-8 py-3">
                    Next: Complete & Submit
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: Complete & Submit */}
            {currentStep === 3 && (
              <div className="bg-light-sand p-8 rounded-2xl">
                <h3 className="text-2xl font-bold text-atlantic-blue mb-6 flex items-center">
                  <CheckCircle className="w-6 h-6 mr-3" />
                  Step 3: Complete & Submit
                </h3>
                
                <div className="space-y-6">
                  <div className="bg-soft-white p-6 rounded-xl">
                    <h4 className="text-lg font-semibold text-atlantic-blue mb-4">Review Your Information</h4>
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium text-gray-700">Name:</span>
                        <span className="ml-2 text-gray-600">{formData.firstName} {formData.lastName}</span>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">Email:</span>
                        <span className="ml-2 text-gray-600">{formData.email}</span>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">Phone:</span>
                        <span className="ml-2 text-gray-600">{formData.cellPhone}</span>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">Incident Location:</span>
                        <span className="ml-2 text-gray-600">{formData.incidentLocation}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-ocean-wave bg-opacity-10 p-6 rounded-xl">
                    <div className="flex items-start space-x-3">
                      <input
                        type="checkbox"
                        id="agreeToTerms"
                        checked={formData.agreeToTerms}
                        onChange={(e) => handleInputChange('agreeToTerms', e.target.checked)}
                        className="mt-1 w-4 h-4 text-atlantic-blue border-gray-300 rounded focus:ring-atlantic-blue"
                        required
                      />
                      <label htmlFor="agreeToTerms" className="text-sm text-gray-700">
                        <strong>Verification and Agreement:</strong><br />
                        I certify that the information provided in this complaint is true and accurate to the best of my knowledge. 
                        I understand that providing false information may result in the dismissal of my complaint and potential legal consequences. 
                        I authorize the NAACP to investigate this matter and file a complaint as an interested third-party with the law enforcement agency. 
                        I understand that the NAACP is not obligated to contact me regarding the investigation and is not responsible for the evaluation 
                        of this complaint by the law enforcement agency identified.
                      </label>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8 flex justify-between">
                  <Button type="button" onClick={prevStep} variant="outline" className="px-8 py-3">
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    Previous
                  </Button>
                  <Button
                    type="submit"
                    className="bg-atlantic-blue text-soft-white hover:bg-coastal-teal px-12 py-4 text-lg font-semibold"
                  >
                    <Send className="w-5 h-5 mr-3" />
                    Submit Complaint
                  </Button>
                </div>
              </div>
            )}
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}