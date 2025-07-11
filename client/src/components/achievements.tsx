interface AchievementProps {
  title: string;
  organization: string;
  date: string;
  description: string;
  icon: string;
  color: string;
}

function AchievementCard({ title, organization, date, description, icon, color }: AchievementProps) {
  return (
    <div className="card-gradient rounded-2xl p-8 border border-slate-600/20 hover:border-blue-500/50 transition-all">
      <div className="flex items-start mb-4">
        <div className={`w-12 h-12 bg-${color}-500/20 rounded-full flex items-center justify-center mr-4 flex-shrink-0`}>
          <i className={`${icon} text-${color}-400 text-xl`}></i>
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
            <span className="text-blue-400 font-medium">{organization}</span>
            <span className="text-slate-400 text-sm">{date}</span>
          </div>
        </div>
      </div>
      <p className="text-slate-300 leading-relaxed">{description}</p>
    </div>
  );
}

export default function Achievements() {
  const achievements = [
    {
      title: "Best Data Science Project",
      organization: "Indonesian Data Science Competition",
      date: "2023",
      description: "Meraih juara pertama dalam kompetisi data science nasional dengan project prediksi pola konsumsi energi menggunakan machine learning yang berhasil meningkatkan efisiensi hingga 35%.",
      icon: "fas fa-trophy",
      color: "yellow"
    },
    {
      title: "Outstanding Research Paper",
      organization: "International Conference on AI",
      date: "2023",
      description: "Paper penelitian tentang 'Deep Learning untuk Deteksi Anomali dalam IoT Networks' diterima dan dipresentasikan di konferensi internasional dengan 500+ peserta dari 30 negara.",
      icon: "fas fa-medal",
      color: "blue"
    },
    {
      title: "Innovation Award",
      organization: "Tech Innovation Summit",
      date: "2022",
      description: "Mendapat penghargaan inovasi terbaik untuk pengembangan sistem prediksi cuaca berbasis AI yang membantu petani lokal meningkatkan hasil panen hingga 25%.",
      icon: "fas fa-award",
      color: "green"
    },
    {
      title: "Community Impact Recognition",
      organization: "Open Source Foundation",
      date: "2022",
      description: "Diakui atas kontribusi signifikan dalam pengembangan tools open source untuk analisis data yang telah digunakan oleh 10,000+ developer di seluruh dunia.",
      icon: "fas fa-heart",
      color: "red"
    }
  ];

  return (
    <section id="achievements" className="py-20 bg-slate-900/50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Prestasi & Penghargaan</h2>
            <p className="text-xl text-slate-400">Pencapaian yang telah diraih dalam bidang teknologi dan penelitian</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {achievements.map((achievement, index) => (
              <AchievementCard
                key={index}
                title={achievement.title}
                organization={achievement.organization}
                date={achievement.date}
                description={achievement.description}
                icon={achievement.icon}
                color={achievement.color}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}