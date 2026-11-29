"use client";
import { useState, useEffect } from "react";
import { Menu, X, Download } from "lucide-react";
import Image from "next/image";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#activities", label: "Activities" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = links.map((l) => l.href.slice(1));
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "glass border-b border-white/5 py-3" : "py-5"
        }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/15 relative flex-shrink-0">
            <Image src="/logo.jpg" alt="Logo" fill className="object-cover" />
          </div>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`relative px-4 py-2 rounded-lg font-mono text-sm transition-all duration-300 ${active === l.href.slice(1)
                  ? "text-indigo-400 bg-indigo-400/10"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
              >
                {active === l.href.slice(1) && (
                  <span className="absolute inset-x-2 bottom-0.5 h-px bg-gradient-to-r from-transparent via-indigo-400 to-transparent" />
                )}
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="/resume.pdf"
              download="Chathuri_Dhananjana_CV.pdf"
              className="ml-3 inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              <Download size={15} />
              Download CV
            </a>
          </li>
        </ul>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-gray-300 hover:text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden glass border-t border-white/5 mt-2 mx-3 sm:mx-4 rounded-xl p-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 px-4 text-gray-300 hover:text-indigo-400 font-mono text-sm border-b border-white/5 last:border-0"
            >
              {l.label}
            </a>
          ))}
          <a
            href="/resume.pdf"
            download="Chathuri_Dhananjana_CV.pdf"
            onClick={() => setMenuOpen(false)}
            className="mt-3 py-2 flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold text-sm"
          >
            <Download size={15} />
            Download CV
          </a>
        </div>
      )}
    </nav>
  );
}
