import Navigation from "@/components/navigation";
import Footer from "@/components/footer";

export default function YouTube() {
  const youtubeChannels = [
    {
      title: "Data Science Tutorials",
      description: "Tutorial lengkap tentang Data Science, Machine Learning, dan Python untuk pemula hingga advanced. Belajar dari dasar hingga implementasi project nyata.",
      subscriberCount: "25.3K",
      videoCount: "180",
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      channelUrl: "https://youtube.com/@datasciencetutorials",
      topics: ["Python", "Machine Learning", "Data Analysis", "Pandas", "NumPy"],
      color: "blue"
    },
    {
      title: "Full Stack Development",
      description: "Panduan komprehensif untuk menjadi Full Stack Developer. Mulai dari HTML, CSS, JavaScript hingga React, Node.js dan database.",
      subscriberCount: "32.8K",
      videoCount: "240",
      thumbnail: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      channelUrl: "https://youtube.com/@fullstackdev",
      topics: ["React", "Node.js", "JavaScript", "TypeScript", "MongoDB"],
      color: "purple"
    },
    {
      title: "Tech Career Journey",
      description: "Berbagi pengalaman, tips karir di dunia teknologi, interview preparation, dan insight tentang industri tech. Cocok untuk fresh graduate dan career switcher.",
      subscriberCount: "18.7K",
      videoCount: "95",
      thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      channelUrl: "https://youtube.com/@techcareer",
      topics: ["Career Tips", "Interview Prep", "Tech Industry", "Networking", "Skill Development"],
      color: "green"
    }
  ];

  const featuredVideos = [
    {
      title: "Machine Learning untuk Pemula - Complete Guide",
      views: "125K",
      duration: "1:23:45",
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=225",
      videoUrl: "https://youtube.com/watch?v=example1",
      channel: "Data Science Tutorials"
    },
    {
      title: "Membangun React App dari Nol - Full Tutorial",
      views: "89K",
      duration: "2:15:30",
      thumbnail: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=225",
      videoUrl: "https://youtube.com/watch?v=example2",
      channel: "Full Stack Development"
    },
    {
      title: "Tips Interview Developer - Yang Harus Kamu Tahu",
      views: "67K",
      duration: "45:12",
      thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=225",
      videoUrl: "https://youtube.com/watch?v=example3",
      channel: "Tech Career Journey"
    }
  ];

  return (
    <div className="bg-slate-900 text-slate-200 font-sans">
      <Navigation />
      
      {/* Hero Section */}
      <section className="min-h-screen hero-gradient tech-pattern relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-transparent to-purple-500/10"></div>
        <div className="container mx-auto px-4 pt-20 pb-16 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-block bg-red-500/20 px-6 py-3 rounded-full mb-8">
              <span className="text-red-400 font-mono text-sm">
                <i className="fab fa-youtube mr-2"></i>
                Educational Content Creator
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              <span className="text-white">Belajar Teknologi</span>
              <br />
              <span className="text-red-400">melalui</span>
              <span className="text-white"> YouTube</span>
            </h1>
            <p className="text-xl text-slate-400 mb-12 max-w-3xl mx-auto">
              Bergabunglah dengan ribuan developer yang belajar Data Science, Full Stack Development, 
              dan membangun karir di industri teknologi melalui tutorial praktis dan insight berharga.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="https://youtube.com/@datasciencetutorials" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg font-medium transition-all glow-animation inline-flex items-center justify-center"
              >
                <i className="fab fa-youtube mr-2"></i>
                Subscribe Sekarang
              </a>
              <button 
                onClick={() => {
                  const element = document.getElementById("channels");
                  if (element) element.scrollIntoView({ behavior: "smooth" });
                }}
                className="border border-red-500 text-red-400 hover:bg-red-500 hover:text-white px-8 py-3 rounded-lg font-medium transition-all"
              >
                Lihat Channel
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-red-400 mb-2">76K+</div>
                <div className="text-slate-400">Total Subscribers</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-purple-400 mb-2">515+</div>
                <div className="text-slate-400">Videos Published</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-blue-400 mb-2">2.3M+</div>
                <div className="text-slate-400">Total Views</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-green-400 mb-2">4.8</div>
                <div className="text-slate-400">Average Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* YouTube Channels Section */}
      <section id="channels" className="py-20 tech-gradient">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-4">YouTube Channels</h2>
              <p className="text-xl text-slate-400">Tiga channel dengan fokus berbeda untuk membantu perjalanan belajar Anda</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {youtubeChannels.map((channel, index) => (
                <div key={index} className="card-gradient rounded-2xl overflow-hidden border border-slate-600/20 hover:border-red-500/50 transition-all">
                  <img 
                    src={channel.thumbnail} 
                    alt={channel.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-3">{channel.title}</h3>
                    <p className="text-slate-400 mb-4">{channel.description}</p>
                    
                    <div className="flex justify-between items-center mb-4">
                      <div className="flex items-center text-sm text-slate-400">
                        <i className="fas fa-users mr-1"></i>
                        {channel.subscriberCount} subscribers
                      </div>
                      <div className="flex items-center text-sm text-slate-400">
                        <i className="fas fa-video mr-1"></i>
                        {channel.videoCount} videos
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {channel.topics.map((topic, topicIndex) => (
                        <span 
                          key={topicIndex}
                          className={`bg-${channel.color}-500/20 text-${channel.color}-400 px-3 py-1 rounded-full text-sm`}
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                    
                    <a 
                      href={channel.channelUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="block w-full bg-red-500 hover:bg-red-600 text-white text-center py-3 rounded-lg font-medium transition-all"
                    >
                      <i className="fab fa-youtube mr-2"></i>
                      Subscribe Channel
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Videos Section */}
      <section className="py-20 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-4">Video Terpopuler</h2>
              <p className="text-xl text-slate-400">Video yang paling banyak ditonton dan disukai</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {featuredVideos.map((video, index) => (
                <div key={index} className="card-gradient rounded-2xl overflow-hidden border border-slate-600/20 hover:border-red-500/50 transition-all">
                  <div className="relative">
                    <img 
                      src={video.thumbnail} 
                      alt={video.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                      <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center">
                        <i className="fas fa-play text-white text-xl"></i>
                      </div>
                    </div>
                    <div className="absolute bottom-2 right-2 bg-black/80 text-white px-2 py-1 rounded text-sm">
                      {video.duration}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-white mb-2">{video.title}</h3>
                    <div className="flex justify-between items-center mb-4">
                      <div className="text-sm text-slate-400">{video.channel}</div>
                      <div className="text-sm text-slate-400">{video.views} views</div>
                    </div>
                    <a 
                      href={video.videoUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="block w-full bg-red-500 hover:bg-red-600 text-white text-center py-2 rounded-lg font-medium transition-all"
                    >
                      <i className="fas fa-play mr-2"></i>
                      Tonton Video
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 tech-gradient">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-white mb-6">Jangan Lewatkan Update Terbaru!</h2>
            <p className="text-xl text-slate-400 mb-8">
              Subscribe ke semua channel untuk mendapatkan notifikasi video tutorial terbaru
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="https://youtube.com/@datasciencetutorials" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-medium transition-all inline-flex items-center justify-center"
              >
                <i className="fab fa-youtube mr-2"></i>
                Data Science
              </a>
              <a 
                href="https://youtube.com/@fullstackdev" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-purple-500 hover:bg-purple-600 text-white px-8 py-3 rounded-lg font-medium transition-all inline-flex items-center justify-center"
              >
                <i className="fab fa-youtube mr-2"></i>
                Full Stack
              </a>
              <a 
                href="https://youtube.com/@techcareer" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg font-medium transition-all inline-flex items-center justify-center"
              >
                <i className="fab fa-youtube mr-2"></i>
                Tech Career
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}