import { Calendar } from "lucide-react";
import EventCard from "./event-card";
import { useToast } from "@/hooks/use-toast";

export default function Events() {
  const { toast } = useToast();

  const handleRSVP = (eventTitle: string) => {
    toast({
      title: "RSVP Received",
      description: `Thank you for your interest in "${eventTitle}". You will receive confirmation details soon.`
    });
  };

  const upcomingEvents = [
    {
      title: "Youth Leadership Workshop",
      date: "DEC 15",
      time: "Saturday, 2:00 PM",
      location: "Youth Center, Port St. Lucie",
      description: "Empowering the next generation of civil rights leaders through interactive workshops and mentorship opportunities.",
      imageUrl: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
      buttonText: "Learn More"
    },
    {
      title: "Voter Registration Drive",
      date: "JAN 12",
      time: "Sunday, 1:00 PM", 
      location: "Tradition Square, Port St. Lucie",
      description: "Help eligible citizens register to vote and learn about the upcoming elections and ballot initiatives.",
      imageUrl: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
      buttonText: "Volunteer"
    },
    {
      title: "Ask the Law Legal Clinic",
      date: "JAN 24",
      time: "Friday, 6:00 PM",
      location: "NAACP Office, Fort Pierce",
      description: "Free legal consultation for civil rights issues with volunteer attorneys from our Legal Redress Committee.",
      imageUrl: "https://images.unsplash.com/photo-1589578228447-e1a4e481c6c8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
      buttonText: "Schedule"
    }
  ];

  return (
    <section id="events" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-naacp-navy mb-6">Upcoming Events</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join us for community meetings, workshops, and advocacy events throughout Saint Lucie County
          </p>
        </div>

        {/* Featured Event */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-12 border-l-4 border-naacp-gold">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-4 mb-4">
                <div className="bg-naacp-navy text-white px-4 py-2 rounded-lg text-center">
                  <div className="text-sm font-medium">NOV</div>
                  <div className="text-2xl font-bold">28</div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-naacp-navy">Monthly Branch Meeting</h3>
                  <p className="text-gray-600">Thursday, 7:00 PM</p>
                </div>
              </div>
              <p className="text-gray-700 mb-4">
                Join us for our monthly branch meeting where we discuss ongoing initiatives, plan community events, and address local civil rights issues. All members and interested community members are welcome.
              </p>
              <div className="flex items-center text-gray-600 space-x-4">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-naacp-gold" />
                  <span>Saint Lucie Community Center, 123 MLK Jr. Blvd</span>
                </div>
              </div>
            </div>
            <div className="mt-6 lg:mt-0 lg:ml-8">
              <button 
                onClick={() => handleRSVP("Monthly Branch Meeting")}
                className="bg-naacp-gold text-naacp-navy px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-colors"
              >
                RSVP Now
              </button>
            </div>
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {upcomingEvents.map((event, index) => (
            <EventCard
              key={index}
              title={event.title}
              date={event.date}
              time={event.time}
              location={event.location}
              description={event.description}
              imageUrl={event.imageUrl}
              buttonText={event.buttonText}
              onButtonClick={() => handleRSVP(event.title)}
            />
          ))}
        </div>

        {/* Meeting Schedule Info */}
        <div className="mt-16 bg-naacp-navy text-white p-8 rounded-xl">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Regular Meeting Schedule</h3>
            <p className="text-lg mb-6">
              Our branch meetings are held on the 4th Thursday of each month at 7:00 PM
              <br className="hidden sm:block" />
              (Meetings in November and December are held on the 2nd Thursday due to holidays)
            </p>
            <div className="bg-naacp-gold text-naacp-navy px-6 py-3 rounded-lg inline-block font-semibold">
              <Calendar className="inline w-5 h-5 mr-2" />
              Next Meeting: Thursday, November 28th at 7:00 PM
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
