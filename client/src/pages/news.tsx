import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Calendar, Clock, User, ExternalLink, ChevronRight } from "lucide-react";

export default function News() {
  const featuredNews = {
    title: "NAACP Saint Lucie County Hosts Successful Voter Registration Drive",
    excerpt: "Our recent voter registration drive at the downtown library registered over 200 new voters, exceeding our goal and demonstrating the community's commitment to civic participation.",
    date: "March 10, 2024",
    author: "NAACP Communications Team",
    readTime: "3 min read",
    image: "/naacp.png",
    category: "Community Organizing",
    type: "original",
    isExternal: false
  };

  // Mixed content types for CMS integration
  const newsArticles = [
    {
      title: "Florida Legislature Passes New Voting Rights Protections",
      excerpt: "State lawmakers approve comprehensive voting rights legislation that expands early voting access and strengthens poll monitoring procedures.",
      date: "March 8, 2024",
      author: "Tampa Bay Times",
      readTime: "4 min read",
      category: "State",
      type: "external",
      isExternal: true,
      externalUrl: "https://tampabay.com/voting-rights-legislation",
      source: "Tampa Bay Times"
    },
    {
      title: "Youth Council Launches Mentorship Program",
      excerpt: "Our Youth Council has launched a new mentorship program connecting high school students with community leaders and professionals in Saint Lucie County.",
      date: "March 7, 2024",
      author: "Youth Council Team",
      readTime: "2 min read",
      category: "Chapter News",
      type: "original",
      isExternal: false
    },
    {
      title: "NAACP National Convention Highlights Criminal Justice Reform",
      excerpt: "The annual NAACP National Convention focused on comprehensive criminal justice reform initiatives and new advocacy strategies.",
      date: "March 5, 2024",
      author: "CNN",
      readTime: "5 min read",
      category: "National",
      type: "external",
      isExternal: true,
      externalUrl: "https://cnn.com/naacp-convention-criminal-justice",
      source: "CNN"
    },
    {
      title: "Local Schools Partnership Expands Educational Opportunities",
      excerpt: "NAACP Saint Lucie County announces new partnerships with area high schools to expand scholarship opportunities and educational support programs.",
      date: "March 3, 2024",
      author: "Education Committee",
      readTime: "3 min read",
      category: "Local",
      type: "original",
      isExternal: false
    },
    {
      title: "Housing Discrimination Case Resolved in Favor of Tenant",
      excerpt: "Legal victory achieved through NAACP advocacy efforts results in significant settlement for fair housing violation in Port St. Lucie.",
      date: "March 1, 2024",
      author: "Legal Committee",
      readTime: "4 min read",
      category: "Civil Rights",
      type: "original",
      isExternal: false
    },
    {
      title: "Community Organizing Training Workshop Scheduled",
      excerpt: "Join us for hands-on training in grassroots organizing, advocacy tactics, and community mobilization strategies.",
      date: "February 28, 2024",
      author: "Organizing Committee",
      readTime: "2 min read",
      category: "Community Organizing",
      type: "original",
      isExternal: false
    }
  ];

  const categories = [
    "All News",
    "Civil Rights",
    "Voting Rights",
    "Criminal Justice",
    "Economic Opportunity",
    "Education",
    "Healthcare",
    "Community Organizing",
    "Chapter News",
    "Local",
    "State",
    "National"
  ];

  const pressReleases = [
    {
      title: "NAACP Saint Lucie County Statement on Local Housing Discrimination Investigation",
      excerpt: "Chapter calls for immediate action following documented cases of housing discrimination in Port St. Lucie neighborhoods.",
      date: "March 12, 2024",
      type: "Press Release",
      category: "Civil Rights"
    },
    {
      title: "Chapter Endorsements for Upcoming Local Elections",
      excerpt: "Official endorsements for candidates who demonstrate commitment to civil rights, voting access, and community equity.",
      date: "March 1, 2024",
      type: "Press Release",
      category: "Voting Rights"
    },
    {
      title: "Response to Florida Senate Bill on Criminal Justice Reform",
      excerpt: "NAACP Saint Lucie County's position on proposed legislation affecting sentencing guidelines and rehabilitation programs.",
      date: "February 15, 2024",
      type: "Press Release",
      category: "Criminal Justice"
    },
    {
      title: "Joint Statement on Educational Equity in Saint Lucie Schools",
      excerpt: "Partnership with local education advocates addresses resource disparities and academic achievement gaps.",
      date: "February 10, 2024",
      type: "Press Release",
      category: "Education"
    },
    {
      title: "Economic Opportunity Initiative Launch Announcement",
      excerpt: "New program focuses on workforce development, entrepreneurship support, and economic empowerment in underserved communities.",
      date: "January 28, 2024",
      type: "Press Release",
      category: "Economic Opportunity"
    },
    {
      title: "Healthcare Access Advocacy Update",
      excerpt: "Chapter's ongoing efforts to address healthcare disparities and improve medical access in Saint Lucie County communities.",
      date: "January 20, 2024",
      type: "Press Release",
      category: "Healthcare"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-atlantic-blue text-soft-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">News & Updates</h1>
            <p className="text-xl md:text-2xl text-golden-sun max-w-3xl mx-auto">
              Stay informed with chapter news, curated stories, and official statements on civil rights issues
            </p>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-16 bg-light-sand coastal-texture">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-soft-white rounded-2xl shadow-xl overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="p-8 lg:p-12">
                <div className="flex items-center mb-4">
                  <span className="bg-golden-sun text-atlantic-blue px-3 py-1 rounded-full text-sm font-medium">
                    {featuredNews.category}
                  </span>
                  <span className="text-gray-500 ml-4 text-sm">Featured Story</span>
                  {!featuredNews.isExternal && (
                    <span className="bg-atlantic-blue text-soft-white px-2 py-1 rounded text-xs ml-2">
                      Original Content
                    </span>
                  )}
                </div>
                
                <h2 className="text-3xl font-bold text-atlantic-blue mb-4">{featuredNews.title}</h2>
                <p className="text-gray-600 mb-6">{featuredNews.excerpt}</p>
                
                <div className="flex items-center text-sm text-gray-500 mb-6">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span className="mr-4">{featuredNews.date}</span>
                  <User className="w-4 h-4 mr-2" />
                  <span className="mr-4">{featuredNews.author}</span>
                  <Clock className="w-4 h-4 mr-2" />
                  <span>{featuredNews.readTime}</span>
                </div>
                
                <a
                  href="#read-more"
                  className="inline-flex items-center text-atlantic-blue hover:text-coastal-teal transition-colors font-semibold"
                >
                  Read Full Article
                  <ChevronRight className="ml-2 w-4 h-4" />
                </a>
              </div>
              
              <div className="lg:order-first">
                <img
                  src={featuredNews.image}
                  alt="Featured news story"
                  className="w-full h-64 lg:h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News Categories */}
      <section className="py-8 bg-soft-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <h3 className="text-lg font-semibold text-atlantic-blue mb-2">Filter by Topic</h3>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  index === 0
                    ? 'bg-atlantic-blue text-soft-white'
                    : 'bg-light-sand text-gray-700 hover:bg-golden-sun hover:text-atlantic-blue'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* News Articles Grid */}
      <section className="py-20 bg-soft-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsArticles.map((article, index) => (
              <article key={index} className="bg-light-sand rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="bg-golden-sun text-atlantic-blue px-2 py-1 rounded text-xs font-medium">
                        {article.category}
                      </span>
                      {article.isExternal && (
                        <span className="bg-coastal-teal text-soft-white px-2 py-1 rounded text-xs font-medium flex items-center">
                          <ExternalLink className="w-3 h-3 mr-1" />
                          External
                        </span>
                      )}
                      {article.type === 'original' && (
                        <span className="bg-atlantic-blue text-soft-white px-2 py-1 rounded text-xs font-medium">
                          Chapter
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-atlantic-blue mb-3">{article.title}</h3>
                  <p className="text-gray-600 mb-4">{article.excerpt}</p>
                  
                  <div className="flex items-center text-sm text-gray-500 mb-4">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span className="mr-4">{article.date}</span>
                    <Clock className="w-4 h-4 mr-2" />
                    <span>{article.readTime}</span>
                  </div>
                  
                  {article.isExternal && article.source && (
                    <div className="text-xs text-gray-500 mb-3">
                      Source: {article.source}
                    </div>
                  )}
                  
                  <a
                    href={article.isExternal ? article.externalUrl : "#read-more"}
                    target={article.isExternal ? "_blank" : "_self"}
                    rel={article.isExternal ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center text-atlantic-blue hover:text-coastal-teal transition-colors font-medium"
                  >
                    {article.isExternal ? 'Read on ' + article.source : 'Read More'}
                    {article.isExternal ? (
                      <ExternalLink className="ml-1 w-4 h-4" />
                    ) : (
                      <ChevronRight className="ml-1 w-4 h-4" />
                    )}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Press Releases */}
      <section className="py-20 bg-light-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-atlantic-blue mb-6">Press Releases</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Official statements and announcements from NAACP Saint Lucie County on key civil rights issues
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pressReleases.map((release, index) => (
              <div key={index} className="bg-soft-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-atlantic-blue text-soft-white px-3 py-1 rounded text-xs font-medium">
                    {release.type}
                  </span>
                  <span className="bg-golden-sun text-atlantic-blue px-2 py-1 rounded text-xs font-medium">
                    {release.category}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-atlantic-blue mb-3">{release.title}</h3>
                <p className="text-gray-600 mb-4 text-sm">{release.excerpt}</p>
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span>{release.date}</span>
                </div>
                <a
                  href="#view-release"
                  className="inline-flex items-center text-atlantic-blue hover:text-coastal-teal transition-colors font-medium"
                >
                  View Full Release
                  <ChevronRight className="ml-2 w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section id="stay-updated" className="py-20 bg-ocean-wave text-soft-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Stay Updated</h2>
          <p className="text-lg text-golden-sun mb-8 max-w-3xl mx-auto">
            Subscribe to our newsletter to receive the latest news, event announcements,
            and important updates directly in your inbox.
          </p>
          <div className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-golden-sun"
              />
              <button className="bg-golden-sun text-atlantic-blue px-6 py-3 rounded-xl font-semibold hover:bg-yellow-300 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}