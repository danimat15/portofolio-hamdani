interface ResearchProps {
  title: string;
  journal: string;
  date: string;
  authors: string;
  abstract: string;
  tags: string[];
  status: 'Published' | 'Under Review' | 'In Progress';
  link?: string;
}

function ResearchCard({ title, journal, date, authors, abstract, tags, status, link }: ResearchProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Published':
        return 'green';
      case 'Under Review':
        return 'yellow';
      case 'In Progress':
        return 'blue';
      default:
        return 'gray';
    }
  };

  const statusColor = getStatusColor(status);

  return (
    <div className="card-gradient rounded-2xl p-8 border border-slate-600/20 hover:border-blue-500/50 transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="text-blue-400 font-medium">{journal}</span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-400">{date}</span>
          </div>
          <p className="text-slate-400 text-sm mb-3">{authors}</p>
        </div>
        <div className={`px-3 py-1 bg-${statusColor}-500/20 text-${statusColor}-400 rounded-full text-sm font-medium`}>
          {status}
        </div>
      </div>
      
      <p className="text-slate-300 leading-relaxed mb-4">{abstract}</p>
      
      <div className="flex flex-wrap gap-2 mb-4">
        {tags.map((tag, index) => (
          <span 
            key={index}
            className="bg-purple-500/20 text-purple-400 px-3 py-1 rounded-full text-sm"
          >
            {tag}
          </span>
        ))}
      </div>
      
      {link && (
        <div className="flex gap-3">
          <a 
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all inline-flex items-center"
          >
            <i className="fas fa-external-link-alt mr-2"></i>
            Baca Paper
          </a>
          <button className="border border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition-all">
            <i className="fas fa-download mr-2"></i>
            Download PDF
          </button>
        </div>
      )}
    </div>
  );
}

export default function Research() {
  const researchPapers = [
    {
      title: "Deep Learning Approaches for Anomaly Detection in IoT Networks",
      journal: "IEEE Internet of Things Journal",
      date: "2023",
      authors: "John Doe, Jane Smith, et al.",
      abstract: "Penelitian ini mengusulkan pendekatan deep learning yang inovatif untuk deteksi anomali dalam jaringan IoT. Menggunakan kombinasi autoencoder dan LSTM, model yang dikembangkan mampu mengidentifikasi anomali dengan akurasi 97.3% dan mengurangi false positive rate hingga 2.1%.",
      tags: ["Deep Learning", "IoT", "Anomaly Detection", "LSTM", "Autoencoder"],
      status: "Published" as const,
      link: "https://example.com/paper1"
    },
    {
      title: "Machine Learning for Predictive Analytics in Smart Agriculture",
      journal: "Journal of Agricultural Technology",
      date: "2023",
      authors: "John Doe, Agricultural Research Team",
      abstract: "Studi ini mengembangkan sistem prediktif berbasis machine learning untuk optimasi hasil pertanian. Menggunakan data sensor IoT, cuaca, dan historis tanaman, sistem dapat memprediksi hasil panen dengan akurasi 89% dan memberikan rekomendasi yang meningkatkan produktivitas hingga 25%.",
      tags: ["Machine Learning", "Agriculture", "IoT", "Predictive Analytics", "Random Forest"],
      status: "Published" as const,
      link: "https://example.com/paper2"
    },
    {
      title: "Blockchain-based Data Security Framework for Healthcare Systems",
      journal: "IEEE Transactions on Biomedical Engineering",
      date: "2024",
      authors: "John Doe, Healthcare Security Consortium",
      abstract: "Penelitian ini merancang framework keamanan data berbasis blockchain untuk sistem kesehatan. Solusi yang dikembangkan memastikan integritas data pasien sambil memungkinkan akses yang aman dan terkontrol untuk tenaga medis yang berwenang.",
      tags: ["Blockchain", "Healthcare", "Data Security", "Privacy", "Smart Contracts"],
      status: "Under Review" as const
    },
    {
      title: "Natural Language Processing for Indonesian Text Classification",
      journal: "ACM Transactions on Asian Language Information Processing",
      date: "2024",
      authors: "John Doe, NLP Research Group",
      abstract: "Pengembangan model NLP khusus untuk klasifikasi teks bahasa Indonesia dengan memanfaatkan transformer architecture. Model yang dilatih pada dataset 1M+ dokumen bahasa Indonesia mencapai F1-score 94.2% pada berbagai task klasifikasi.",
      tags: ["NLP", "Indonesian Language", "Text Classification", "Transformer", "BERT"],
      status: "In Progress" as const
    }
  ];

  return (
    <section id="research" className="py-20 tech-gradient">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Penelitian & Publikasi</h2>
            <p className="text-xl text-slate-400">Kontribusi dalam riset teknologi dan publikasi ilmiah</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {researchPapers.map((paper, index) => (
              <ResearchCard
                key={index}
                title={paper.title}
                journal={paper.journal}
                date={paper.date}
                authors={paper.authors}
                abstract={paper.abstract}
                tags={paper.tags}
                status={paper.status}
                link={paper.link}
              />
            ))}
          </div>
          
          {/* Research Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-400 mb-2">12</div>
              <div className="text-slate-400">Published Papers</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-400 mb-2">450+</div>
              <div className="text-slate-400">Citations</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-400 mb-2">8</div>
              <div className="text-slate-400">Conferences</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-yellow-400 mb-2">4.2</div>
              <div className="text-slate-400">h-index</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}