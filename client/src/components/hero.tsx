export default function Hero() {
  return (
    <section id="home" className="pt-16 md:pt-20">
      <div className="relative hero-bg h-screen flex items-center coastal-texture">
        {/* Coastal decorative elements */}
        <div className="absolute top-20 left-10 w-16 h-16 opacity-20">
          <div className="w-full h-full rounded-full bg-golden-sun animate-pulse"></div>
        </div>
        <div className="absolute bottom-20 right-10 w-12 h-12 opacity-20">
          <div className="w-full h-full rounded-full bg-coastal-teal animate-pulse delay-1000"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white relative z-10">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 drop-shadow-lg">
            NAACP Saint Lucie County Branch
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl mb-12 max-w-4xl mx-auto leading-relaxed text-golden-sun font-medium drop-shadow-md">
            Empowering Our Future. Preserving Our Legacy.
          </p>
        </div>
      </div>
    </section>
  );
}
