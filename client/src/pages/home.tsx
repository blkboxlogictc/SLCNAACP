import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import About from "@/components/about";
import Membership from "@/components/membership";
import Events from "@/components/events";
import YouthCouncil from "@/components/youth-council";
import Contact from "@/components/contact";
import Donate from "@/components/donate";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <About />
      <Membership />
      <Events />
      <YouthCouncil />
      <Contact />
      <Donate />
      <Footer />
    </div>
  );
}
