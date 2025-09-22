import { useEffect } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { CheckCircle, Mail, CreditCard } from "lucide-react";

export default function PaymentSuccess() {
  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-atlantic-blue text-soft-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <CheckCircle className="w-16 h-16 text-golden-sun mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Payment Successful!</h1>
            <p className="text-xl md:text-2xl text-golden-sun max-w-3xl mx-auto">
              Welcome to the NAACP Saint Lucie County Branch
            </p>
          </div>
        </div>
      </section>

      {/* Success Content */}
      <section className="py-20 bg-light-sand">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Success Message */}
          <div className="bg-soft-white rounded-2xl shadow-xl p-8 mb-8">
            <div className="text-center">
              <div className="bg-green-100 p-4 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                <CheckCircle className="w-12 h-12 text-green-600" />
              </div>
              
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Your Membership Application Has Been Submitted!
              </h2>
              
              <p className="text-lg text-gray-700 mb-6">
                Thank you for joining the NAACP Saint Lucie County Branch. Your payment has been processed successfully.
              </p>
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-soft-white rounded-2xl shadow-xl p-8 mb-8">
            <div className="bg-atlantic-blue text-soft-white p-4 rounded-t-xl -mx-8 -mt-8 mb-6">
              <h3 className="text-2xl font-bold">What Happens Next?</h3>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-golden-sun text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">
                  1
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Confirmation Email</h4>
                  <p className="text-gray-700">
                    You will receive a confirmation email within 24 hours with your membership details and receipt.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-golden-sun text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">
                  2
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Membership Card</h4>
                  <p className="text-gray-700">
                    Your official NAACP membership card will be mailed to you within 2-3 weeks.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-golden-sun text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">
                  3
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Get Involved</h4>
                  <p className="text-gray-700">
                    Watch for invitations to chapter meetings, events, and volunteer opportunities.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-soft-white rounded-2xl shadow-xl p-8">
            <div className="bg-atlantic-blue text-soft-white p-4 rounded-t-xl -mx-8 -mt-8 mb-6">
              <h3 className="text-2xl font-bold flex items-center">
                <Mail className="w-6 h-6 mr-3" />
                Questions About Your Membership?
              </h3>
            </div>
            
            <div className="text-center">
              <p className="text-gray-700 mb-6">
                If you have any questions about your membership or need assistance, please don't hesitate to contact us.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contact"
                  className="bg-atlantic-blue text-soft-white px-8 py-3 rounded-lg font-bold hover:bg-coastal-teal transition-colors duration-300"
                >
                  Contact Us
                </a>
                <a
                  href="/get-involved"
                  className="bg-golden-sun text-white px-8 py-3 rounded-lg font-bold hover:bg-opacity-90 transition-colors duration-300"
                >
                  Get Involved
                </a>
              </div>
            </div>
          </div>

          {/* Return Home */}
          <div className="text-center mt-8">
            <a
              href="/"
              className="bg-gray-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-gray-700 transition-colors duration-300"
            >
              Return to Homepage
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}