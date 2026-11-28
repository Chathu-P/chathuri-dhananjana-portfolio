"use client";
import { Code2, Shield, Globe, Cpu, ArrowUpRight } from "lucide-react";

const activities = [
  {
    role: "CSI-Dev Team – Active Member | Full-Stack Developer",
    organization:
      "Department of Computer Science and Informatics, Uva Wellassa University of Sri Lanka",
    period: null,
    link: "https://csi-dev.uwu.ac.lk/",
    linkLabel: "Official Website",
    description:
      "Actively involved in a university-based software development team, collaborating with fellow developers to design and build impactful software solutions. Contributing to full-stack development activities while strengthening technical skills, teamwork, problem-solving, and collaborative software engineering practices.",
    tags: ["Full-Stack Development", "Software Engineering", "Team Collaboration"],
    icon: Code2,
    accent: "indigo",
  },
  {
    role: "Cyber Security Hub – Member",
    organization: "Uva Wellassa University of Sri Lanka",
    period: "2025",
    link: null,
    linkLabel: null,
    description:
      "Member of the university's Cyber Security Hub, engaging with the cybersecurity community and developing awareness of information security, digital safety, and emerging cybersecurity technologies.",
    tags: ["Cybersecurity", "Information Security", "Digital Safety"],
    icon: Shield,
    accent: "violet",
  },
  {
    role: "FOSS Community – Junior Committee Member",
    organization: "Uva Wellassa University of Sri Lanka",
    period: "2025",
    link: null,
    linkLabel: null,
    description:
      "Served as a Junior Committee Member, participating in community activities that promote Free and Open Source Software (FOSS), collaboration, knowledge sharing, and open-source technology.",
    tags: ["Open Source", "FOSS", "Knowledge Sharing"],
    icon: Globe,
    accent: "indigo",
  },
  {
    role: "IEEE – Member",
    organization: "Uva Wellassa University of Sri Lanka",
    period: null,
    link: null,
    linkLabel: null,
    description:
      "Member of the Institute of Electrical and Electronics Engineers (IEEE), engaging with a global professional community dedicated to technological innovation, engineering, and professional development.",
    tags: ["IEEE", "Technological Innovation", "Professional Development"],
    icon: Cpu,
    accent: "violet",
  },
];

export default function Extracurricular() {
  return (
    <section id="activities" className="relative py-16 overflow-hidden">
      <div className="orb w-72 h-72 bg-violet-500/8 top-0 left-0" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-lg sm:text-2xl tracking-widest text-indigo-400 uppercase">
            05. Extra-Curricular Activities
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-black">
            Beyond the <span className="gradient-text">Classroom</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            University teams, technical communities, and professional memberships
          </p>
        </div>

        {/* 2x2 Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {activities.map((item) => {
            const Icon = item.icon;
            const isIndigo = item.accent === "indigo";
            return (
              <div
                key={item.role}
                className="glass glass-hover rounded-2xl p-4 sm:p-6 border border-white/10 hover:border-white/20 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-4 flex-wrap">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${isIndigo
                        ? "bg-indigo-500/15 border border-indigo-500/25 text-indigo-400"
                        : "bg-violet-500/15 border border-violet-500/25 text-violet-400"
                        }`}
                    >
                      <Icon size={20} />
                    </div>

                    <div className="flex items-center gap-2">
                      {item.period && (
                        <span className="glass border border-white/10 px-3 py-1 rounded-full font-mono text-xs text-gray-300">
                          {item.period}
                        </span>
                      )}
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 hover:bg-indigo-500/30 hover:text-white font-mono text-xs transition-colors"
                        >
                          {item.linkLabel} <ArrowUpRight size={13} />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="font-bold text-lg text-white mb-1.5 leading-snug">
                    {item.role}
                  </h3>
                  <p
                    className={`font-mono text-xs mb-3 ${isIndigo ? "text-indigo-400" : "text-violet-400"
                      }`}
                  >
                    {item.organization}
                  </p>
                  <p className="text-gray-400 text-sm leading-relaxed mb-5 text-justify">
                    {item.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`px-2.5 py-0.5 rounded-md font-mono text-xs ${isIndigo
                        ? "text-indigo-300 bg-indigo-500/10"
                        : "text-violet-300 bg-violet-500/10"
                        }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

