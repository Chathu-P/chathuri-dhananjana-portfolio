"use client";
import { GraduationCap, FolderGit2, Brain, Layers } from "lucide-react";
import Image from "next/image";

const stats = [
  { label: "Academic Status", value: "Final Year", icon: GraduationCap },
  { label: "Practical Experience", value: "10+ Projects", icon: FolderGit2 },
  { label: "Research Interests", value: "AI + ML", icon: Brain },
  { label: "Development", value: "Full Stack", icon: Layers },
];

export default function About() {
  return (
    <section id="about" className="relative py-16 overflow-hidden">
      <div className="orb w-72 h-72 bg-violet-500/10 top-10 right-0" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section header */}
        <div className="text-center mb-16">
          <span className="font-mono text-lg sm:text-2xl tracking-widest text-indigo-400 uppercase">
            01. About Me
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-black break-words">
            Crafting Code with{" "}
            <span className="gradient-text">Purpose</span>
          </h2>
        </div>

        {/* Profile + Text */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Avatar */}
          <div className="flex justify-center">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96">
              <div className="absolute inset-0 rounded-full border border-dashed border-indigo-500/30 animate-spin-slow" />
              <div className="absolute inset-4 rounded-full border border-dashed border-violet-500/30 animate-spin-slow" style={{ animationDirection: "reverse", animationDuration: "12s" }} />
              <div className="absolute inset-6 rounded-full overflow-hidden border border-white/15">
                <Image src="/profile.jpg" alt="Profile" fill className="object-cover object-top" />
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="space-y-5 text-justify text-xs sm:text-base">
            <p className="text-gray-300 text-m leading-relaxed">
              I&apos;m a final-year{" "}
              <span className="text-indigo-400 font-semibold">Computer Science and Technology</span>{" "}
              undergraduate at{" "}
              <span className="text-violet-300 font-semibold">Uva Wellassa University</span>,
              Badulla, Sri Lanka, passionate about technology, innovation, and building solutions
              that make a difference.
            </p>
            <p className="text-gray-400 leading-relaxed">
              As a{" "}
              <span className="text-indigo-400 font-semibold">Full-Stack Developer</span> and
              aspiring{" "}
              <span className="text-violet-400 font-semibold">AI/ML Engineer</span>, I enjoy
              exploring the intersection of software engineering and Artificial Intelligence,
              transforming complex ideas into intelligent, scalable, and user-friendly applications.
            </p>
            <p className="text-gray-400 leading-relaxed">
              My journey spans{" "}
              <span className="text-indigo-300 font-mono text-sm">full-stack development</span>,{" "}
              <span className="text-indigo-300 font-mono text-sm">backend engineering</span>, and{" "}
              <span className="text-indigo-300 font-mono text-sm">machine learning</span>. I&apos;m
              driven by curiosity, enjoy tackling challenging problems, and constantly seek
              opportunities to learn, experiment, and turn innovative ideas into practical solutions.
            </p>
            <p className="text-gray-400 leading-relaxed">
              I believe great technology goes beyond writing code — it&apos;s about creating
              meaningful experiences, solving real-world problems, and continuously pushing the
              boundaries of what&apos;s possible.
            </p>
            <p className="text-indigo-400 font-mono text-sm tracking-wide">
              Always learning. Always experimenting. Always building something better.
            </p>
          </div>
        </div>

        {/* Stats — full-width 4-card row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-14">
          {stats.map(({ label, value, icon: Icon }) => (
            <div key={label} className="glass glass-hover rounded-xl p-5 flex flex-col items-center text-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 flex items-center justify-center">
                <Icon size={20} className="text-indigo-400" />
              </div>
              <div>
                <div className="font-black text-lg gradient-text leading-tight">{value}</div>
                <div className="text-xs text-gray-500 mt-1">{label}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
