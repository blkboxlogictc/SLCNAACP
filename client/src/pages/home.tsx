import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import About from "@/components/about";
import Programs from "@/components/programs";
import Membership from "@/components/membership";
import Events from "@/components/events";
import NewsletterSignup from "@/components/newsletter-signup";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-soft-white">
      <Navbar />
      <Hero />
      <About />
      <Programs />
      <Membership />
      <Events />
      <NewsletterSignup />
      <Footer />
    </div>
  );
}
