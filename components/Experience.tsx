"use client";
import { useState } from "react";
import { GraduationCap, Award } from "lucide-react";

type JourneyItem = {
  type: "education" | "certification";
  role: string;
  company: string;
  period: string;
  description: string;
  tags: string[];
};

const experiences: JourneyItem[] = [
  {
    type: "education",
    role: "BSc. (Hons) in Computer Science and Technology",
    company: "Uva Wellassa University of Sri Lanka, Badulla",
    period: "November 2023 – Present",
    description:
      "Faculty of Applied Sciences, Department of Computer Science and Informatics. Current GPA: 3.96 / 4.00.",
    tags: ["GPA: 3.96 / 4.00", "Computer Science & Technology", "Undergraduate"],
  },
  {
    type: "certification",
    role: "AI/ML Engineer – Stage 1 & 2",
    company: "Center of Open and Distance Education, Faculty of Computing, SLIIT",
    period: "2024 – 2025",
    description:
      "Completed Stage 1 and Stage 2 training in Artificial Intelligence and Machine Learning, developing foundational knowledge of AI/ML concepts and technologies.",
    tags: ["Artificial Intelligence", "Machine Learning", "SLIIT"],
  },
  {
    type: "education",
    role: "G.C.E. Advanced Level",
    company: "WP/GM/Yasodara Devi Balika Vidyalaya, Gampaha",
    period: "2021",
    description:
      "Physical Science stream — Combined Mathematics (C), Physics (C), Chemistry (C).",
    tags: ["Combined Mathematics – C", "Physics – C", "Chemistry – C"],
  },
  {
    type: "certification",
    role: "Web Design for Beginners",
    company: "Faculty of Information Technology, University of Moratuwa",
    period: "2021",
    description:
      "Completed introductory training in web design and website development fundamentals.",
    tags: ["Web Design", "HTML / CSS", "University of Moratuwa"],
  },
  {
    type: "certification",
    role: "Python for Beginners",
    company: "Faculty of Information Technology, University of Moratuwa",
    period: "2021",
    description:
      "Completed introductory training in Python programming and fundamental programming concepts.",
    tags: ["Python", "Programming Fundamentals", "University of Moratuwa"],
  },
  {
    type: "certification",
    role: "Cambridge English Certificate – International Entry 3",
    company: "Cambridge English",
    period: "2019",
    description:
      "Achieved Pass with Distinction, demonstrating English language proficiency at Entry Level 3 (Council of Europe Level B1).",
    tags: ["Pass with Distinction", "Level B1", "English Proficiency"],
  },
  {
    type: "certification",
    role: "British Council English Course",
    company: "British Council",
    period: "2019",
    description:
      "Successfully completed a 100-hour English language programme with a final grade of A.",
    tags: ["100 Hours", "Grade A", "English"],
  },
  {
    type: "certification",
    role: "Diploma Course in Computer Science",
    company: "Gampaha District Training Center (NCIT)",
    period: "2018 – 2019",
    description:
      "Completed a diploma-level programme in Computer Science.",
    tags: ["Diploma", "Computer Science", "NCIT"],
  },
  {
    type: "education",
    role: "G.C.E. Ordinary Level",
    company: "WP/GM/Yasodara Devi Balika Vidyalaya, Gampaha",
    period: "2018",
    description: "Achieved 9 A passes.",
    tags: ["9 A Passes", "G.C.E. O/L"],
  },
];

const filters = [
  { id: "all", label: "All" },
  { id: "education", label: "Education" },
  { id: "certification", label: "Certifications & Courses" },
] as const;

export default function Experience() {
  const [activeFilter, setActiveFilter] =
    useState<(typeof filters)[number]["id"]>("all");

  const visibleItems =
    activeFilter === "all"
      ? experiences
      : experiences.filter((item) => item.type === activeFilter);

  return (
    <section id="experience" className="relative py-16 overflow-hidden">
      <div className="orb w-72 h-72 bg-indigo-500/8 bottom-0 right-0" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="font-mono text-lg sm:text-2xl tracking-widest text-violet-400 uppercase">
            04. Experience
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-black">
            My <span className="gradient-text">Journey</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            Academic background, certifications, and continuous learning
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className={`px-4 py-2 rounded-full font-mono text-xs transition-all cursor-pointer ${activeFilter === f.id
                  ? "bg-gradient-to-r from-indigo-500 to-violet-600 text-white"
                  : "glass text-gray-400 hover:text-white border border-white/10"
                }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/50 via-violet-500/50 to-transparent" />

          <div className="space-y-8">
            {visibleItems.map((exp) => (
              <div key={`${exp.role}-${exp.period}`} className="relative pl-14 sm:pl-16">
                {/* Timeline dot */}
                <div className="absolute left-0 top-1 w-12 h-12 rounded-xl glass border border-white/10 flex items-center justify-center">
                  {exp.type === "education" ? (
                    <GraduationCap size={18} className="text-violet-400" />
                  ) : (
                    <Award size={18} className="text-indigo-400" />
                  )}
                </div>

                {/* Card */}
                <div className="glass glass-hover rounded-2xl p-4 sm:p-6 border border-white/5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div>
                      <h3 className="font-bold text-base sm:text-lg text-white">{exp.role}</h3>
                      <p
                        className={`font-mono text-sm ${exp.type === "education"
                            ? "text-violet-400"
                            : "text-indigo-400"
                          }`}
                      >
                        {exp.company}
                      </p>
                    </div>
                    <span className="glass border border-white/5 px-3 py-1 rounded-full font-mono text-xs text-gray-400 self-start sm:self-auto whitespace-nowrap">
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    {exp.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-2.5 py-0.5 rounded-md font-mono text-xs ${exp.type === "education"
                            ? "text-violet-300 bg-violet-500/10"
                            : "text-indigo-300 bg-indigo-500/10"
                          }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
