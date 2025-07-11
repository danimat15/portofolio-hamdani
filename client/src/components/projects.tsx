import { useState } from "react";

interface ProjectProps {
  category: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  categoryColor: string;
  categoryLabel: string;
}

function ProjectCard({ category, title, description, image, technologies, categoryColor, categoryLabel }: ProjectProps) {
  return (
    <div className={`project-card card-gradient rounded-2xl overflow-hidden border border-slate-600/20 hover:border-${categoryColor}-500/50 transition-all`} data-category={category}>
      <img 
        src={image} 
        alt={title}
        className="w-full h-48 object-cover"
      />
      <div className="p-6">
        <div className="flex items-center mb-3">
          <div className={`w-3 h-3 bg-${categoryColor}-500 rounded-full mr-2`}></div>
          <span className={`text-${categoryColor}-400 text-sm font-medium`}>{categoryLabel}</span>
        </div>
        <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
        <p className="text-slate-400 mb-4">{description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {technologies.map((tech, index) => (
            <span 
              key={index}
              className={`bg-${categoryColor}-500/20 text-${categoryColor}-400 px-3 py-1 rounded-full text-sm`}
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="flex gap-3">
          <button className={`bg-${categoryColor}-500 hover:bg-${categoryColor}-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all`}>
            <i className="fas fa-external-link-alt mr-2"></i>Live Demo
          </button>
          <button className={`border border-${categoryColor}-500 text-${categoryColor}-400 hover:bg-${categoryColor}-500 hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition-all`}>
            <i className="fab fa-github mr-2"></i>GitHub
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");

  const projects = [
    {
      category: "data-science",
      title: "Prediksi Harga Rumah",
      description: "Model machine learning untuk memprediksi harga rumah berdasarkan berbagai fitur menggunakan algoritma Random Forest dan XGBoost.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["Python", "Scikit-learn", "Pandas"],
      categoryColor: "blue",
      categoryLabel: "Data Science"
    },
    {
      category: "full-stack",
      title: "E-Commerce Platform",
      description: "Platform e-commerce modern dengan fitur lengkap termasuk sistem pembayaran, inventory management, dan dashboard analytics.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["React", "Node.js", "PostgreSQL"],
      categoryColor: "purple",
      categoryLabel: "Full Stack"
    },
    {
      category: "visualization",
      title: "COVID-19 Analytics Dashboard",
      description: "Dashboard interaktif untuk memvisualisasikan data COVID-19 dengan berbagai chart dan filter yang dapat disesuaikan.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["D3.js", "React", "Python"],
      categoryColor: "orange",
      categoryLabel: "Data Visualization"
    },
    {
      category: "data-science",
      title: "Analisis Sentimen Twitter",
      description: "Sistem analisis sentimen untuk tweet menggunakan Natural Language Processing dengan akurasi 87% untuk klasifikasi positif/negatif.",
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["Python", "NLTK", "TensorFlow"],
      categoryColor: "blue",
      categoryLabel: "Data Science"
    },
    {
      category: "full-stack",
      title: "Task Management App",
      description: "Aplikasi manajemen tugas dengan fitur kanban board, real-time collaboration, dan integrasi dengan calendar.",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["Next.js", "Socket.io", "MongoDB"],
      categoryColor: "purple",
      categoryLabel: "Full Stack"
    },
    {
      category: "data-science",
      title: "Image Classification AI",
      description: "Sistem klasifikasi gambar menggunakan CNN untuk mendeteksi dan mengklasifikasikan objek dengan akurasi 92%.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["Python", "TensorFlow", "OpenCV"],
      categoryColor: "blue",
      categoryLabel: "Data Science"
    },
  ];

  const filteredProjects = activeFilter === "all" ? projects : projects.filter(project => project.category === activeFilter);

  const filterButtons = [
    { id: "all", label: "Semua Proyek" },
    { id: "data-science", label: "Data Science" },
    { id: "full-stack", label: "Full Stack" },
    { id: "visualization", label: "Visualization" },
  ];

  return (
    <section id="projects" className="py-20 bg-slate-900/50">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Portfolio Proyek</h2>
            <p className="text-xl text-slate-400">Koleksi project Data Science dan Full Stack Development</p>
          </div>

          {/* Project Categories */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {filterButtons.map((button) => (
              <button
                key={button.id}
                onClick={() => setActiveFilter(button.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all ${
                  activeFilter === button.id
                    ? "bg-blue-500 text-white"
                    : "bg-slate-700 text-slate-300 hover:bg-blue-500 hover:text-white"
                }`}
              >
                {button.label}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={index}
                category={project.category}
                title={project.title}
                description={project.description}
                image={project.image}
                technologies={project.technologies}
                categoryColor={project.categoryColor}
                categoryLabel={project.categoryLabel}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
