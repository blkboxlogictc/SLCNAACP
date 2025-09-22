import { useState } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Calendar, CreditCard, User, MapPin, Phone, Mail, Vote } from "lucide-react";

export default function MembershipApplication() {
  const [formData, setFormData] = useState({
    title: "",
    firstName: "",
    middleInitial: "",
    lastName: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    unitAffiliation: "",
    currentMembershipNo: "",
    phoneNo: "",
    emailAddress: "",
    registeredVoter: "",
    membershipType: "",
    dateOfBirth: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.firstName || !formData.lastName || !formData.address || !formData.city ||
        !formData.state || !formData.zip || !formData.phoneNo || !formData.emailAddress ||
        !formData.membershipType) {
      alert("Please fill in all required fields.");
      return;
    }
    
    // Redirect to payment options page with membership data
    const membershipData = encodeURIComponent(JSON.stringify(formData));
    window.location.href = `/payment-options?data=${membershipData}`;
  };

  const membershipTypes = [
    {
      category: "Regular Annual Membership",
      options: [
        { id: "regular-adult", label: "Regular Adult (Ages 21 & older)", price: "$30*" },
        { id: "youth-with-crisis", label: "Youth with Crisis Magazine (Ages 20 & under)", price: "$15*" },
        { id: "youth-without-crisis", label: "Youth without Crisis Magazine (Ages 17 & under)", price: "$10" },
        { id: "annual-corporate", label: "Annual Corporate", price: "$5,000*" }
      ]
    },
    {
      category: "Lifetime Membership",
      options: [
        { id: "junior-life", label: "Junior Life (Ages 13 & under) - Payable in annual installments of $25 or more", price: "$100**" },
        { id: "bronze-life", label: "Bronze Life (Ages 17 & under) - Payable in annual installments of $50 or more", price: "$400**" },
        { id: "silver-life", label: "Silver Life - Payable in annual installments of $75 or more", price: "$750**" },
        { id: "gold-life", label: "Gold Life - Payable in installments of $150 or more", price: "$1,500**" },
        { id: "diamond-life", label: "Diamond Life - Payable in installments of $250 or more", price: "$2,500**" }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-atlantic-blue text-soft-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Membership Application</h1>
            <p className="text-xl md:text-2xl text-golden-sun max-w-3xl mx-auto">
              Join the NAACP Saint Lucie County Branch and be part of the fight for civil rights and social justice
            </p>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-20 bg-light-sand">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSubmit} className="bg-soft-white rounded-2xl shadow-xl p-8">
            
            {/* Member Information Section */}
            <div className="mb-12">
              <div className="bg-atlantic-blue text-soft-white p-4 rounded-t-xl">
                <h2 className="text-2xl font-bold flex items-center">
                  <User className="w-6 h-6 mr-3" />
                  MEMBER INFORMATION
                  <span className="text-sm font-normal ml-4 text-golden-sun">(please print clearly)</span>
                </h2>
              </div>
              <div className="p-6 border border-gray-200 rounded-b-xl bg-white">
                
                {/* Title and Name Row */}
                <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                    <select
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden-sun focus:border-transparent"
                    >
                      <option value="">Select</option>
                      <option value="Mr.">Mr.</option>
                      <option value="Mrs.">Mrs.</option>
                      <option value="Ms.">Ms.</option>
                      <option value="Miss">Miss</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden-sun focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">M.I.</label>
                    <input
                      type="text"
                      name="middleInitial"
                      value={formData.middleInitial}
                      onChange={handleInputChange}
                      maxLength={1}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden-sun focus:border-transparent"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden-sun focus:border-transparent"
                      required
                    />
                  </div>
                </div>

                {/* Address Row */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden-sun focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Apt./Suite</label>
                    <input
                      type="text"
                      name="aptSuite"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden-sun focus:border-transparent"
                    />
                  </div>
                </div>

                {/* City, State, Zip Row */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden-sun focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden-sun focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Zip</label>
                    <input
                      type="text"
                      name="zip"
                      value={formData.zip}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden-sun focus:border-transparent"
                      required
                    />
                  </div>
                </div>

                {/* Unit/Affiliation and Current Membership Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Unit Affiliation <span className="text-gray-500">(optional)</span></label>
                    <input
                      type="text"
                      name="unitAffiliation"
                      value={formData.unitAffiliation}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden-sun focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Current Membership No. <span className="text-gray-500">(if renewal - optional)</span></label>
                    <input
                      type="text"
                      name="currentMembershipNo"
                      value={formData.currentMembershipNo}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden-sun focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Phone and Email Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone No.</label>
                    <input
                      type="tel"
                      name="phoneNo"
                      value={formData.phoneNo}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden-sun focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                    <input
                      type="email"
                      name="emailAddress"
                      value={formData.emailAddress}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden-sun focus:border-transparent"
                      required
                    />
                  </div>
                </div>

                {/* Registered Voter */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Are You A Registered Voter?</label>
                  <div className="flex space-x-4">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="registeredVoter"
                        value="Yes"
                        onChange={handleInputChange}
                        className="mr-2"
                      />
                      Yes
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="registeredVoter"
                        value="No"
                        onChange={handleInputChange}
                        className="mr-2"
                      />
                      No
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Membership Type Section */}
            <div className="mb-12">
              <div className="bg-atlantic-blue text-soft-white p-4 rounded-t-xl">
                <h2 className="text-2xl font-bold">MEMBERSHIP TYPE <span className="text-sm font-normal text-golden-sun">(please check one)</span></h2>
              </div>
              <div className="p-6 border border-gray-200 rounded-b-xl bg-white">
                {membershipTypes.map((category, categoryIndex) => (
                  <div key={categoryIndex} className="mb-8">
                    <h3 className="text-lg font-semibold text-atlantic-blue mb-4 border-b-2 border-golden-sun pb-2">
                      {category.category}
                    </h3>
                    <div className="space-y-4">
                      {category.options.map((option) => (
                        <label key={option.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-light-sand transition-colors cursor-pointer">
                          <input
                            type="radio"
                            name="membershipType"
                            value={option.id}
                            onChange={handleInputChange}
                            className="mt-1"
                          />
                          <div className="flex-1">
                            <div className="flex justify-between items-start">
                              <span className="text-gray-800">{option.label}</span>
                              <span className="font-bold text-atlantic-blue">{option.price}</span>
                            </div>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
                
                {/* Date of Birth for Youth Memberships */}
                {(formData.membershipType === 'junior-life' || formData.membershipType === 'bronze-life') && (
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
                    <input
                      type="date"
                      name="dateOfBirth"
                      value={formData.dateOfBirth}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-golden-sun focus:border-transparent"
                      required
                    />
                  </div>
                )}

                <div className="mt-6 p-4 bg-light-sand rounded-lg">
                  <p className="text-sm text-gray-600 mb-2">
                    * Includes 1-year subscription to The CRISIS Magazine
                  </p>
                  <p className="text-sm text-gray-600">
                    ** Fully-paid Life Memberships include a 10-year subscription to The CRISIS Magazine
                  </p>
                  <p className="text-sm text-gray-600 mt-2">
                    *$6.00 per year of the membership fee will be applied toward your subscription to THE CRISIS
                  </p>
                </div>
              </div>
            </div>


            {/* Submit Button */}
            <div className="text-center">
              <button
                type="submit"
                className="bg-atlantic-blue text-soft-white px-12 py-4 rounded-xl text-lg font-bold hover:bg-coastal-teal transition-colors duration-300 transform hover:scale-105 shadow-lg"
              >
                Continue to Payment Options
              </button>
            </div>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}