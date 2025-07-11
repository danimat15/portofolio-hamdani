interface SkillItemProps {
  skill: string;
  level: number;
  color: string;
}

function SkillItem({ skill, level, color }: SkillItemProps) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-slate-300">{skill}</span>
      <div className="flex space-x-1">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded-full ${
              i < level ? `bg-${color}-500` : 'bg-slate-600'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

interface SkillCategoryProps {
  title: string;
  icon: string;
  color: string;
  skills: Array<{ name: string; level: number }>;
}

function SkillCategory({ title, icon, color, skills }: SkillCategoryProps) {
  return (
    <div className={`card-gradient rounded-2xl p-8 border border-slate-600/20 hover:border-${color}-500/50 transition-all`}>
      <div className="text-center">
        <div className={`w-16 h-16 bg-${color}-500/20 rounded-full flex items-center justify-center mx-auto mb-4`}>
          <i className={`${icon} text-${color}-400 text-2xl`}></i>
        </div>
        <h3 className="text-xl font-bold text-white mb-4">{title}</h3>
        <div className="space-y-3">
          {skills.map((skill, index) => (
            <SkillItem key={index} skill={skill.name} level={skill.level} color={color} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
  const skillCategories = [
    {
      title: "Data Science",
      icon: "fas fa-brain",
      color: "blue",
      skills: [
        { name: "Python", level: 5 },
        { name: "Pandas & NumPy", level: 4 },
        { name: "Scikit-learn", level: 4 },
        { name: "TensorFlow", level: 3 },
      ]
    },
    {
      title: "Frontend",
      icon: "fas fa-palette",
      color: "purple",
      skills: [
        { name: "React.js", level: 5 },
        { name: "Next.js", level: 4 },
        { name: "TypeScript", level: 4 },
        { name: "Tailwind CSS", level: 5 },
      ]
    },
    {
      title: "Backend",
      icon: "fas fa-server",
      color: "green",
      skills: [
        { name: "Node.js", level: 4 },
        { name: "Express.js", level: 4 },
        { name: "PostgreSQL", level: 4 },
        { name: "MongoDB", level: 3 },
      ]
    },
    {
      title: "Tools & DevOps",
      icon: "fas fa-tools",
      color: "cyan",
      skills: [
        { name: "Git & GitHub", level: 5 },
        { name: "Docker", level: 3 },
        { name: "AWS", level: 3 },
        { name: "Jupyter", level: 4 },
      ]
    },
    {
      title: "Visualization",
      icon: "fas fa-chart-bar",
      color: "orange",
      skills: [
        { name: "Matplotlib", level: 4 },
        { name: "Seaborn", level: 4 },
        { name: "Plotly", level: 3 },
        { name: "D3.js", level: 3 },
      ]
    },
    {
      title: "Machine Learning",
      icon: "fas fa-robot",
      color: "blue",
      skills: [
        { name: "Deep Learning", level: 3 },
        { name: "NLP", level: 3 },
        { name: "Computer Vision", level: 2 },
        { name: "MLOps", level: 3 },
      ]
    },
  ];

  return (
    <section id="skills" className="py-20 tech-gradient">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Keahlian & Teknologi</h2>
            <p className="text-xl text-slate-400">Tools dan teknologi yang saya kuasai</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <SkillCategory
                key={index}
                title={category.title}
                icon={category.icon}
                color={category.color}
                skills={category.skills}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
