export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-600/20 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-2xl font-bold font-mono text-blue-400 mb-4">
              &lt;Portfolio/&gt;
            </div>
            <p className="text-slate-400 mb-6">
              Menciptakan solusi teknologi yang inovatif melalui Data Science dan Full Stack Development
            </p>
            <div className="flex justify-center space-x-6 mb-8">
              <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
                <i className="fab fa-linkedin text-xl"></i>
              </a>
              <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
                <i className="fab fa-github text-xl"></i>
              </a>
              <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
                <i className="fab fa-twitter text-xl"></i>
              </a>
              <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
                <i className="fab fa-instagram text-xl"></i>
              </a>
            </div>
            <div className="text-slate-500 text-sm">
              © 2024 Portfolio. Dibuat dengan <span className="text-red-500">❤️</span> menggunakan React dan TypeScript.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
