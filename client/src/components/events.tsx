import { Calendar, Clock, MapPin, ArrowRight } from "lucide-react";
import { Link } from "wouter";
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
      title: "Monthly Branch Meeting",
      date: "NOV",
      day: "28",
      time: "Thursday, 7:00 PM",
      location: "Saint Lucie Community Center",
      description: "Join us for our monthly meeting to discuss ongoing initiatives and community priorities.",
      category: "Meeting"
    },
    {
      title: "Youth Leadership Workshop",
      date: "DEC",
      day: "15",
      time: "Saturday, 2:00 PM",
      location: "Youth Center, Port St. Lucie",
      description: "Empowering the next generation through interactive workshops and mentorship.",
      category: "Youth"
    },
    {
      title: "Voter Registration Drive",
      date: "JAN",
      day: "12",
      time: "Sunday, 1:00 PM",
      location: "Tradition Square, Port St. Lucie",
      description: "Help eligible citizens register to vote and learn about upcoming elections.",
      category: "Civic"
    }
  ];

  return (
    <section id="upcoming-events" className="py-20 bg-soft-white coastal-texture">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-atlantic-blue mb-6">
            Upcoming Events
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Join us for community meetings, workshops, and advocacy events throughout Saint Lucie County
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {upcomingEvents.map((event, index) => (
            <div key={index} className="group bg-light-sand rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              {/* Date Badge */}
              <div className="flex items-center justify-between mb-6">
                <div className="bg-coastal-teal text-soft-white px-4 py-2 rounded-xl text-center">
                  <div className="text-sm font-medium">{event.date}</div>
                  <div className="text-2xl font-bold">{event.day}</div>
                </div>
                <span className="bg-golden-sun text-atlantic-blue px-3 py-1 rounded-full text-sm font-semibold">
                  {event.category}
                </span>
              </div>
              
              {/* Event Details */}
              <h3 className="text-xl font-bold text-atlantic-blue mb-3 group-hover:text-coastal-teal transition-colors">
                {event.title}
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                {event.description}
              </p>
              
              {/* Event Info */}
              <div className="space-y-2 mb-6">
                <div className="flex items-center text-sm text-gray-600">
                  <Clock className="w-4 h-4 mr-3 text-golden-sun" />
                  {event.time}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="w-4 h-4 mr-3 text-golden-sun" />
                  {event.location}
                </div>
              </div>
              
              {/* RSVP Button */}
              <button
                onClick={() => handleRSVP(event.title)}
                className="w-full bg-atlantic-blue text-soft-white py-3 rounded-xl font-semibold group-hover:bg-coastal-teal transition-all duration-300 flex items-center justify-center"
              >
                RSVP Now
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-ocean-wave rounded-3xl p-12">
          <h3 className="text-3xl font-bold text-soft-white mb-4">
            Stay Connected
          </h3>
          <p className="text-lg text-light-sand mb-8 max-w-2xl mx-auto">
            Don't miss important community events and meetings. View our complete calendar and get involved.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/events">
              <button className="bg-golden-sun text-atlantic-blue px-8 py-4 rounded-xl font-bold hover:bg-yellow-300 transition-all duration-300 transform hover:scale-105">
                View All Events
              </button>
            </Link>
            <button
              onClick={() => {
                const element = document.getElementById('newsletter-signup');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="border-2 border-golden-sun text-golden-sun px-8 py-4 rounded-xl font-bold hover:bg-golden-sun hover:text-atlantic-blue transition-all duration-300 transform hover:scale-105"
            >
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
