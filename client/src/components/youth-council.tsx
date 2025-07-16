import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function YouthCouncil() {
  const { toast } = useToast();

  const programs = [
    {
      title: "Leadership Development",
      description: "Monthly workshops focusing on public speaking, community organizing, and civic engagement skills."
    },
    {
      title: "Community Service",
      description: "Volunteer opportunities addressing local issues like education inequality, voter registration, and community beautification."
    },
    {
      title: "ACT-SO Competition",
      description: "Academic, Cultural, Technological and Scientific Olympics celebrating achievements in STEM, humanities, and performing arts."
    }
  ];

  const benefits = [
    "Ages 12-25 welcome to join",
    "Monthly meetings and activities",
    "Leadership opportunities available",
    "Scholarship and award opportunities"
  ];

  const handleJoinYouthCouncil = () => {
    toast({
      title: "Youth Council Interest Received",
      description: "Thank you for your interest in the Youth Council! We will contact you soon with more information about how to get involved."
    });
  };

  return (
    <section id="youth" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-naacp-navy mb-6">Youth Council</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Empowering the next generation of civil rights leaders in Saint Lucie County
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Diverse group of young students in leadership discussion" 
              className="rounded-xl shadow-lg w-full h-auto"
            />
          </div>
          
          <div className="space-y-8">
            <h3 className="text-3xl font-bold text-naacp-navy">Building Tomorrow's Leaders</h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              The NAACP Youth Council provides young people ages 12-25 with leadership development, advocacy training, and hands-on experience in civil rights activism. Our members learn to address issues affecting their communities while developing skills for lifelong civic engagement.
            </p>

            <div className="space-y-6">
              <h4 className="text-2xl font-semibold text-naacp-navy">Our Programs</h4>
              
              <div className="space-y-4">
                {programs.map((program, index) => (
                  <div key={index} className="bg-gray-50 p-6 rounded-lg">
                    <h5 className="font-semibold text-lg text-naacp-navy mb-2">{program.title}</h5>
                    <p className="text-gray-700">{program.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-naacp-gold p-6 rounded-lg">
              <h4 className="text-xl font-semibold text-naacp-navy mb-4">How to Get Involved</h4>
              <ul className="space-y-2 text-naacp-navy mb-6">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <Check className="w-5 h-5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <Button 
                onClick={handleJoinYouthCouncil}
                className="bg-naacp-navy text-white hover:bg-blue-900 font-semibold"
              >
                Join Youth Council
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
