import { Calendar, User, ArrowRight, Mail, Award, Megaphone } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function NewsSpotlight() {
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

  const spotlightStories = [
    {
      type: "Community Win",
      icon: Award,
      title: "Voter Registration Drive Exceeds Goals",
      excerpt: "Our recent voter registration campaign registered over 500 new voters across Saint Lucie County, surpassing our goal by 25%.",
      date: "March 15, 2024",
      author: "NAACP Team",
      image: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
      category: "Civic Engagement"
    },
    {
      type: "Local Leader",
      icon: User,
      title: "Spotlight: Maria Rodriguez, Community Advocate",
      excerpt: "Meet Maria Rodriguez, whose tireless work in education advocacy has improved resources for three local schools.",
      date: "March 10, 2024", 
      author: "Communications Team",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
      category: "Community Leader"
    },
    {
      type: "Recent Advocacy",
      icon: Megaphone,
      title: "Speaking Up for Fair Housing Policies",
      excerpt: "Our chapter testified at the county commission meeting, advocating for stronger fair housing protections for all residents.",
      date: "March 8, 2024",
      author: "Legal Committee",
      image: "https://images.unsplash.com/photo-1589578228447-e1a4e481c6c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
      category: "Advocacy"
    }
  ];

  const recentNews = [
    {
      title: "Chapter Announces Annual Scholarship Winners",
      date: "March 12, 2024",
      summary: "Five local students receive scholarships totaling $15,000"
    },
    {
      title: "New Youth Council Leadership Elected",
      date: "March 5, 2024", 
      summary: "Dynamic young leaders step up to guide our next generation"
    },
    {
      title: "Community Health Fair Reaches 200+ Residents",
      date: "February 28, 2024",
      summary: "Free health screenings and resources provided to local families"
    }
  ];

  return (
    <section id="news-spotlight" className="py-20 bg-soft-white coastal-texture">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-atlantic-blue mb-6">
            Local Spotlight & News
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Celebrating our community's achievements and sharing the latest updates from our ongoing advocacy work
          </p>
        </div>

        {/* Featured Stories */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {spotlightStories.map((story, index) => (
            <article key={index} className="group bg-light-sand rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative">
                <img 
                  src={story.image} 
                  alt={story.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-golden-sun text-atlantic-blue px-3 py-1 rounded-full text-sm font-semibold">
                    {story.category}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <div className="w-10 h-10 bg-coastal-teal rounded-full flex items-center justify-center">
                    <story.icon className="text-soft-white w-5 h-5" />
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-600 mb-3">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span className="mr-4">{story.date}</span>
                  <User className="w-4 h-4 mr-2" />
                  <span>{story.author}</span>
                </div>
                
                <h3 className="text-xl font-bold text-atlantic-blue mb-3 group-hover:text-coastal-teal transition-colors">
                  {story.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {story.excerpt}
                </p>
                
                <Link href="/news">
                  <button className="text-coastal-teal font-semibold hover:text-atlantic-blue transition-colors flex items-center">
                    Read More
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* News & Newsletter Section */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Recent News */}
          <div>
            <h3 className="text-2xl font-bold text-atlantic-blue mb-8">Recent News</h3>
            <div className="space-y-6">
              {recentNews.map((news, index) => (
                <div key={index} className="bg-light-sand p-6 rounded-2xl hover:shadow-lg transition-shadow">
                  <div className="flex items-center text-sm text-gray-600 mb-2">
                    <Calendar className="w-4 h-4 mr-2" />
                    {news.date}
                  </div>
                  <h4 className="text-lg font-semibold text-atlantic-blue mb-2">{news.title}</h4>
                  <p className="text-gray-600 mb-3">{news.summary}</p>
                  <Link href="/news">
                    <button className="text-coastal-teal font-semibold hover:text-atlantic-blue transition-colors text-sm">
                      Read Full Story →
                    </button>
                  </Link>
                </div>
              ))}
            </div>
            
            <div className="mt-8">
              <Link href="/news">
                <button className="bg-atlantic-blue text-soft-white px-6 py-3 rounded-xl font-semibold hover:bg-coastal-teal transition-colors">
                  View All News
                </button>
              </Link>
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="bg-ocean-wave rounded-3xl p-8">
            <div className="text-center text-soft-white">
              <Mail className="w-16 h-16 mx-auto mb-6 text-golden-sun" />
              <h3 className="text-3xl font-bold mb-4">Stay Informed</h3>
              <p className="text-lg text-light-sand mb-8">
                Get the latest news, event announcements, and advocacy updates delivered directly to your inbox.
              </p>
              
              <form onSubmit={handleNewsletterSignup} className="space-y-4">
                <div>
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-golden-sun"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-golden-sun text-atlantic-blue py-3 rounded-xl font-bold hover:bg-yellow-300 transition-all duration-300 transform hover:scale-105"
                >
                  Subscribe to Newsletter
                </button>
              </form>
              
              <p className="text-sm text-light-sand mt-4">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}