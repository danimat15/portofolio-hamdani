import Navigation from "@/components/navigation";
import Footer from "@/components/footer";

export default function Business() {
  const businessServices = [
    {
      title: "Data Analytics Consulting",
      description: "Membantu perusahaan mengoptimalkan data mereka untuk pengambilan keputusan yang lebih baik dengan analisis mendalam dan visualisasi yang powerful.",
      icon: "fas fa-chart-line",
      color: "blue",
      features: [
        "Analisis Data Prediktif",
        "Dashboard Interaktif",
        "Business Intelligence",
        "Machine Learning Implementation"
      ]
    },
    {
      title: "Custom Web Development",
      description: "Membangun aplikasi web modern yang scalable dan user-friendly dengan teknologi terkini untuk kebutuhan bisnis Anda.",
      icon: "fas fa-code",
      color: "purple",
      features: [
        "Full Stack Development",
        "E-commerce Solutions",
        "API Development",
        "Mobile-Responsive Design"
      ]
    },
    {
      title: "Machine Learning Solutions",
      description: "Mengembangkan model AI dan ML custom yang dapat mengotomatisasi proses bisnis dan memberikan insight yang valuable.",
      icon: "fas fa-robot",
      color: "green",
      features: [
        "Computer Vision",
        "Natural Language Processing",
        "Predictive Analytics",
        "Automation Systems"
      ]
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      company: "Tech Startup Inc.",
      text: "Solusi data analytics yang diberikan sangat membantu kami dalam mengoptimalkan strategi marketing. ROI meningkat 40% dalam 3 bulan.",
      rating: 5
    },
    {
      name: "Michael Chen",
      company: "E-commerce Solutions",
      text: "Web development yang profesional dan tepat waktu. Platform e-commerce kami sekarang bisa handle 10x lebih banyak transaksi.",
      rating: 5
    },
    {
      name: "Lisa Rodriguez",
      company: "Manufacturing Corp",
      text: "Implementasi machine learning untuk quality control sangat impressive. Defect rate turun 60% sejak implementasi.",
      rating: 5
    }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="bg-slate-900 text-slate-200 font-sans">
      <Navigation />
      
      {/* Hero Section */}
      <section className="min-h-screen hero-gradient tech-pattern relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10"></div>
        <div className="container mx-auto px-4 pt-20 pb-16 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-block bg-blue-500/20 px-6 py-3 rounded-full mb-8">
              <span className="text-blue-400 font-mono text-sm">Transforming Business Through Technology</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              <span className="text-white">Solusi Teknologi</span>
              <br />
              <span className="text-blue-400">untuk Bisnis</span>
              <span className="text-purple-400"> Modern</span>
            </h1>
            <p className="text-xl text-slate-400 mb-12 max-w-3xl mx-auto">
              Menghadirkan inovasi melalui Data Science, Machine Learning, dan Full Stack Development 
              untuk mengoptimalkan kinerja bisnis Anda di era digital.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => scrollToSection("services")}
                className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-medium transition-all glow-animation"
              >
                Lihat Layanan
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="border border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white px-8 py-3 rounded-lg font-medium transition-all"
              >
                Konsultasi Gratis
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-4">Layanan Kami</h2>
              <p className="text-xl text-slate-400">Solusi teknologi komprehensif untuk kebutuhan bisnis Anda</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {businessServices.map((service, index) => (
                <div key={index} className="card-gradient rounded-2xl p-8 border border-slate-600/20 hover:border-blue-500/50 transition-all">
                  <div className={`w-16 h-16 bg-${service.color}-500/20 rounded-full flex items-center justify-center mb-6`}>
                    <i className={`${service.icon} text-${service.color}-400 text-2xl`}></i>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                  <p className="text-slate-400 mb-6">{service.description}</p>
                  <ul className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-slate-300">
                        <i className="fas fa-check text-green-400 mr-3"></i>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 tech-gradient">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-4">Testimoni Klien</h2>
              <p className="text-xl text-slate-400">Apa kata klien tentang layanan kami</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="card-gradient rounded-2xl p-8 border border-slate-600/20">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <i key={i} className="fas fa-star text-yellow-400"></i>
                    ))}
                  </div>
                  <p className="text-slate-300 mb-6 italic">"{testimonial.text}"</p>
                  <div>
                    <div className="text-white font-semibold">{testimonial.name}</div>
                    <div className="text-slate-400 text-sm">{testimonial.company}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-white mb-6">Siap Memulai Proyek Anda?</h2>
            <p className="text-xl text-slate-400 mb-8">
              Mari diskusikan bagaimana teknologi dapat mengoptimalkan bisnis Anda
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="mailto:hello@developer.com"
                className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-medium transition-all inline-flex items-center justify-center"
              >
                <i className="fas fa-envelope mr-2"></i>
                Hubungi via Email
              </a>
              <a 
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg font-medium transition-all inline-flex items-center justify-center"
              >
                <i className="fab fa-whatsapp mr-2"></i>
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}