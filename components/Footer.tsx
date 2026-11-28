"use client";
import { Github, Linkedin, Mail, Download, Heart } from "lucide-react";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#activities", label: "Activities" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
            <div className="text-center md:text-left">
              <div className="font-mono text-lg font-bold gradient-text mb-1">
                Chathuri Dhananjana
              </div>
              <p className="text-xs text-gray-500">
                Software Engineering &amp; AI/ML Undergraduate
              </p>
            </div>

            {/* Nav */}
            <ul className="flex flex-wrap gap-x-6 gap-y-2 justify-center">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="font-mono text-xs text-gray-500 hover:text-indigo-400 transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>

              {/* Actions & Social */}
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href="/resume.pdf"
                  download
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg glass border border-violet-500/25 text-violet-300 hover:text-white hover:border-violet-400/50 font-mono text-xs transition-all"
                >
                  <Download size={14} />
                  Download CV
                </a>
                {[
                  { icon: Github, href: "https://github.com/Chathu-P", label: "GitHub" },
                  {
                    icon: Linkedin,
                    href: "https://www.linkedin.com/in/chathuri-dhananjana-646412314",
                    label: "LinkedIn",
                  },
                  { icon: Mail, href: "mailto:chathuridhananjana.pa@gmail.com", label: "Email" },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    aria-label={label}
                    className="w-9 h-9 rounded-lg glass border border-white/8 flex items-center justify-center text-gray-500 hover:text-indigo-400 hover:border-indigo-400/30 transition-all"
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 text-center">
              <p className="text-xs text-gray-600 font-mono flex items-center justify-center gap-1.5">
                Built with using Next.js &amp;
                Tailwind CSS &mdash; &copy; {new Date().getFullYear()} Chathuri Dhananjana
              </p>
            </div>
          </div>
        </footer>
        );
}
