import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { CreditCard, Mail, CheckCircle, DollarSign, Loader2 } from "lucide-react";
import { membershipPrices, redirectToStripeCheckout, type MembershipData } from "@/lib/stripe";

export default function PaymentOptions() {
  const [location] = useLocation();
  const [membershipData, setMembershipData] = useState<MembershipData | null>(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>("");
  const [isProcessingPayment, setIsProcessingPayment] = useState<boolean>(false);

  useEffect(() => {
    // Parse membership data from URL parameters
    const params = new URLSearchParams(window.location.search);
    const dataParam = params.get('data');
    if (dataParam) {
      try {
        const decodedData = JSON.parse(decodeURIComponent(dataParam));
        setMembershipData(decodedData);
      } catch (error) {
        console.error('Error parsing membership data:', error);
      }
    }
  }, []);

  const getMembershipPrice = (membershipType: string): { amount: number; description: string } => {
    return membershipPrices[membershipType as keyof typeof membershipPrices] || { amount: 0, description: 'Unknown Membership Type' };
  };

  const handlePaymentMethodSelect = (method: string) => {
    setSelectedPaymentMethod(method);
  };

  const handleStripePayment = async () => {
    if (!membershipData) return;
    
    setIsProcessingPayment(true);
    
    try {
      await redirectToStripeCheckout(membershipData.membershipType, membershipData);
    } catch (error) {
      console.error('Payment error:', error);
      alert('There was an error processing your payment. Please try again.');
    } finally {
      setIsProcessingPayment(false);
    }
  };

  if (!membershipData) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="pt-32 pb-16 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Loading...</h1>
            <p className="text-gray-600">Please wait while we process your membership application.</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const membershipPrice = getMembershipPrice(membershipData.membershipType);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-atlantic-blue text-soft-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Payment Options</h1>
            <p className="text-xl md:text-2xl text-golden-sun max-w-3xl mx-auto">
              Complete your NAACP Saint Lucie County Branch membership
            </p>
          </div>
        </div>
      </section>

      {/* Payment Options */}
      <section className="py-20 bg-light-sand">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Membership Summary */}
          <div className="bg-soft-white rounded-2xl shadow-xl p-8 mb-8">
            <div className="bg-atlantic-blue text-soft-white p-4 rounded-t-xl -mx-8 -mt-8 mb-6">
              <h2 className="text-2xl font-bold flex items-center">
                <CheckCircle className="w-6 h-6 mr-3" />
                MEMBERSHIP SUMMARY
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Member Information</h3>
                <p className="text-gray-700">
                  {membershipData.firstName} {membershipData.middleInitial} {membershipData.lastName}
                </p>
                <p className="text-gray-700">{membershipData.emailAddress}</p>
                <p className="text-gray-700">{membershipData.phoneNo}</p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Membership Details</h3>
                <p className="text-gray-700 mb-2">{membershipPrice.description}</p>
                <div className="flex items-center">
                  <DollarSign className="w-5 h-5 text-atlantic-blue mr-1" />
                  <span className="text-2xl font-bold text-atlantic-blue">${membershipPrice.amount}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Method Selection */}
          <div className="bg-soft-white rounded-2xl shadow-xl p-8">
            <div className="bg-atlantic-blue text-soft-white p-4 rounded-t-xl -mx-8 -mt-8 mb-6">
              <h2 className="text-2xl font-bold">SELECT PAYMENT METHOD</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Check Payment Option */}
              <div 
                className={`border-2 rounded-xl p-6 cursor-pointer transition-all duration-300 ${
                  selectedPaymentMethod === 'check' 
                    ? 'border-atlantic-blue bg-atlantic-blue bg-opacity-5' 
                    : 'border-gray-300 hover:border-atlantic-blue hover:bg-light-sand'
                }`}
                onClick={() => setSelectedPaymentMethod('check')}
              >
                <div className="text-center">
                  <Mail className="w-12 h-12 text-atlantic-blue mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Pay by Check</h3>
                  <p className="text-gray-600 mb-4">
                    Mail your check to our chapter office
                  </p>
                  <div className="bg-light-sand p-4 rounded-lg text-left">
                    <p className="text-sm font-medium text-gray-900 mb-2">Mail your check to:</p>
                    <p className="text-sm text-gray-700">
                      NAACP Saint Lucie County Branch<br />
                      PO Box 3103<br />
                      Fort Pierce, FL 34954
                    </p>
                    <p className="text-sm text-gray-700 mt-3">
                      <strong>Amount:</strong> ${membershipPrice.amount}<br />
                      <strong>Memo:</strong> Membership - {membershipData.firstName} {membershipData.lastName}
                    </p>
                  </div>
                </div>
              </div>

              {/* Online Payment Option */}
              <div 
                className={`border-2 rounded-xl p-6 cursor-pointer transition-all duration-300 ${
                  selectedPaymentMethod === 'stripe' 
                    ? 'border-atlantic-blue bg-atlantic-blue bg-opacity-5' 
                    : 'border-gray-300 hover:border-atlantic-blue hover:bg-light-sand'
                }`}
                onClick={() => handlePaymentMethodSelect('stripe')}
              >
                <div className="text-center">
                  <CreditCard className="w-12 h-12 text-atlantic-blue mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Pay Online</h3>
                  <p className="text-gray-600 mb-4">
                    Secure online payment with credit/debit card
                  </p>
                  <div className="bg-light-sand p-4 rounded-lg">
                    <p className="text-lg font-bold text-atlantic-blue mb-2">
                      ${membershipPrice.amount}
                    </p>
                    <p className="text-sm text-gray-600">
                      Secure payment powered by Stripe
                    </p>
                  </div>
                  <button 
                    className="mt-4 bg-atlantic-blue text-soft-white px-6 py-3 rounded-lg font-bold hover:bg-coastal-teal transition-colors duration-300"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePaymentMethodSelect('stripe');
                    }}
                  >
                    Continue to Payment
                  </button>
                </div>
              </div>
            </div>

            {/* Check Payment Instructions */}
            {selectedPaymentMethod === 'check' && (
              <div className="mt-8 p-6 bg-golden-sun bg-opacity-10 border border-golden-sun rounded-lg">
                <h4 className="text-lg font-bold text-gray-900 mb-3">
                  Next Steps for Check Payment:
                </h4>
                <ol className="list-decimal list-inside space-y-2 text-gray-700">
                  <li>Write a check for <strong>${membershipPrice.amount}</strong> payable to "NAACP Saint Lucie County Branch"</li>
                  <li>Include your name in the memo line: <strong>{membershipData.firstName} {membershipData.lastName}</strong></li>
                  <li>Mail the check to: <strong>PO Box 3103, Fort Pierce, FL 34954</strong></li>
                  <li>You will receive a confirmation email once your payment is processed</li>
                </ol>
                <div className="mt-4 p-3 bg-white rounded border">
                  <p className="text-sm text-gray-600">
                    <strong>Note:</strong> Your membership will be activated once we receive and process your check payment. 
                    This typically takes 3-5 business days from when you mail your check.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Back to Application Button */}
          <div className="text-center mt-8">
            <button
              onClick={() => window.history.back()}
              className="bg-gray-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-gray-700 transition-colors duration-300"
            >
              Back to Application
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}