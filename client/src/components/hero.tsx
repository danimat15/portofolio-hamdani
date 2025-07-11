export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="min-h-screen hero-gradient tech-pattern relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10"></div>
      <div className="container mx-auto px-4 pt-20 pb-16 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between min-h-[80vh]">
          <div className="lg:w-1/2 text-center lg:text-left mb-10 lg:mb-0">
            <div className="inline-block bg-blue-500/20 px-4 py-2 rounded-full mb-6">
              <span className="text-blue-400 font-mono text-sm">console.log("Hello World!")</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              <span className="text-white">Data Science</span>
              <span className="text-blue-400"> & </span>
              <span className="text-purple-400">Full Stack</span>
              <br />
              <span className="text-cyan-400">Developer</span>
            </h1>
            <p className="text-xl text-slate-400 mb-8 max-w-2xl">
              Menggabungkan kekuatan machine learning dengan pengembangan web modern untuk menciptakan solusi yang cerdas dan inovatif.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button 
                onClick={() => scrollToSection("projects")}
                className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-medium transition-all glow-animation"
              >
                Lihat Proyek
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="border border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white px-8 py-3 rounded-lg font-medium transition-all"
              >
                Hubungi Saya
              </button>
            </div>
            
            {/* Additional Navigation Links */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-6">
              <a 
                href="/business"
                className="bg-purple-500/20 border border-purple-500/30 text-purple-400 hover:bg-purple-500 hover:text-white px-6 py-2 rounded-lg font-medium transition-all inline-flex items-center justify-center"
              >
                <i className="fas fa-briefcase mr-2"></i>
                Layanan Bisnis
              </a>
              <a 
                href="/youtube"
                className="bg-red-500/20 border border-red-500/30 text-red-400 hover:bg-red-500 hover:text-white px-6 py-2 rounded-lg font-medium transition-all inline-flex items-center justify-center"
              >
                <i className="fab fa-youtube mr-2"></i>
                YouTube Channel
              </a>
            </div>
          </div>
          <div className="lg:w-1/2 relative">
            <div className="relative w-80 h-80 mx-auto float-animation">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-3xl"></div>
              <div className="relative card-gradient rounded-2xl p-8 border border-slate-600/20">
                <div className="text-center">
                  <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <i className="fas fa-code text-4xl text-white"></i>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Tech Stack</h3>
                  <div className="flex flex-wrap gap-2 justify-center">
                    <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm">Python</span>
                    <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">React</span>
                    <span className="bg-orange-500/20 text-orange-400 px-3 py-1 rounded-full text-sm">ML</span>
                    <span className="bg-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full text-sm">Node.js</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
