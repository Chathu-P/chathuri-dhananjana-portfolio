"use client";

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

export default function SoftSkills() {
  return (
    <section id="soft-skills" className="relative py-28 overflow-hidden">
      <div className="orb w-72 h-72 bg-violet-500/8 top-0 right-0" />
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs tracking-widest text-indigo-400 uppercase">
            03. Soft Skills
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-black">
            Soft Skills &amp; <span className="gradient-text">Languages</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            Interpersonal strengths, work ethic, and languages I communicate in
          </p>
        </div>

        {/* Soft Skills & Languages cards */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="glass rounded-2xl p-6 border border-indigo-400/20 md:col-span-2">
            <h3 className="font-mono text-sm font-semibold mb-4 text-indigo-300">
              // Soft Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {softSkills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 rounded-full font-mono text-xs transition-colors cursor-default bg-indigo-400/10 text-indigo-200 border border-indigo-400/20 hover:bg-indigo-400/20"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="glass rounded-2xl p-6 border border-violet-500/20">
            <h3 className="font-mono text-sm font-semibold mb-4 text-violet-400">
              // Languages
            </h3>
            <div className="flex flex-wrap gap-2">
              {languages.map((lang) => (
                <span
                  key={lang}
                  className="px-3 py-1 rounded-full font-mono text-xs transition-colors cursor-default bg-violet-500/10 text-violet-300 border border-violet-500/20 hover:bg-violet-500/20"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

