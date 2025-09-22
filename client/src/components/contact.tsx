import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Shield, Briefcase, AlertTriangle, Send, Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export default function Contact() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const contactMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Message Sent Successfully",
        description: "Thank you for contacting us. We will respond to your message within 24-48 hours."
      });
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });
      queryClient.invalidateQueries({ queryKey: ["/api/contact"] });
    },
    onError: (error) => {
      console.error("Contact form error:", error);
      toast({
        title: "Error Sending Message",
        description: "There was a problem sending your message. Please try again or contact us directly.",
        variant: "destructive"
      });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.message) {
      toast({
        title: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    contactMutation.mutate(formData);
  };

  const quickActions = [
    {
      icon: Shield,
      title: "File a Police Complaint",
      description: "Report police misconduct or civil rights violations",
      onClick: () => window.location.href = '/police-complaint-form'
    },
    {
      icon: Briefcase,
      title: "Work-Related Complaints",
      description: "Report workplace discrimination or harassment",
      onClick: () => window.location.href = '/employment-discrimination-form'
    },
    {
      icon: AlertTriangle,
      title: "General Discrimination",
      description: "Report other forms of discrimination",
      onClick: () => window.location.href = '/general-discrimination-form'
    }
  ];

  const socialLinks = [
    { name: "Facebook", icon: Facebook, className: "bg-blue-600 hover:bg-blue-700", href: "https://www.facebook.com/p/Saint-Lucie-Branch-of-NAACP-Unit-5219-B-61569113386822/" },
    { name: "Instagram", icon: Instagram, className: "bg-pink-600 hover:bg-pink-700", href: "#" },
    { name: "Twitter", icon: Twitter, className: "bg-sky-500 hover:bg-sky-600", href: "#" },
    { name: "YouTube", icon: Youtube, className: "bg-red-600 hover:bg-red-700", href: "#" }
  ];

  return (
    <section id="contact" className="py-20 bg-light-sand coastal-texture">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-atlantic-blue mb-6">Get In Touch</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <div className="bg-soft-white p-8 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold text-atlantic-blue mb-6">Send Us a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>First Name *</Label>
                  <Input 
                    type="text"
                    placeholder="Enter first name"
                    value={formData.firstName}
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <Label>Last Name *</Label>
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
                <Label>Email Address *</Label>
                <Input 
                  type="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>
              
              <div>
                <Label>Phone Number</Label>
                <Input 
                  type="tel"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              
              <div>
                <Label>Subject</Label>
                <Select value={formData.subject} onValueChange={(value) => setFormData({...formData, subject: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a subject" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="membership">Membership Inquiry</SelectItem>
                    <SelectItem value="legal">Legal Assistance</SelectItem>
                    <SelectItem value="volunteer">Volunteer Opportunities</SelectItem>
                    <SelectItem value="complaint">File a Complaint</SelectItem>
                    <SelectItem value="youth">Youth Council</SelectItem>
                    <SelectItem value="general">General Question</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label>Message *</Label>
                <Textarea 
                  placeholder="Enter your message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  required
                />
              </div>
              
              <Button
                type="submit"
                className="w-full bg-golden-sun text-atlantic-blue hover:bg-yellow-300 font-semibold"
                disabled={contactMutation.isPending}
              >
                <Send className="w-4 h-4 mr-2" />
                {contactMutation.isPending ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-ocean-wave text-soft-white p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-6">Branch Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-golden-sun w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-atlantic-blue w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Address</h4>
                    <p className="text-light-sand">
                      PO Box 3103<br />
                      Fort Pierce, FL 34954
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-golden-sun w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="text-atlantic-blue w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Phone</h4>
                    <p className="text-light-sand">(772) 672-7357</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-golden-sun w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="text-atlantic-blue w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Email</h4>
                    <p className="text-light-sand">info@naacpsaintlucie.org</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-golden-sun w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="text-atlantic-blue w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Office Hours</h4>
                    <p className="text-light-sand">
                      Monday - Friday: 9:00 AM - 5:00 PM<br />
                      Saturday: 10:00 AM - 2:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Action Links */}
            <div className="bg-soft-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-atlantic-blue mb-6">Need Help?</h3>
              
              <div className="space-y-4">
                {quickActions.map((action, index) => (
                  <button
                    key={index}
                    onClick={action.onClick}
                    className="block w-full bg-light-sand hover:bg-golden-sun hover:bg-opacity-20 p-4 rounded-xl transition-colors text-left"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="bg-golden-sun w-10 h-10 rounded-full flex items-center justify-center">
                        <action.icon className="text-atlantic-blue w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-atlantic-blue">{action.title}</h4>
                        <p className="text-sm text-gray-600">{action.description}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-soft-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-atlantic-blue mb-6">Follow Us</h3>
              <div className="flex space-x-4">
                {socialLinks.map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-12 h-12 rounded-full flex items-center justify-center text-white transition-all duration-300 transform hover:scale-110 ${social.className}`}
                    >
                      <IconComponent className="w-6 h-6" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
