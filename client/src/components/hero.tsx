export default function Hero() {
  const scrollToMembership = () => {
    const element = document.getElementById('membership');
    if (element) {
      const navHeight = 80;
      const targetPosition = element.offsetTop - navHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  const scrollToDonate = () => {
    const element = document.getElementById('donate');
    if (element) {
      const navHeight = 80;
      const targetPosition = element.offsetTop - navHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="pt-16 md:pt-20">
      <div className="relative hero-bg h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
            NAACP Saint Lucie County Branch
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl mb-8 max-w-4xl mx-auto leading-relaxed">
            Ensuring the political, educational, social, and economic equality of rights of all persons and eliminating race-based discrimination.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={scrollToMembership}
              className="bg-naacp-gold text-naacp-navy px-8 py-4 rounded-lg text-lg font-semibold hover:bg-yellow-400 transition-colors"
            >
              Join Us Today
            </button>
            <button 
              onClick={scrollToDonate}
              className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-naacp-navy transition-colors"
            >
              Support Our Mission
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
