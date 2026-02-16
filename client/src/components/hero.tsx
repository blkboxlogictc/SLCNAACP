import { Link } from "wouter";

export default function Hero() {
  return (
    <section id="home" className="pt-20 md:pt-24">
      <div className="relative bg-hero-gradient h-screen flex items-center heritage-texture overflow-hidden">
        {/* Heritage & Coastal decorative elements with NAACP colors */}
        <div className="absolute top-24 left-8 md:left-16 w-20 h-20 opacity-15">
          <div className="w-full h-full rounded-full bg-naacp-yellow animate-pulse shadow-naacp-glow"></div>
        </div>
        <div className="absolute top-1/3 right-8 md:right-16 w-16 h-16 opacity-20">
          <div className="w-full h-full rounded-full bg-sky-blue animate-pulse delay-1000"></div>
        </div>
        <div className="absolute bottom-32 left-8 md:left-20 w-12 h-12 opacity-25">
          <div className="w-full h-full rounded-full bg-azure animate-pulse delay-500"></div>
        </div>
        <div className="absolute bottom-1/4 right-12 md:right-24 w-14 h-14 opacity-20">
          <div className="w-full h-full rounded-full bg-grass animate-pulse delay-2000"></div>
        </div>

        {/* Subtle wave divider SVG at bottom */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
          <svg className="relative block w-full h-12 md:h-16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#ffffff" fillOpacity="0.1"></path>
          </svg>
        </div>
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white relative z-10">
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 md:mb-8 drop-shadow-xl leading-tight">
            <span className="block text-white">NAACP</span>
            <span className="block text-naacp-yellow text-shadow-lg">Saint Lucie County</span>
          </h1>
          
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl mb-4 md:mb-6 max-w-5xl mx-auto leading-relaxed font-medium drop-shadow-lg">
            Empowering Our Future. Preserving Our Legacy.
          </p>
          
          <p className="serif-accent text-base sm:text-lg md:text-xl mb-8 md:mb-12 max-w-3xl mx-auto text-naacp-yellow leading-relaxed drop-shadow-md px-4">
            "The ultimate measure of a person is not where they stand in moments of comfort and convenience, but where they stand at times of challenge and controversy."
          </p>

          {/* Call-to-Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center mt-8 md:mt-12 px-4">
            <Link href="/get-involved" className="btn-primary-gold text-base md:text-lg px-6 md:px-8 py-3 md:py-4 w-full sm:w-auto transform hover:scale-105 transition-all duration-300 shadow-2xl">
              Get Involved Today
            </Link>
            <Link href="/membership-application" className="btn-outline-yellow text-base md:text-lg px-6 md:px-8 py-3 md:py-4 w-full sm:w-auto transform hover:scale-105 transition-all duration-300 backdrop-blur-sm">
              Become a Member
            </Link>
          </div>

          {/* Quick action chips */}
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 mt-8 md:mt-12 px-4">
            <Link href="/donate" className="bg-white bg-opacity-20 backdrop-blur-sm text-white px-4 md:px-6 py-2 rounded-full hover:bg-opacity-30 transition-all duration-300 text-xs md:text-sm font-medium border border-white border-opacity-30">
              Support Our Mission
            </Link>
            <Link href="/events" className="bg-white bg-opacity-20 backdrop-blur-sm text-white px-4 md:px-6 py-2 rounded-full hover:bg-opacity-30 transition-all duration-300 text-xs md:text-sm font-medium border border-white border-opacity-30">
              Upcoming Events
            </Link>
            <Link href="/resources" className="bg-white bg-opacity-20 backdrop-blur-sm text-white px-4 md:px-6 py-2 rounded-full hover:bg-opacity-30 transition-all duration-300 text-xs md:text-sm font-medium border border-white border-opacity-30">
              Know Your Rights
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
