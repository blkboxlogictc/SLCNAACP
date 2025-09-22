import { useState } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Briefcase, AlertTriangle, Send, Upload } from "lucide-react";

export default function EmploymentDiscriminationForm() {
  const [formData, setFormData] = useState({
    // Section I - Personal Information
    affirmationName: '',
    firstName: '',
    middleName: '',
    lastName: '',
    dateOfBirth: '',
    sex: '',
    email: '',
    cellPhone: '',
    homePhone: '',
    workPhone: '',
    race: '',
    nativeCountry: '',
    streetAddress: '',
    city: '',
    state: '',
    zipCode: '',
    
    // Section II - Discrimination Types
    discriminationType: [] as string[],
    employmentPractices: [] as string[],
    
    // Section III - Who Discriminated
    whoDiscriminated: '',
    personFullName: '',
    personTitle: '',
    otherPartiesNames: '',
    otherPartiesTitle: '',
    employerName: '',
    employerStreetAddress: '',
    employerCity: '',
    employerState: '',
    employerZipCode: '',
    incidentDate: '',
    incidentTime: '',
    incidentLocation: '',
    
    // Section IV - Government Agency
    filedWithGovernment: '',
    
    // Section V - Union/Grievance
    hasUnionProcess: '',
    
    // Section VI - Attorney
    hasAttorney: '',
    
    // Section VII - Employment Status
    employmentStartDate: '',
    stillEmployed: '',
    filedUnemploymentCompensation: '',
    
    // Section VIII - Evidence
    hasEvidence: '',
    
    // Section IX - Most Recent Date
    mostRecentDate: '',
    mostRecentTime: '',
    
    // Section X - Brief Explanation
    briefExplanation: '',
    
    // Section XI - Job Information
    jobTitle: '',
    isManagement: '',
    performanceRating: '',
    everDisciplined: '',
    
    // Section XII - Desired Results
    desiredResults: '',
    
    // Section XIII - Affirmation
    fullNameSection13: '',
    residentialAddressSection13: '',
    respondentNameSection13: '',
    deadlineDateSection13: '',
    agreement1: '',
    agreement2: '',
    agreement3: '',
    agreement4: '',
    agreement5: '',
    agreement6: '',
    agreement7: '',
    agreement8: '',
    agreement9: '',
    agreedBy: '',
    dateSigned: '',
    witnessedBy: '',
    witnessDate: '',
    witnessTime: ''
  });

  const { toast } = useToast();

  const handleInputChange = (field: string, value: string | boolean | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCheckboxChange = (field: 'discriminationType' | 'employmentPractices', value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].includes(value) 
        ? prev[field].filter(item => item !== value)
        : [...prev[field], value]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation for required fields
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.cellPhone || !formData.homePhone || !formData.nativeCountry) {
      toast({
        title: "Please fill in required fields",
        description: "All required fields must be completed.",
        variant: "destructive"
      });
      return;
    }

    // Check required dropdowns
    if (!formData.filedWithGovernment || !formData.hasUnionProcess || !formData.hasAttorney || 
        !formData.stillEmployed || !formData.filedUnemploymentCompensation || !formData.hasEvidence || !formData.isManagement || !formData.everDisciplined) {
      toast({
        title: "Please complete all required sections",
        description: "All dropdown selections must be completed.",
        variant: "destructive"
      });
      return;
    }

    // Check that all agreements are accepted
    if (formData.agreement1 !== 'I agree' || formData.agreement2 !== 'I agree' || formData.agreement3 !== 'I agree' ||
        formData.agreement4 !== 'I agree' || formData.agreement5 !== 'I agree' || formData.agreement6 !== 'I agree' ||
        formData.agreement7 !== 'I agree' || formData.agreement8 !== 'I agree' || formData.agreement9 !== 'I agree') {
      toast({
        title: "Agreement Required",
        description: "You must agree to all items in Section XIII before submitting.",
        variant: "destructive"
      });
      return;
    }

    console.log('Employment discrimination complaint submitted:', formData);
    
    toast({
      title: "Complaint Submitted Successfully",
      description: "Thank you for filing your complaint. We will review your case and contact you within 5-7 business days."
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-atlantic-blue text-soft-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Employment Discrimination Complaint Form</h1>
            <p className="text-xl text-golden-sun max-w-3xl mx-auto">
              Official NAACP Employment Discrimination Affidavit and Complaint Form
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20 bg-soft-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSubmit} className="space-y-12">
            
            {/* SECTION I */}
            <div className="bg-light-sand p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-atlantic-blue mb-6">SECTION I</h3>
              <div className="mb-6 p-6 bg-white border-2 border-atlantic-blue rounded-xl">
                <p className="text-sm font-bold text-atlantic-blue mb-4">
                  PLEASE READ AND ANSWER ALL QUESTIONS. DO NOT LEAVE ANY BLANKS!
                </p>
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm text-gray-800">I,</span>
                    <Input
                      value={formData.affirmationName}
                      onChange={(e) => handleInputChange('affirmationName', e.target.value)}
                      className="inline-block w-64 h-8 text-sm"
                      placeholder="Enter your full name"
                      required
                    />
                    <span className="text-sm text-gray-800">being first duly sworn upon my oath affirm and hereby say:</span>
                  </div>
                  <p className="text-sm text-gray-800 leading-relaxed">
                    I have been given assurance by a representative of the SAINT LUCIE COUNTY BRANCH OF THE NATIONAL ASSOCIATION FOR THE ADVANCEMENT OF COLORED PEOPLE (NAACP) that this Affidavit will be considered confidential by the NAACP and will not be disclosed as long as the case remains open unless it becomes necessary for the NAACP to produce the Affidavit in a formal proceeding. Upon the closing of this case, the Affidavit may be subject to disclosure in accordance with the policy of the Branch. Completing this form does not constitute filing an official complaint with a legal authority. At this time, the NAACP is only seeking information to assist you concerning this complaint.
                  </p>
                </div>
              </div>
              
              <div className="grid md:grid-cols-3 gap-4 mb-6">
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
                  <Label htmlFor="middleName">Middle Name</Label>
                  <Input
                    id="middleName"
                    value={formData.middleName}
                    onChange={(e) => handleInputChange('middleName', e.target.value)}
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
              </div>

              <div className="grid md:grid-cols-2 gap-6">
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
                  <div className="flex space-x-4 mt-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="sex"
                        value="Male"
                        checked={formData.sex === 'Male'}
                        onChange={(e) => handleInputChange('sex', e.target.value)}
                        className="mr-2"
                      />
                      Male
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="sex"
                        value="Female"
                        checked={formData.sex === 'Female'}
                        onChange={(e) => handleInputChange('sex', e.target.value)}
                        className="mr-2"
                      />
                      Female
                    </label>
                  </div>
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
                    placeholder="(201) 555-0123"
                    value={formData.cellPhone}
                    onChange={(e) => handleInputChange('cellPhone', e.target.value)}
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="homePhone">Home Phone *</Label>
                  <Input
                    id="homePhone"
                    type="tel"
                    placeholder="(201) 555-0123"
                    value={formData.homePhone}
                    onChange={(e) => handleInputChange('homePhone', e.target.value)}
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="workPhone">Work Phone Number</Label>
                  <Input
                    id="workPhone"
                    type="tel"
                    placeholder="(201) 555-0123"
                    value={formData.workPhone}
                    onChange={(e) => handleInputChange('workPhone', e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="race">Race</Label>
                  <Input
                    id="race"
                    value={formData.race}
                    onChange={(e) => handleInputChange('race', e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="nativeCountry">Native Country *</Label>
                  <Input
                    id="nativeCountry"
                    placeholder="In what Country were you born?"
                    value={formData.nativeCountry}
                    onChange={(e) => handleInputChange('nativeCountry', e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-6">
                <div className="md:col-span-2">
                  <Label htmlFor="streetAddress">Street Address</Label>
                  <Input
                    id="streetAddress"
                    placeholder="Give detail information regarding your home address, if multi-dwelling unit add Apt. number"
                    value={formData.streetAddress}
                    onChange={(e) => handleInputChange('streetAddress', e.target.value)}
                  />
                </div>
                
                <div>
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    value={formData.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                  />
                </div>
                
                <div>
                  <Label htmlFor="state">State</Label>
                  <Input
                    id="state"
                    value={formData.state}
                    onChange={(e) => handleInputChange('state', e.target.value)}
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
            </div>

            {/* SECTION II */}
            <div className="bg-light-sand p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-atlantic-blue mb-6">SECTION II</h3>
              <p className="text-sm font-semibold text-gray-700 mb-4">PLEASE READ AND ANSWER ALL QUESTIONS. DO NOT LEAVE ANY BLANKS!</p>
              <p className="text-lg font-semibold text-atlantic-blue mb-6">COMPLAINT OF DISCRIMINATION NON-EMPLOYMENT RELATED INCIDENTS DETAILS</p>
              
              <div className="mb-8">
                <p className="font-semibold text-gray-700 mb-4">IF YOU ARE ALLEGING DISCRIMINATION, PLEASE CHECK ALL THAT APPLY:</p>
                <div className="grid md:grid-cols-2 gap-3">
                  {['Race Or Color', 'Religion', 'Sex', 'Age', 'Handicapped Status'].map((type) => (
                    <label key={type} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={formData.discriminationType.includes(type)}
                        onChange={() => handleCheckboxChange('discriminationType', type)}
                        className="w-4 h-4 text-atlantic-blue border-gray-300 rounded focus:ring-atlantic-blue"
                      />
                      <span className="text-sm">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-semibold text-gray-700 mb-4">IF YOU ARE ALLEGING UNLAWFUL EMPLOYMENT PRACTICES, PLEASE CHECK ALL THAT APPLY:</p>
                <div className="grid md:grid-cols-2 gap-3">
                  {[
                    'Reprisal/Retaliation', 
                    'Unlawful Hiring', 
                    'Promotion', 
                    'Firing', 
                    'Wages/Salary/Pay', 
                    'Other Terms And Conditions Of Employment', 
                    'Pregnancy Discrimination Act'
                  ].map((practice) => (
                    <label key={practice} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={formData.employmentPractices.includes(practice)}
                        onChange={() => handleCheckboxChange('employmentPractices', practice)}
                        className="w-4 h-4 text-atlantic-blue border-gray-300 rounded focus:ring-atlantic-blue"
                      />
                      <span className="text-sm">{practice}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* SECTION III */}
            <div className="bg-light-sand p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-atlantic-blue mb-6">SECTION III</h3>
              <p className="text-sm font-semibold text-gray-700 mb-4">PLEASE READ AND ANSWER ALL QUESTIONS. DO NOT LEAVE ANY BLANKS!</p>
              
              <div className="space-y-6">
                <div>
                  <Label htmlFor="whoDiscriminated">WHO DISCRIMINATED AGAINST YOU? *</Label>
                  <Textarea
                    id="whoDiscriminated"
                    placeholder="Please provide details of your complaint (Give full name/s of the individual/s and their job titles; also, the name and address of the Employer, Labor Organization, Employment Agency, Apprenticeship Committee, Licensing Agency, and its owner, President/CEO's name; etc. List/name all)"
                    value={formData.whoDiscriminated}
                    onChange={(e) => handleInputChange('whoDiscriminated', e.target.value)}
                    rows={4}
                    maxLength={2000}
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">{formData.whoDiscriminated.length} of 2000 max words.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="personFullName">Person's Full Name</Label>
                    <Input
                      id="personFullName"
                      value={formData.personFullName}
                      onChange={(e) => handleInputChange('personFullName', e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="personTitle">Title</Label>
                    <Input
                      id="personTitle"
                      value={formData.personTitle}
                      onChange={(e) => handleInputChange('personTitle', e.target.value)}
                    />
                  </div>

                  <div>
                    <Label htmlFor="otherPartiesNames">If Any, Other Parties Full Names</Label>
                    <Input
                      id="otherPartiesNames"
                      value={formData.otherPartiesNames}
                      onChange={(e) => handleInputChange('otherPartiesNames', e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="otherPartiesTitle">Title</Label>
                    <Input
                      id="otherPartiesTitle"
                      value={formData.otherPartiesTitle}
                      onChange={(e) => handleInputChange('otherPartiesTitle', e.target.value)}
                    />
                  </div>

                  <div>
                    <Label htmlFor="employerName">Employer's Name</Label>
                    <Input
                      id="employerName"
                      value={formData.employerName}
                      onChange={(e) => handleInputChange('employerName', e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="employerStreetAddress">Employer's Street Address</Label>
                    <Input
                      id="employerStreetAddress"
                      value={formData.employerStreetAddress}
                      onChange={(e) => handleInputChange('employerStreetAddress', e.target.value)}
                    />
                  </div>

                  <div>
                    <Label htmlFor="employerCity">City</Label>
                    <Input
                      id="employerCity"
                      value={formData.employerCity}
                      onChange={(e) => handleInputChange('employerCity', e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="employerState">State</Label>
                    <Input
                      id="employerState"
                      value={formData.employerState}
                      onChange={(e) => handleInputChange('employerState', e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="employerZipCode">Zip Code</Label>
                    <Input
                      id="employerZipCode"
                      value={formData.employerZipCode}
                      onChange={(e) => handleInputChange('employerZipCode', e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="incidentDate">Date</Label>
                    <Input
                      id="incidentDate"
                      type="date"
                      value={formData.incidentDate}
                      onChange={(e) => handleInputChange('incidentDate', e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="incidentTime">Time</Label>
                    <Input
                      id="incidentTime"
                      type="time"
                      value={formData.incidentTime}
                      onChange={(e) => handleInputChange('incidentTime', e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="incidentLocation">Location of the incident</Label>
                  <Input
                    id="incidentLocation"
                    placeholder="Detailed give detail information if different from the employer's address"
                    value={formData.incidentLocation}
                    onChange={(e) => handleInputChange('incidentLocation', e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* SECTION IV */}
            <div className="bg-light-sand p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-atlantic-blue mb-6">SECTION IV</h3>
              <p className="text-sm font-semibold text-gray-700 mb-4">PLEASE READ AND ANSWER ALL QUESTIONS. DO NOT LEAVE ANY BLANKS!</p>
              
              <div>
                <Label htmlFor="filedWithGovernment">Have You Filed A Complaint With Any Governmental Agency? *</Label>
                <select
                  id="filedWithGovernment"
                  value={formData.filedWithGovernment}
                  onChange={(e) => handleInputChange('filedWithGovernment', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue mt-2"
                  required
                >
                  <option value="">Choose One</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>
            </div>

            {/* SECTION V */}
            <div className="bg-light-sand p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-atlantic-blue mb-6">SECTION V</h3>
              <p className="text-sm font-semibold text-gray-700 mb-4">PLEASE READ AND ANSWER ALL QUESTIONS. DO NOT LEAVE ANY BLANKS!</p>
              
              <div>
                <Label htmlFor="hasUnionProcess">Does the Employer Have a Union, Grievance or Fair-Hearing Process? *</Label>
                <select
                  id="hasUnionProcess"
                  value={formData.hasUnionProcess}
                  onChange={(e) => handleInputChange('hasUnionProcess', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue mt-2"
                  required
                >
                  <option value="">Choose One</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>
            </div>

            {/* SECTION VI */}
            <div className="bg-light-sand p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-atlantic-blue mb-6">SECTION VI</h3>
              <p className="text-sm font-semibold text-gray-700 mb-4">PLEASE READ AND ANSWER ALL QUESTIONS. DO NOT LEAVE ANY BLANKS!</p>
              
              <div>
                <Label htmlFor="hasAttorney">Have You Retained An Attorney Regarding This Case? *</Label>
                <select
                  id="hasAttorney"
                  value={formData.hasAttorney}
                  onChange={(e) => handleInputChange('hasAttorney', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue mt-2"
                  required
                >
                  <option value="">Choose One</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>
            </div>

            {/* SECTION VII */}
            <div className="bg-light-sand p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-atlantic-blue mb-6">SECTION VII</h3>
              <p className="text-sm font-semibold text-gray-700 mb-4">PLEASE READ AND ANSWER ALL QUESTIONS. DO NOT LEAVE ANY BLANKS!</p>
              
              <div className="space-y-6">
                <div>
                  <Label htmlFor="employmentStartDate">If You Were Employed With This Company, What Date Did You Begin Your Employment?</Label>
                  <Input
                    id="employmentStartDate"
                    type="date"
                    placeholder="Enter Employment date"
                    value={formData.employmentStartDate}
                    onChange={(e) => handleInputChange('employmentStartDate', e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="stillEmployed">Are You Still Employed With This Company? *</Label>
                  <select
                    id="stillEmployed"
                    value={formData.stillEmployed}
                    onChange={(e) => handleInputChange('stillEmployed', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue mt-2"
                    required
                  >
                    <option value="">Choose One</option>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="filedUnemploymentCompensation">If not employed, have you filed for employment compensation? *</Label>
                  <select
                    id="filedUnemploymentCompensation"
                    value={formData.filedUnemploymentCompensation}
                    onChange={(e) => handleInputChange('filedUnemploymentCompensation', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue mt-2"
                    required
                  >
                    <option value="">Choose One</option>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                    <option value="N/A - Still Employed">N/A - Still Employed</option>
                  </select>
                </div>
              </div>
            </div>

            {/* SECTION VIII */}
            <div className="bg-light-sand p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-atlantic-blue mb-6">SECTION VIII</h3>
              <p className="text-sm font-semibold text-gray-700 mb-4">PLEASE READ AND ANSWER ALL QUESTIONS. DO NOT LEAVE ANY BLANKS!</p>
              
              <div>
                <Label htmlFor="hasEvidence">Do You Have Evidence and/or Witnesses To Support Your Allegations? *</Label>
                <select
                  id="hasEvidence"
                  value={formData.hasEvidence}
                  onChange={(e) => handleInputChange('hasEvidence', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue mt-2"
                  required
                >
                  <option value="">Choose One</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>
            </div>

            {/* SECTION IX */}
            <div className="bg-light-sand p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-atlantic-blue mb-6">SECTION IX</h3>
              <p className="text-sm font-semibold text-gray-700 mb-4">PLEASE READ AND ANSWER ALL QUESTIONS. DO NOT LEAVE ANY BLANKS!</p>
              
              <p className="font-semibold text-gray-700 mb-4">The Actual Date Or The Most Recent Date On Which This Discrimination Occurred</p>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="mostRecentDate">Date</Label>
                  <Input
                    id="mostRecentDate"
                    type="date"
                    value={formData.mostRecentDate}
                    onChange={(e) => handleInputChange('mostRecentDate', e.target.value)}
                  />
                </div>
                
                <div>
                  <Label htmlFor="mostRecentTime">Time</Label>
                  <Input
                    id="mostRecentTime"
                    type="time"
                    value={formData.mostRecentTime}
                    onChange={(e) => handleInputChange('mostRecentTime', e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* SECTION X */}
            <div className="bg-light-sand p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-atlantic-blue mb-6">SECTION X</h3>
              <p className="text-sm font-semibold text-gray-700 mb-4">PLEASE READ AND ANSWER ALL QUESTIONS. DO NOT LEAVE ANY BLANKS!</p>
              
              <div>
                <Label htmlFor="briefExplanation">Explain Briefly What Unfair incident Was Done to You</Label>
                <p className="text-sm text-gray-600 mb-2">(Please State Pertinent Information Only):</p>
                <Textarea
                  id="briefExplanation"
                  placeholder="Provide a brief explanation of the discrimination incident..."
                  value={formData.briefExplanation}
                  onChange={(e) => handleInputChange('briefExplanation', e.target.value)}
                  rows={6}
                  maxLength={3000}
                />
                <p className="text-xs text-gray-500 mt-1">{formData.briefExplanation.length} of 3000 max characters.</p>
              </div>
            </div>

            {/* SECTION XI */}
            <div className="bg-light-sand p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-atlantic-blue mb-6">SECTION XI</h3>
              <p className="text-sm font-semibold text-gray-700 mb-4">PLEASE READ AND ANSWER ALL QUESTIONS. DO NOT LEAVE ANY BLANKS!</p>
              
              <div className="space-y-6">
                <div>
                  <Label htmlFor="jobTitle">What Was Your Job Title?</Label>
                  <Input
                    id="jobTitle"
                    value={formData.jobTitle}
                    onChange={(e) => handleInputChange('jobTitle', e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="isManagement">Were You In Management? *</Label>
                  <select
                    id="isManagement"
                    value={formData.isManagement}
                    onChange={(e) => handleInputChange('isManagement', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue mt-2"
                    required
                  >
                    <option value="">Choose One</option>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="performanceRating">What Was Your Performance Rating?</Label>
                  <Input
                    id="performanceRating"
                    placeholder="e.g., Excellent, Good, Satisfactory, Needs Improvement"
                    value={formData.performanceRating}
                    onChange={(e) => handleInputChange('performanceRating', e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="everDisciplined">Were You Ever Disciplined? *</Label>
                  <select
                    id="everDisciplined"
                    value={formData.everDisciplined}
                    onChange={(e) => handleInputChange('everDisciplined', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue mt-2"
                    required
                  >
                    <option value="">Choose One</option>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                </div>
              </div>
            </div>

            {/* SECTION XII */}
            <div className="bg-light-sand p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-atlantic-blue mb-6">SECTION XII</h3>
              <p className="text-sm font-semibold text-gray-700 mb-4">PLEASE READ AND ANSWER ALL QUESTIONS. DO NOT LEAVE ANY BLANKS!</p>
              
              <div>
                <Label htmlFor="desiredResults">What Results Are You Seeking?</Label>
                <p className="text-sm text-gray-600 mb-2">(Be Specific):</p>
                <Textarea
                  id="desiredResults"
                  placeholder="Describe the specific outcomes you are seeking through this complaint..."
                  value={formData.desiredResults}
                  onChange={(e) => handleInputChange('desiredResults', e.target.value)}
                  rows={4}
                  maxLength={1500}
                />
                <p className="text-xs text-gray-500 mt-1">{formData.desiredResults.length} of 1500 max characters.</p>
              </div>
            </div>

            {/* SECTION XIII */}
            <div className="bg-light-sand p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-atlantic-blue mb-6">SECTION XIII</h3>
              <p className="text-sm font-bold text-atlantic-blue mb-6">PLEASE READ AND ANSWER ALL QUESTIONS. DO NOT LEAVE ANY BLANKS!</p>
              
              <div className="space-y-8">
                {/* Affirmation Statement */}
                <div className="p-6 bg-white border-2 border-atlantic-blue rounded-xl">
                  <p className="text-sm text-gray-800 leading-relaxed mb-6">
                    I AFFIRM THAT I HAVE, ON MY OWN, MADE WRITTEN THE FOREGOING CHARGE AND HAVE HAD AMPLE OPPORTUNITY TO MAKE CORRECTIONS. ALSO, I AFFIRM THAT ALL OF THE INFORMATION AND STATEMENTS I SUPPLIED IN THIS COMPLAINT TO THE NAACP ARE FACTS, TRUE, AND CORRECT TO THE BEST OF MY KNOWLEDGE, INFORMATION, AND BELIEF. FURTHER, I AFFIRM THAT NONE OF THE AFOREMENTIONED IS OF FABRICATED OR FRIVOLOUS NATURE. IN CONSIDERATION OF SUCH DISCLOSURE, I HEREBY RELEASE AND HOLD HARMLESS THE NAACP AND ANY OF ITS REPRESENTATIVES FROM ANY AND ALL LIABILITY WHICH MAY ARISE THEREFROM.
                  </p>
                  
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm text-gray-800">I,</span>
                      <Input
                        value={formData.fullNameSection13}
                        onChange={(e) => handleInputChange('fullNameSection13', e.target.value)}
                        className="inline-block w-64 h-8 text-sm"
                        placeholder="Enter Full Name"
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <p className="text-sm text-gray-800">The Complainant and undersigned, reside at:</p>
                      <Input
                        value={formData.residentialAddressSection13}
                        onChange={(e) => handleInputChange('residentialAddressSection13', e.target.value)}
                        placeholder="Enter your residential address here"
                        className="w-full"
                        required
                      />
                    </div>
                    
                    <p className="text-sm text-gray-800 mt-4">
                      By placing my initials to the left of each numbered item below and my signature at the end of this document, I affirm that I understand it and agree with it in full.
                    </p>
                  </div>
                </div>

                {/* Required Agreements */}
                <div className="space-y-6 p-6 bg-white border-2 border-atlantic-blue rounded-xl">
                  <div className="space-y-6">
                    {/* Agreement 1 */}
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <p className="text-sm text-gray-800 leading-relaxed">
                          <span className="font-semibold">1.</span> I have completed and submitted to THE SAINT LUCIE COUNTY BRANCH NAACP a Complaint of Discrimination directed against:
                        </p>
                      </div>
                      <Input
                        value={formData.respondentNameSection13}
                        onChange={(e) => handleInputChange('respondentNameSection13', e.target.value)}
                        placeholder="Respondent's Name"
                        className="w-full mt-2"
                        required
                      />
                      <select
                        value={formData.agreement1}
                        onChange={(e) => handleInputChange('agreement1', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue mt-2"
                        required
                      >
                        <option value="">Choose One</option>
                        <option value="I agree">I agree</option>
                        <option value="I disagree">I disagree</option>
                      </select>
                    </div>

                    {/* Agreement 2 */}
                    <div className="space-y-3">
                      <p className="text-sm text-gray-800 leading-relaxed">
                        <span className="font-semibold">2.</span> I understand that the NAACP is a private, non-profit, voluntary organization. It is not a government agency. Filing a complaint with the NAACP is not the same as filing a complaint with an administrative agency or filing a suit in a complaint with an administrative agency, or filing a lawsuit in a court of law. Whatever rights I have to file a complaint with an administrative agency or to file a civil lawsuit is completely unaffected by whether or not I have filed my complaint with the NAACP.
                      </p>
                      <select
                        value={formData.agreement2}
                        onChange={(e) => handleInputChange('agreement2', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue"
                        required
                      >
                        <option value="">Choose One</option>
                        <option value="I agree">I agree</option>
                        <option value="I disagree">I disagree</option>
                      </select>
                    </div>

                    {/* Agreement 3 */}
                    <div className="space-y-3">
                      <p className="text-sm text-gray-800 leading-relaxed">
                        <span className="font-semibold">3.</span> The deadline by which I must file my complaint or lawsuit with the appropriate source is:
                      </p>
                      <Input
                        type="date"
                        value={formData.deadlineDateSection13}
                        onChange={(e) => handleInputChange('deadlineDateSection13', e.target.value)}
                        className="w-full mt-2"
                        placeholder="Enter Deadline Date Here"
                      />
                      <p className="text-sm text-gray-800 leading-relaxed mt-2">
                        If I do not file my complaint or lawsuit by that time, I may have no right to a recovery from any harm from the Respondent.
                      </p>
                      <select
                        value={formData.agreement3}
                        onChange={(e) => handleInputChange('agreement3', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue"
                        required
                      >
                        <option value="">Choose One</option>
                        <option value="I agree">I agree</option>
                        <option value="I disagree">I disagree</option>
                      </select>
                    </div>

                    {/* Agreement 4 */}
                    <div className="space-y-3">
                      <p className="text-sm text-gray-800 leading-relaxed">
                        <span className="font-semibold">4.</span> I have authorized the NAACP to investigate my complaint, AND to attempt to mediate my complaint with Respondent and /or Respondent's representatives in order to explore the possibility of settlement; AND if there is no settlement, to provide me with a referral list of lawyers who my consider representing me in litigation against the Respondent.
                      </p>
                      <select
                        value={formData.agreement4}
                        onChange={(e) => handleInputChange('agreement4', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue"
                        required
                      >
                        <option value="">Choose One</option>
                        <option value="I agree">I agree</option>
                        <option value="I disagree">I disagree</option>
                      </select>
                    </div>

                    {/* Agreement 5 */}
                    <div className="space-y-3">
                      <p className="text-sm text-gray-800 leading-relaxed">
                        <span className="font-semibold">5.</span> I will provide the NAACP copies (not originals) of whatever documents I have to support the complaint. If I request in writing that some of the material held be in confidence, the NAACP will hold it in confidence; otherwise, the NAACP may share it with the Respondent(s) or with state or federal anti-discrimination agencies.
                      </p>
                      <select
                        value={formData.agreement5}
                        onChange={(e) => handleInputChange('agreement5', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue"
                        required
                      >
                        <option value="">Choose One</option>
                        <option value="I agree">I agree</option>
                        <option value="I disagree">I disagree</option>
                      </select>
                    </div>

                    {/* Agreement 6 */}
                    <div className="space-y-3">
                      <p className="text-sm text-gray-800 leading-relaxed">
                        <span className="font-semibold">6.</span> If the NAACP mediates my complaint with Respondent, I will refrain from filing my complaint with a state or federal anti-discrimination agency, or filing a lawsuit while the mediation is in progress. However, I am free at any time, after notifying the NAACP of my intentions, to terminate the mediation and file my complaint with at state or federal antidiscrimination agency, or file a lawsuit. If the mediation is non-binding, I am not required to accept a settlement with the Respondent(s).
                      </p>
                      <select
                        value={formData.agreement6}
                        onChange={(e) => handleInputChange('agreement6', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue"
                        required
                      >
                        <option value="">Choose One</option>
                        <option value="I agree">I agree</option>
                        <option value="I disagree">I disagree</option>
                      </select>
                    </div>

                    {/* Agreement 7 */}
                    <div className="space-y-3">
                      <p className="text-sm text-gray-800 leading-relaxed">
                        <span className="font-semibold">7.</span> I agree that if I accept a settlement with the Respondent(s), I will be required to sign a release of Claims against a Respondent(s), and I will honor the terms and conditions of such a Release and Claim.
                      </p>
                      <select
                        value={formData.agreement7}
                        onChange={(e) => handleInputChange('agreement7', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue"
                        required
                      >
                        <option value="">Choose One</option>
                        <option value="I agree">I agree</option>
                        <option value="I disagree">I disagree</option>
                      </select>
                    </div>

                    {/* Agreement 8 */}
                    <div className="space-y-3">
                      <p className="text-sm text-gray-800 leading-relaxed">
                        <span className="font-semibold">8.</span> I understand that the NAACP is a Civil Rights Organization, not a law firm, and cannot provide me with legal advice or legal representation. Although some of its members and volunteers are lawyers, they represent the NAACP and not me personally.
                      </p>
                      <select
                        value={formData.agreement8}
                        onChange={(e) => handleInputChange('agreement8', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue"
                        required
                      >
                        <option value="">Choose One</option>
                        <option value="I agree">I agree</option>
                        <option value="I disagree">I disagree</option>
                      </select>
                    </div>

                    {/* Agreement 9 */}
                    <div className="space-y-3">
                      <p className="text-sm text-gray-800 leading-relaxed">
                        <span className="font-semibold">9.</span> I release and hold harmless the NAACP, its officers, directors, employees, agents, personal actions and actions, cause and causes of action, suits, debts, dues, sums of money, accounts, reckonings, bonds, bills, specialties, covenants, contracts, controversies, agreement, promises, variances, trespasses, damages, judgments, executions, claims, and demands whosoever, in law in equity, which I ever had, may have in the future, or which any of my personal representative, successors, heirs or assigns hereinafter can, shall or may have against the NAACP, upon or by reason of the NAACP's handling of my Complaint of Discrimination.
                      </p>
                      <select
                        value={formData.agreement9}
                        onChange={(e) => handleInputChange('agreement9', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-atlantic-blue"
                        required
                      >
                        <option value="">Choose One</option>
                        <option value="I agree">I agree</option>
                        <option value="I disagree">I disagree</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="agreedBy">Agreed to by (Full Name)</Label>
                    <Input
                      id="agreedBy"
                      placeholder="Type your full name to acknowledge agreement"
                      value={formData.agreedBy}
                      onChange={(e) => handleInputChange('agreedBy', e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="dateSigned">Date</Label>
                    <Input
                      id="dateSigned"
                      type="date"
                      value={formData.dateSigned}
                      onChange={(e) => handleInputChange('dateSigned', e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <Label htmlFor="witnessedBy">Witnessed by (if applicable)</Label>
                    <Input
                      id="witnessedBy"
                      placeholder="Witness full name"
                      value={formData.witnessedBy}
                      onChange={(e) => handleInputChange('witnessedBy', e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="witnessDate">Date</Label>
                    <Input
                      id="witnessDate"
                      type="date"
                      value={formData.witnessDate}
                      onChange={(e) => handleInputChange('witnessDate', e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="witnessTime">Time</Label>
                    <Input
                      id="witnessTime"
                      type="time"
                      value={formData.witnessTime}
                      onChange={(e) => handleInputChange('witnessTime', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* File Upload Section */}
            <div className="bg-light-sand p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-atlantic-blue mb-6">Supporting Documentation</h3>
              <div className="space-y-4">
                <p className="text-sm text-gray-700">
                  Please attach any supporting documentation (emails, documents, photos, etc.) that may be relevant to your complaint.
                </p>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <p className="text-sm text-gray-600 mb-2">Click to upload or drag and drop files</p>
                  <p className="text-xs text-gray-500">PDF, DOC, DOCX, JPG, PNG files up to 10MB each</p>
                  <input
                    type="file"
                    multiple
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                    className="hidden"
                    id="supportingDocs"
                  />
                  <label
                    htmlFor="supportingDocs"
                    className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer mt-4"
                  >
                    Choose Files
                  </label>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center pt-8">
              <Button 
                type="submit" 
                className="bg-atlantic-blue hover:bg-atlantic-blue/90 text-soft-white px-12 py-4 text-lg font-semibold"
              >
                <Send className="w-5 h-5 mr-2" />
                Submit Complaint
              </Button>
            </div>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}