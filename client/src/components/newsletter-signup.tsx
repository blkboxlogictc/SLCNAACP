import { Mail } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function NewsletterSignup() {
  const { toast } = useToast();
  const [email, setEmail] = useState("");

  const handleNewsletterSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast({
        title: "Please enter your email address",
        variant: "destructive"
      });
      return;
    }
    
    toast({
      title: "Successfully Subscribed!",
      description: "Thank you for subscribing to our newsletter. You'll receive our latest updates and community news."
    });
    
    setEmail("");
  };

  return (
    <section id="newsletter-signup" className="py-20 bg-ocean-wave text-soft-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <Mail className="w-16 h-16 mx-auto mb-6 text-golden-sun" />
          <h2 className="text-4xl font-bold mb-4">Stay Informed</h2>
          <p className="text-lg text-light-sand mb-8 max-w-2xl mx-auto">
            Get the latest news, event announcements, and advocacy updates delivered directly to your inbox.
          </p>
          
          <form onSubmit={handleNewsletterSignup} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-golden-sun"
                required
              />
              <button
                type="submit"
                className="bg-golden-sun text-atlantic-blue px-6 py-3 rounded-xl font-bold hover:bg-yellow-300 transition-all duration-300 transform hover:scale-105"
              >
                Subscribe
              </button>
            </div>
            
            <p className="text-sm text-light-sand mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}