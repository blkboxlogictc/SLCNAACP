import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Calendar, Clock, MapPin, Users, Plus, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { useLocation, Link } from "wouter";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function UpcomingEvents() {
  const { toast } = useToast();
  const [location, setLocation] = useLocation();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitEventModalOpen, setIsSubmitEventModalOpen] = useState(false);
  const [eventForm, setEventForm] = useState({
    title: '',
    date: '',
    time: '',
    location: '',
    description: '',
    contactEmail: ''
  });

  const handleRSVP = (eventTitle: string) => {
    toast({
      title: "RSVP Received",
      description: `Thank you for your interest in "${eventTitle}". You will receive confirmation details soon.`
    });
    setIsModalOpen(false);
  };

  const handleEventClick = (event: any) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const handleSubmitEvent = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Event Submitted",
      description: `Thank you for submitting "${eventForm.title}". We'll review your event and get back to you soon.`
    });
    setEventForm({
      title: '',
      date: '',
      time: '',
      location: '',
      description: '',
      contactEmail: ''
    });
    setIsSubmitEventModalOpen(false);
  };

  const handleContactClick = () => {
    setLocation('/contact');
  };

  // Calendar events with actual dates
  const calendarEvents = [
    {
      title: "Monthly Branch Meeting",
      date: new Date(2024, 10, 28), // November 28, 2024
      time: "Thursday, 7:00 PM",
      location: "Saint Lucie Community Center",
      description: "Join us for our monthly branch meeting where we discuss ongoing initiatives, plan community events, and address local civil rights issues. All members and interested community members are welcome. We'll cover recent legislative updates, review our advocacy efforts, and plan upcoming community outreach programs.",
      capacity: "50 attendees",
      rsvpCount: "32",
      category: "Monthly Meeting",
      tags: ["Monthly Meeting", "All Members", "Community"],
      contactInfo: "Contact: info@naacpslc.org or (772) 555-NAACP"
    },
    {
      title: "Youth Leadership Workshop",
      date: new Date(2024, 11, 15), // December 15, 2024
      time: "Saturday, 2:00 PM",
      location: "Youth Center, Port St. Lucie",
      description: "Empowering the next generation of civil rights leaders through interactive workshops and mentorship opportunities. This comprehensive program includes leadership skills development, public speaking training, and civil rights history education. Participants will engage in hands-on activities and connect with experienced mentors.",
      capacity: "30",
      rsvpCount: "18",
      category: "Youth Programs",
      tags: ["Youth", "Leadership", "Education"],
      contactInfo: "Contact: youth@naacpslc.org"
    },
    {
      title: "Voter Registration Drive",
      date: new Date(2025, 0, 12), // January 12, 2025
      time: "Sunday, 1:00 PM",
      location: "Tradition Square, Port St. Lucie",
      description: "Help eligible citizens register to vote and learn about the upcoming elections and ballot initiatives. Our volunteers will assist with voter registration forms, provide information about voting procedures, and answer questions about electoral processes. This is a crucial opportunity to expand civic participation in our community.",
      capacity: "Unlimited",
      rsvpCount: "45",
      category: "Voting Rights",
      tags: ["Voting", "Registration", "Community"],
      contactInfo: "Contact: voting@naacpslc.org"
    },
    {
      title: "Ask the Law Legal Clinic",
      date: new Date(2025, 0, 24), // January 24, 2025
      time: "Friday, 6:00 PM",
      location: "NAACP Office, Fort Pierce",
      description: "Free legal consultation for civil rights issues with volunteer attorneys from our Legal Redress Committee. Our experienced legal professionals provide guidance on housing discrimination, employment issues, education rights, and other civil rights matters. Appointments are recommended but walk-ins are welcome.",
      capacity: "20",
      rsvpCount: "12",
      category: "Legal Services",
      tags: ["Legal", "Consultation", "Civil Rights"],
      contactInfo: "Contact: legal@naacpslc.org"
    },
    {
      title: "Civil Rights Workshop Series",
      date: new Date(2025, 1, 8), // February 8, 2025
      time: "Saturday, 10:00 AM",
      location: "NAACP Office, Fort Pierce",
      description: "Comprehensive workshop covering voting rights, fair housing, criminal justice reform, and advocacy skills. This multi-session program provides in-depth education on key civil rights issues and practical advocacy strategies. Participants will learn about their rights, how to recognize discrimination, and effective ways to create positive change.",
      capacity: "40",
      rsvpCount: "25",
      category: "Education",
      tags: ["Workshop", "Education", "Advocacy"],
      contactInfo: "Contact: education@naacpslc.org"
    },
    {
      title: "Community Health Fair",
      date: new Date(2025, 1, 22), // February 22, 2025
      time: "Saturday, 9:00 AM",
      location: "Treasure Coast Community Health",
      description: "Free health screenings, education about healthcare access, and information about health insurance enrollment. This community-wide event addresses health disparities and provides resources for improved healthcare access. Services include blood pressure checks, diabetes screening, mental health resources, and insurance enrollment assistance.",
      capacity: "200",
      rsvpCount: "85",
      category: "Health",
      tags: ["Health", "Community", "Screening"],
      contactInfo: "Contact: health@naacpslc.org"
    },
    {
      title: "Annual Fundraising Gala",
      date: new Date(2025, 2, 15), // March 15, 2025
      time: "Saturday, 6:00 PM",
      location: "Port St. Lucie Civic Center",
      description: "Join us for an evening of celebration, recognition of community leaders, and fundraising for our ongoing programs. This elegant event features dinner, entertainment, awards ceremony, and silent auction. All proceeds support our civil rights advocacy, youth programs, and community outreach initiatives.",
      capacity: "150",
      rsvpCount: "67",
      category: "Fundraising",
      tags: ["Gala", "Fundraising", "Awards"],
      contactInfo: "Contact: events@naacpslc.org"
    }
  ];

  // Function to check if a date has events
  const hasEvents = (date: Date) => {
    return calendarEvents.some(event =>
      event.date.toDateString() === date.toDateString()
    );
  };

  // Function to get events for a specific date
  const getEventsForDate = (date: Date) => {
    return calendarEvents.filter(event =>
      event.date.toDateString() === date.toDateString()
    );
  };

  const recurringEvents = [
    {
      title: "Monthly Branch Meetings",
      schedule: "4th Thursday of each month at 7:00 PM",
      location: "Saint Lucie Community Center",
      description: "Regular chapter meetings for members and community"
    },
    {
      title: "Youth Council Meetings",
      schedule: "2nd Saturday of each month at 10:00 AM",
      location: "Youth Center, Port St. Lucie",
      description: "Monthly meetings for our youth leadership program"
    },
    {
      title: "Legal Clinic",
      schedule: "Last Friday of each month at 6:00 PM",
      location: "NAACP Office, Fort Pierce",
      description: "Free legal consultations with volunteer attorneys"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-atlantic-blue text-soft-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Events</h1>
            <p className="text-xl md:text-2xl text-golden-sun max-w-3xl mx-auto">
              Join us for community meetings, workshops, and advocacy events throughout Saint Lucie County
            </p>
          </div>
        </div>
      </section>

      {/* Calendar Section */}
      <section className="py-20 bg-light-sand coastal-texture">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-atlantic-blue mb-6">Event Calendar</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Click on any date with events to see details and RSVP
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-stretch">
            {/* Calendar */}
            <div className="bg-soft-white p-8 rounded-2xl shadow-lg min-h-[500px] flex items-center justify-center">
              <CalendarComponent
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                className="rounded-md border-0"
                classNames={{
                  months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
                  month: "space-y-4",
                  caption: "flex justify-center pt-1 relative items-center text-xl font-semibold mb-4",
                  caption_label: "text-xl font-semibold",
                  nav: "space-x-1 flex items-center",
                  nav_button: "h-10 w-10 bg-transparent p-0 opacity-50 hover:opacity-100",
                  nav_button_previous: "absolute left-1",
                  nav_button_next: "absolute right-1",
                  table: "w-full border-collapse space-y-1",
                  head_row: "flex",
                  head_cell: "text-gray-500 rounded-md w-16 font-normal text-base text-center",
                  row: "flex w-full mt-2",
                  cell: "h-16 w-16 text-center text-base p-0 relative",
                  day: "h-16 w-16 p-0 font-normal aria-selected:opacity-100 text-base hover:bg-light-sand transition-colors",
                  day_range_end: "day-range-end",
                  day_selected: "bg-atlantic-blue text-soft-white hover:bg-atlantic-blue hover:text-soft-white focus:bg-atlantic-blue focus:text-soft-white",
                  day_today: "bg-golden-sun text-atlantic-blue font-semibold",
                  day_outside: "text-gray-400 opacity-50 aria-selected:bg-gray-500/50 aria-selected:text-gray-500 aria-selected:opacity-30",
                  day_disabled: "text-gray-400 opacity-50",
                  day_hidden: "invisible",
                }}
                modifiers={{
                  hasEvents: (date) => hasEvents(date)
                }}
                modifiersClassNames={{
                  hasEvents: "bg-golden-sun text-atlantic-blue font-bold ring-2 ring-golden-sun ring-opacity-50 hover:bg-golden-sun"
                }}
              />
            </div>

            {/* Event List for Selected Date */}
            <div className="bg-soft-white p-8 rounded-2xl shadow-lg min-h-[500px]">
              <h3 className="text-xl font-bold text-atlantic-blue mb-4">
                {selectedDate ? `Events for ${selectedDate.toLocaleDateString()}` : 'Select a date'}
              </h3>
              
              {selectedDate && getEventsForDate(selectedDate).length > 0 ? (
                <div className="space-y-4">
                  {getEventsForDate(selectedDate).map((event, index) => (
                    <div
                      key={index}
                      onClick={() => handleEventClick(event)}
                      className="p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-light-sand transition-colors"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-atlantic-blue">{event.title}</h4>
                        <span className="bg-golden-sun text-atlantic-blue px-2 py-1 rounded text-xs font-medium">
                          {event.category}
                        </span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600 space-x-4">
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1 text-golden-sun" />
                          {event.time}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1 text-golden-sun" />
                          {event.location}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : selectedDate ? (
                <p className="text-gray-500">No events scheduled for this date.</p>
              ) : (
                <p className="text-gray-500">Select a date to see events.</p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Event Detail Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-atlantic-blue">
              {selectedEvent?.title}
            </DialogTitle>
          </DialogHeader>
          
          {selectedEvent && (
            <ScrollArea className="max-h-[60vh] pr-4">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="bg-golden-sun text-atlantic-blue px-3 py-1 rounded-full text-sm font-medium">
                    {selectedEvent.category}
                  </span>
                  <div className="flex items-center text-sm text-gray-600">
                    <Users className="w-4 h-4 mr-1 text-golden-sun" />
                    {selectedEvent.rsvpCount} registered / {selectedEvent.capacity} capacity
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-5 h-5 text-golden-sun" />
                    <span className="text-gray-700">{selectedEvent.time}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-5 h-5 text-golden-sun" />
                    <span className="text-gray-700">{selectedEvent.location}</span>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-atlantic-blue mb-2">Description</h4>
                  <p className="text-gray-700 leading-relaxed">{selectedEvent.description}</p>
                </div>

                {selectedEvent.tags && (
                  <div>
                    <h4 className="font-semibold text-atlantic-blue mb-2">Tags</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedEvent.tags.map((tag: string, index: number) => (
                        <span key={index} className="bg-light-sand text-gray-700 px-3 py-1 rounded-full text-sm">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {selectedEvent.contactInfo && (
                  <div>
                    <h4 className="font-semibold text-atlantic-blue mb-2">Contact Information</h4>
                    <p className="text-gray-700">{selectedEvent.contactInfo}</p>
                  </div>
                )}

                <div className="pt-4 border-t">
                  <button
                    onClick={() => handleRSVP(selectedEvent.title)}
                    className="w-full bg-golden-sun text-atlantic-blue py-3 rounded-xl font-semibold hover:bg-yellow-300 transition-colors"
                  >
                    RSVP for this Event
                  </button>
                </div>
              </div>
            </ScrollArea>
          )}
        </DialogContent>
      </Dialog>

      {/* Submit Event Modal */}
      <Dialog open={isSubmitEventModalOpen} onOpenChange={setIsSubmitEventModalOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-atlantic-blue">
              Submit Community Event
            </DialogTitle>
          </DialogHeader>
          
          <ScrollArea className="max-h-[60vh] pr-4">
            <form onSubmit={handleSubmitEvent} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="eventTitle" className="text-sm font-medium text-atlantic-blue">
                    Event Title *
                  </Label>
                  <Input
                    id="eventTitle"
                    type="text"
                    required
                    value={eventForm.title}
                    onChange={(e) => setEventForm(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Enter event title"
                    className="border-gray-300 focus:border-atlantic-blue focus:ring-atlantic-blue"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="eventDate" className="text-sm font-medium text-atlantic-blue">
                    Event Date *
                  </Label>
                  <Input
                    id="eventDate"
                    type="date"
                    required
                    value={eventForm.date}
                    onChange={(e) => setEventForm(prev => ({ ...prev, date: e.target.value }))}
                    className="border-gray-300 focus:border-atlantic-blue focus:ring-atlantic-blue"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="eventTime" className="text-sm font-medium text-atlantic-blue">
                    Event Time *
                  </Label>
                  <Input
                    id="eventTime"
                    type="time"
                    required
                    value={eventForm.time}
                    onChange={(e) => setEventForm(prev => ({ ...prev, time: e.target.value }))}
                    className="border-gray-300 focus:border-atlantic-blue focus:ring-atlantic-blue"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="contactEmail" className="text-sm font-medium text-atlantic-blue">
                    Contact Email *
                  </Label>
                  <Input
                    id="contactEmail"
                    type="email"
                    required
                    value={eventForm.contactEmail}
                    onChange={(e) => setEventForm(prev => ({ ...prev, contactEmail: e.target.value }))}
                    placeholder="your@email.com"
                    className="border-gray-300 focus:border-atlantic-blue focus:ring-atlantic-blue"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="eventLocation" className="text-sm font-medium text-atlantic-blue">
                  Event Location *
                </Label>
                <Input
                  id="eventLocation"
                  type="text"
                  required
                  value={eventForm.location}
                  onChange={(e) => setEventForm(prev => ({ ...prev, location: e.target.value }))}
                  placeholder="Enter event location"
                  className="border-gray-300 focus:border-atlantic-blue focus:ring-atlantic-blue"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="eventDescription" className="text-sm font-medium text-atlantic-blue">
                  Event Description *
                </Label>
                <Textarea
                  id="eventDescription"
                  required
                  value={eventForm.description}
                  onChange={(e) => setEventForm(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Provide a detailed description of your event..."
                  rows={4}
                  className="border-gray-300 focus:border-atlantic-blue focus:ring-atlantic-blue"
                />
              </div>

              <div className="bg-light-sand p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">
                  <strong>Please Note:</strong> All submitted events will be reviewed by our team to ensure they align with our mission and community values. You will receive confirmation within 48 hours.
                </p>
              </div>

              <div className="flex gap-4 pt-4 border-t">
                <Button
                  type="submit"
                  className="flex-1 bg-golden-sun text-atlantic-blue hover:bg-yellow-300 font-semibold"
                >
                  Submit Event for Review
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsSubmitEventModalOpen(false)}
                  className="flex-1 border-gray-300 text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {/* Recurring Events */}
      <section className="py-20 bg-light-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-atlantic-blue mb-6">Recurring Events</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Regular meetings and programs that happen on a recurring schedule
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {recurringEvents.map((event, index) => (
              <div key={index} className="bg-soft-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-center mb-4">
                  <Calendar className="w-6 h-6 text-golden-sun mr-3" />
                  <h3 className="text-lg font-semibold text-atlantic-blue">{event.title}</h3>
                </div>
                <p className="text-gray-600 mb-3">{event.description}</p>
                <div className="space-y-2">
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="w-4 h-4 mr-2 text-golden-sun" />
                    {event.schedule}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="w-4 h-4 mr-2 text-golden-sun" />
                    {event.location}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Submission CTA */}
      <section className="py-20 bg-ocean-wave text-soft-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Have an Event to Share?</h2>
          <p className="text-lg text-golden-sun mb-8 max-w-3xl mx-auto">
            Are you organizing a community event that aligns with our mission?
            We'd love to help promote it to our network.
          </p>
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <button
              onClick={() => setIsSubmitEventModalOpen(true)}
              className="bg-golden-sun text-atlantic-blue px-8 py-3 rounded-xl font-semibold hover:bg-yellow-300 transition-colors inline-flex items-center"
            >
              <Plus className="w-5 h-5 mr-2" />
              Submit Event
            </button>
            <Link
              href="/contact"
              className="border-2 border-golden-sun text-golden-sun px-8 py-3 rounded-xl font-semibold hover:bg-golden-sun hover:text-atlantic-blue transition-colors inline-flex items-center"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}