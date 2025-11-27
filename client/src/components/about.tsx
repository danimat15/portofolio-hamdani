export default function About() {
  return (
    <section id="about" className="py-20 bg-slate-900/50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Tentang Saya</h2>
            <p className="text-xl text-slate-400">Perjalanan saya dalam dunia data dan teknologi</p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=800" 
                alt="Professional developer portrait" 
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
            <div className="space-y-6">
              <p className="text-lg text-slate-300 leading-relaxed">
                Saya adalah seorang developer yang passionate dengan <span className="text-blue-400 font-semibold">Data Science</span> dan <span className="text-purple-400 font-semibold">Full Stack Development</span>. Dengan pengalaman lebih dari 3 tahun, saya telah mengembangkan berbagai solusi teknologi yang menggabungkan kecerdasan buatan dengan pengembangan web modern.
              </p>
              <p className="text-lg text-slate-300 leading-relaxed">
                Keahlian saya mencakup pengembangan model machine learning, deep learning, GenAI, analisis data, visualisasi data serta membangun aplikasi multiplatform yang scalable dan user-friendly. Saya selalu excited untuk mengeksplorasi teknologi baru dan menciptakan solusi yang memberikan impact positif.
              </p>
              <div className="flex flex-wrap gap-3 mt-6">
                <div className="bg-blue-500/20 border border-blue-500/30 rounded-lg px-4 py-2">
                  <i className="fas fa-brain text-blue-400 mr-2"></i>
                  <span className="text-white">Machine Learning</span>
                </div>
                <div className="bg-blue-500/20 border border-blue-500/30 rounded-lg px-4 py-2">
                  <i className="fas fa-gears text-blue-400 mr-2"></i>
                  <span className="text-white">Deep Learning</span>
                </div>
                <div className="bg-blue-500/20 border border-blue-500/30 rounded-lg px-4 py-2">
                  <i className="fas fa-wand-magic-sparkles text-blue-400 mr-2"></i>
                  <span className="text-white">Generative AI</span>
                </div>
                <div className="bg-purple-500/20 border border-purple-500/30 rounded-lg px-4 py-2">
                  <i className="fas fa-laptop-code text-purple-400 mr-2"></i>
                  <span className="text-white">App Development</span>
                </div>
                <div className="bg-green-500/20 border border-green-500/30 rounded-lg px-4 py-2">
                  <i className="fas fa-chart-line text-green-400 mr-2"></i>
                  <span className="text-white">Data Analysis</span>
                </div>
                <div className="bg-green-500/20 border border-green-500/30 rounded-lg px-4 py-2">
                  <i className="fas fa-chart-simple text-green-400 mr-2"></i>
                  <span className="text-white">Data Visualization</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
