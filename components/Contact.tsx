"use client";
import { useState } from "react";
import { Mail, Phone, MapPin, Linkedin, Github, Send, CheckCircle, AlertCircle } from "lucide-react";

const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === "your_access_key_here") {
      setError(
        "Contact form is not configured yet. Add your real Web3Forms key to NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY in .env.local."
      );
      return;
    }

    setSending(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: form.name,
          email: form.email,
          subject: `[Portfolio] ${form.subject}`,
          message: form.message,
          from_name: "Portfolio Contact Form",
          replyto: form.email,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to send message.");
      }

      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSent(false), 4000);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again or email directly."
      );
    } finally {
      setSending(false);
    }
  };

  const contacts = [
    {
      icon: Mail,
      label: "Email",
      value: "chathuridhananjana.pa@gmail.com",
      href: "mailto:chathuridhananjana.pa@gmail.com",
      external: false,
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+94 78 193 7211",
      href: "tel:+94781937211",
      external: false,
    },
    {
      icon: MapPin,
      label: "Location",
      value: "346/B, Polhena Road, Batuwatta, Ragama",
      href: null,
      external: false,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/chathuri-dhananjana-646412314",
      href: "https://www.linkedin.com/in/chathuri-dhananjana-646412314",
      external: true,
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/Chathu-P",
      href: "https://github.com/Chathu-P",
      external: true,
    },
  ];

  return (
    <section id="contact" className="relative py-16 overflow-hidden">
      <div className="orb w-80 h-80 bg-violet-500/10 top-0 left-0" />
      <div className="orb w-64 h-64 bg-indigo-500/8 bottom-0 right-0" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-lg sm:text-2xl tracking-widest text-indigo-400 uppercase">
            06. Contact
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-black">
            Let&apos;s <span className="gradient-text">Connect</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            Have a project in mind or want to chat? My inbox is always open.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-4">
            {contacts.map(({ icon: Icon, label, value, href, external }) => (
              <div key={label} className="glass glass-hover rounded-2xl p-4 sm:p-5 border border-white/5 flex items-center gap-3 sm:gap-4">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 flex items-center justify-center shrink-0">
                  <Icon size={18} className="text-indigo-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-500 font-mono">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="text-xs sm:text-sm text-gray-200 hover:text-indigo-400 transition-colors truncate block"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm text-gray-200">{value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Availability card */}
            <div className="glass rounded-2xl p-5 border border-green-500/20 mt-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                <span className="font-mono text-xs text-green-400 uppercase tracking-widest">Available Now</span>
              </div>
              <p className="text-sm text-gray-400">
                Open to full-time roles, freelance projects, and exciting collaborations.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-5 sm:p-8 border border-white/5 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                {(["name", "email"] as const).map((field) => (
                  <div key={field}>
                    <label className="block font-mono text-xs text-gray-400 mb-2 uppercase tracking-widest">
                      {field}
                    </label>
                    <input
                      type={field === "email" ? "email" : "text"}
                      required
                      value={form[field]}
                      onChange={(e) => setForm((f) => ({ ...f, [field]: e.target.value }))}
                      placeholder={field === "name" ? "John Doe" : "john@example.com"}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500/50 focus:bg-indigo-500/5 transition-all"
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className="block font-mono text-xs text-gray-400 mb-2 uppercase tracking-widest">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                  placeholder="Project idea / Job offer / Just saying hi"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500/50 focus:bg-indigo-500/5 transition-all"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-gray-400 mb-2 uppercase tracking-widest">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell me about your project..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500/50 focus:bg-indigo-500/5 transition-all resize-none"
                />
              </div>

              {error && (
                <div className="flex items-center gap-2 rounded-xl bg-rose-500/10 border border-rose-500/30 px-4 py-3 text-xs text-rose-300 font-mono">
                  <AlertCircle size={15} className="shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={sending || sent}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold text-sm transition-all hover:scale-[1.02] disabled:opacity-70 disabled:scale-100"
              >
                {sent ? (
                  <>
                    <CheckCircle size={16} className="text-green-300" />
                    Message Sent!
                  </>
                ) : sending ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
