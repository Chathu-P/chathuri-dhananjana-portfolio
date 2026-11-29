"use client";

const skillGroups = [
  {
    category: "Programming Languages & Frontend",
    color: "blue",
    skills: [
      "Python", "Java", "C", "JavaScript", "PHP",
      "HTML5", "CSS3", "React.js", "React Native",
      "Next.js", "Vite", "Tailwind CSS",
    ],
  },
  {
    category: "Backend Development",
    color: "violet",
    skills: [
      "FastAPI", "Java Spring Boot", "ASP.NET Core", "Node.js",
      "RESTful APIs", "JWT Authentication", "Hibernate",
    ],
  },
  {
    category: "Databases & Backend Services",
    color: "slate",
    skills: ["MySQL", "PostgreSQL", "Firebase", "SQLAlchemy"],
  },
  {
    category: "AI & Machine Learning",
    color: "indigo",
    skills: [
      "Machine Learning", "Deep Learning", "Explainable AI (XAI)",
      "TensorFlow", "PyTorch", "OpenCV",
    ],
  },
  {
    category: "Development Tools & Platforms",
    color: "violet",
    skills: [
      "Git", "GitHub", "Postman", "Swagger",
      "Google Colab", "Jupyter Notebook", "VS Code",
      "pgAdmin", "Figma",
    ],
  },
  {
    category: "Software Engineering & Methodologies",
    color: "slate",
    skills: [
      "Object-Oriented Programming (OOP)",
      "Software Development Life Cycle (SDLC)",
      "Agile Methodology", "Jira",
      "Problem Solving", "System Design", "Data structures"
    ],
  },
];

const softSkills = [
  "Problem Solving",
  "Critical Thinking",
  "Teamwork & Collaboration",
  "Communication",
  "Adaptability",
  "Time Management",
  "Self-Learning",
  "Attention to Detail",
  "Creativity & Innovation",
  "Analytical Thinking",
];

const languages = ["English", "Tamil"];

const colorMap: Record<string, { border: string; badge: string; heading: string }> = {
  blue: {
    border: "border-indigo-500/20",
    badge: "bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 hover:bg-indigo-500/20",
    heading: "text-indigo-400",
  },
  violet: {
    border: "border-violet-500/20",
    badge: "bg-violet-500/10 text-violet-300 border border-violet-500/20 hover:bg-violet-500/20",
    heading: "text-violet-400",
  },
  indigo: {
    border: "border-indigo-400/20",
    badge: "bg-indigo-400/10 text-indigo-200 border border-indigo-400/20 hover:bg-indigo-400/20",
    heading: "text-indigo-300",
  },
  slate: {
    border: "border-slate-500/20",
    badge: "bg-slate-500/10 text-slate-300 border border-slate-500/20 hover:bg-slate-500/20",
    heading: "text-slate-400",
  },
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-16 overflow-hidden">
      <div className="orb w-72 h-72 bg-indigo-500/8 bottom-0 left-0" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-lg sm:text-2xl tracking-widest text-violet-400 uppercase">
            02. Skills
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-black">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            Technical expertise, interpersonal strengths, and languages
          </p>
        </div>

        {/* Sub-section 1: Technical Skills */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <h3 className="text-2xl font-bold text-white">
              Technical <span className="gradient-text">Skills</span>
            </h3>
            <div className="h-px flex-1 bg-gradient-to-r from-indigo-500/30 to-transparent" />
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {skillGroups.map((group) => {
              const c = colorMap[group.color];
              return (
                <div
                  key={group.category}
                  className={`glass glass-hover rounded-2xl p-6 border ${c.border}`}
                >
                  <h4 className={`font-mono text-sm font-semibold mb-4 ${c.heading}`}>
                    {"//"} {group.category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`px-3 py-1 rounded-full font-mono text-xs transition-colors cursor-default ${c.badge}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sub-section 2: Soft Skills & Languages */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <h3 className="text-2xl font-bold text-white">
              Soft <span className="gradient-text">Skills</span>
            </h3>
            <div className="h-px flex-1 bg-gradient-to-r from-violet-500/30 to-transparent" />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className={`glass glass-hover rounded-2xl p-6 border md:col-span-2 ${colorMap.indigo.border}`}>
              <h4 className={`font-mono text-sm font-semibold mb-4 ${colorMap.indigo.heading}`}>
                {"//"} Soft Skills
              </h4>
              <div className="flex flex-wrap gap-2">
                {softSkills.map((skill) => (
                  <span
                    key={skill}
                    className={`px-3 py-1 rounded-full font-mono text-xs transition-colors cursor-default ${colorMap.indigo.badge}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className={`glass glass-hover rounded-2xl p-6 border ${colorMap.blue.border}`}>
              <h4 className={`font-mono text-sm font-semibold mb-4 ${colorMap.blue.heading}`}>
                {"//"} Languages
              </h4>
              <div className="flex flex-wrap gap-2">
                {languages.map((lang) => (
                  <span
                    key={lang}
                    className={`px-3 py-1 rounded-full font-mono text-xs transition-colors cursor-default ${colorMap.blue.badge}`}
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
