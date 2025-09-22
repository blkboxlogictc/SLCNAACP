import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import Contact from "@/components/contact";
import { MapPin, Phone, Mail, Clock, MessageSquare, FileText, Briefcase, Shield } from "lucide-react";

export default function ContactPage() {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Office Location",
      details: [
        "NAACP Saint Lucie County Branch",
        "PO Box 3103",
        "Fort Pierce, FL 34954"
      ]
    },
    {
      icon: Phone,
      title: "Phone",
      details: [
        "Main Office: (772) 672-7357",
        "Emergency Line: (772) 672-7357",
        "Youth Programs: (772) 672-7357"
      ]
    },
    {
      icon: Mail,
      title: "Email",
      details: [
        "info@naacpslc.org",
        "president@naacpslc.org",
        "youth@naacpslc.org"
      ]
    },
    {
      icon: Clock,
      title: "Office Hours",
      details: [
        "Monday - Friday: 9:00 AM - 5:00 PM",
        "Saturday: 10:00 AM - 2:00 PM",
        "Sunday: Closed"
      ]
    }
  ];

  const departments = [
    {
      name: "General Inquiries",
      email: "info@naacpslc.org",
      description: "Questions about membership, events, or general information"
    },
    {
      name: "Legal Committee",
      email: "legal@naacpslc.org",
      description: "Civil rights issues, legal assistance, and advocacy"
    },
    {
      name: "Youth Council",
      email: "youth@naacpslc.org",
      description: "Youth programs, mentorship, and educational initiatives"
    },
    {
      name: "Media Relations",
      email: "media@naacpslc.org",
      description: "Press inquiries, interviews, and media requests"
    },
    {
      name: "Volunteer Coordination",
      email: "volunteer@naacpslc.org",
      description: "Volunteer opportunities and community service"
    },
    {
      name: "Events & Programs",
      email: "events@naacpslc.org",
      description: "Event planning, program information, and partnerships"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-atlantic-blue text-soft-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl md:text-2xl text-golden-sun max-w-3xl mx-auto">
              Get in touch with NAACP Saint Lucie County - we're here to serve our community
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <Contact />

      {/* Emergency Information */}
      <section className="py-20 bg-ocean-wave text-soft-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-6">Need Immediate Assistance?</h2>
            <p className="text-xl text-golden-sun mb-8 max-w-3xl mx-auto">
              For urgent civil rights matters or emergency situations requiring immediate attention
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-soft-white bg-opacity-95 p-8 rounded-2xl border border-golden-sun border-opacity-30">
              <h3 className="text-2xl font-bold mb-4 text-atlantic-blue">Civil Rights Emergency</h3>
              <p className="text-gray-700 mb-6">
                If you're experiencing discrimination, civil rights violations, or need immediate legal assistance
              </p>
              <div className="space-y-2">
                <p className="font-semibold text-atlantic-blue">Emergency Line: (772) 672-7357</p>
                <p className="text-sm text-gray-600">Available during business hours for urgent matters</p>
              </div>
            </div>

            <div className="bg-soft-white bg-opacity-95 p-8 rounded-2xl border border-golden-sun border-opacity-30">
              <h3 className="text-2xl font-bold mb-4 text-atlantic-blue">General Emergency Resources</h3>
              <p className="text-gray-700 mb-6">
                For life-threatening emergencies, always contact local emergency services first
              </p>
              <div className="space-y-2">
                <p className="font-semibold text-red-600">Emergency Services: 911</p>
                <p className="font-semibold text-atlantic-blue">Saint Lucie County Sheriff: (772) 462-3230</p>
                <p className="font-semibold text-atlantic-blue">NAACP Main Line: (772) 672-7357</p>
                <p className="text-sm text-gray-600">Contact us for civil rights support</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}