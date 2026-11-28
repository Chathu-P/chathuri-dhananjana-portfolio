"use client";
import { useEffect, useRef, useState } from "react";
import { Github, Linkedin, Mail, Download, ChevronDown } from "lucide-react";

const roles = [
  "Software Engineer Intern",
  "AI/ML Engineer Intern",
  "QA Engineer Intern"
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);
  const timeout = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const current = roles[roleIdx];
    if (typing) {
      if (displayed.length < current.length) {
        timeout.current = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 70);
      } else {
        timeout.current = setTimeout(() => setTyping(false), 2000);
      }
    } else {
      if (displayed.length > 0) {
        timeout.current = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
      } else {
        setRoleIdx((i) => (i + 1) % roles.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeout.current);
  }, [displayed, typing, roleIdx]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center grid-bg overflow-hidden pt-20"
    >
      {/* Orbs */}
      <div className="orb w-96 h-96 bg-indigo-500/15 top-20 -left-32" />
      <div className="orb w-80 h-80 bg-violet-500/15 bottom-20 -right-24" />
      <div className="orb w-64 h-64 bg-slate-500/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8 mt-10 border border-green-500/30">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="font-mono text-xs text-green-400 tracking-widest uppercase">
            Available for Work
          </span>
        </div>

        {/* Name */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight mb-4">
          <span className="block text-white">Hi, I&apos;m</span>
          <span className="block gradient-text">CHATHURI DHANANJANA</span>
        </h1>

        {/* Main tagline */}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3">
          Turning curiosity into intelligent innovation.
        </h2>

        {/* Typewriter role */}
        <div className="h-10 flex items-center justify-center mb-4">
          <span className="font-mono text-base sm:text-lg md:text-xl text-gray-400">
            &lt; <span className="text-indigo-400">{displayed}</span>
            <span className="inline-block w-0.5 h-5 bg-indigo-400 ml-1 animate-pulse" />
            {" /"}
            &gt;
          </span>
        </div>

        {/* Subtitle */}
        <p className="text-indigo-400 font-semibold text-base sm:text-lg mb-5">
          Driven by curiosity, powered by code.
        </p>

        {/* Description */}
        <p className="max-w-2xl mx-auto text-gray-400 text-sm sm:text-base leading-relaxed mb-6 px-2 sm:px-0">
          I build intelligent solutions that turn complex challenges into meaningful possibilities
          through AI, software engineering, and innovative thinking.
        </p>

        {/* Skill tags */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {["AI / ML", "Software Engineering", "Problem Solving"].map((tag) => (
            <span
              key={tag}
              className="px-4 py-1.5 rounded-full font-mono text-xs border glass"
              style={{
                borderColor:
                  tag === "AI / ML"
                    ? "rgba(99,102,241,0.4)"
                    : tag === "Software Engineering"
                      ? "rgba(139,92,246,0.4)"
                      : "rgba(148,163,184,0.3)",
                color:
                  tag === "AI / ML"
                    ? "#818cf8"
                    : tag === "Software Engineering"
                      ? "#a78bfa"
                      : "#cbd5e1",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center mb-14 px-4 sm:px-0">
          <a
            href="#projects"
            className="group relative px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold text-sm overflow-hidden transition-all hover:scale-105"
          >
            <span className="relative z-10">View My Work</span>
            <div className="absolute inset-0 shimmer-btn opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
          <a
            href="#contact"
            className="px-8 py-3.5 rounded-xl glass border border-white/10 text-white font-semibold text-sm hover:border-indigo-400/40 hover:text-indigo-300 transition-all hover:scale-105"
          >
            Contact Me
          </a>
          <a
            href="/resume.pdf"
            download
            className="flex items-center gap-2 px-8 py-3.5 rounded-xl glass border border-violet-500/20 text-violet-300 font-semibold text-sm hover:border-violet-400/40 hover:text-violet-200 transition-all hover:scale-105"
          >
            <Download size={16} />
            Resume
          </a>
        </div>

        {/* Social links */}
        <div className="flex justify-center gap-3 sm:gap-4 mb-16">
          {[
            { icon: Github, href: "https://github.com/Chathu-P", label: "GitHub" },
            { icon: Linkedin, href: "https://www.linkedin.com/in/chathuri-dhananjana-646412314", label: "LinkedIn" },
            { icon: Mail, href: "mailto:chathuridhananjana.pa@gmail.com", label: "Email" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-11 h-11 flex items-center justify-center rounded-xl glass border border-white/8 text-gray-400 hover:text-indigo-400 hover:border-white/25 transition-all hover:scale-110"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>

        {/* Scroll indicator */}
        <a
          href="#about"
          className="inline-flex flex-col items-center gap-2 text-gray-500 hover:text-indigo-400 transition-colors"
        >
          <span className="font-mono text-xs tracking-widest">SCROLL</span>
          <ChevronDown size={20} className="animate-bounce" />
        </a>
      </div>
    </section>
  );
}
