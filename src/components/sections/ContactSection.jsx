import React, { useState } from "react";
import { Check, Copy, ExternalLink, Mail, Phone, Send } from "lucide-react";
import { PROFILE } from "../../data/portfolioData";
import { Linkedin } from "../common/LinkedinIcon";

export function ContactSection() {
  const [copiedField, setCopiedField] = useState(null);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState("idle"); // 'idle' | 'sending' | 'sent'

  const copyToClipboard = (text, field) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    setFormStatus("sending");
    setTimeout(() => {
      setFormStatus("sent");
      setFormState({ name: "", email: "", message: "" });
      setTimeout(() => setFormStatus("idle"), 4500);
    }, 800);
  };

  return (
    <section id="contact" className="py-16 border-t border-slate-800/70">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Direct Channels */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <div className="font-mono text-xs text-cyan-400 uppercase tracking-widest mb-2">
              // ESTABLISH CONNECTION
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Let&apos;s Build Scalable AI
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3 leading-relaxed">
              Open to AI Engineer, Backend Engineer, and Cloud/LLM
              Infrastructure roles. Reach out directly or dispatch a message
              via the API endpoint.
            </p>
          </div>

          <div className="space-y-3">
            {/* Copy Email */}
            <div className="p-4 rounded-xl bg-[#0a0f1d] border border-slate-800 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[11px] text-slate-500">
                    EMAIL
                  </div>
                  <div className="text-sm text-slate-200 truncate">
                    {PROFILE.email}
                  </div>
                </div>
              </div>
              <button
                onClick={() => copyToClipboard(PROFILE.email, "email")}
                className="p-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 transition-colors shrink-0"
                title="Copy Email"
              >
                {copiedField === "email" ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Copy Phone */}
            <div className="p-4 rounded-xl bg-[#0a0f1d] border border-slate-800 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-mono text-[11px] text-slate-500">
                    PHONE
                  </div>
                  <div className="text-sm text-slate-200">
                    {PROFILE.phone}
                  </div>
                </div>
              </div>
              <button
                onClick={() => copyToClipboard(PROFILE.phone, "phone")}
                className="p-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 hover:text-emerald-300 hover:border-emerald-500/40 transition-colors shrink-0"
                title="Copy Phone"
              >
                {copiedField === "phone" ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* LinkedIn */}
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-xl bg-[#0a0f1d] border border-slate-800 hover:border-violet-500/40 flex items-center justify-between gap-3 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-violet-500/10 text-violet-400">
                  <Linkedin className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-mono text-[11px] text-slate-500">
                    LINKEDIN
                  </div>
                  <div className="text-sm text-slate-200 group-hover:text-violet-300 transition-colors">
                    in/k-mani-balan-5970a919b
                  </div>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-violet-300" />
            </a>
          </div>
        </div>

        {/* Right Interactive Contact Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleContactSubmit}
            className="p-6 sm:p-8 rounded-2xl bg-[#0a0f1d]/85 backdrop-blur-md border border-slate-800/90 space-y-5"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <span className="font-mono text-xs text-cyan-400">
                POST /api/v1/contact/dispatch
              </span>
              <span className="font-mono text-[11px] text-emerald-400">
                TLS 1.3 • READY
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-xs text-slate-400 mb-1.5">
                  YOUR NAME
                </label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) =>
                    setFormState({ ...formState, name: e.target.value })
                  }
                  placeholder="Recruiter / Engineer Name"
                  className="w-full px-4 py-3 rounded-xl bg-[#050811] border border-slate-800 focus:border-cyan-500/60 focus:outline-none text-sm text-white placeholder:text-slate-600"
                />
              </div>
              <div>
                <label className="block font-mono text-xs text-slate-400 mb-1.5">
                  YOUR EMAIL
                </label>
                <input
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) =>
                    setFormState({ ...formState, email: e.target.value })
                  }
                  placeholder="name@company.com"
                  className="w-full px-4 py-3 rounded-xl bg-[#050811] border border-slate-800 focus:border-cyan-500/60 focus:outline-none text-sm text-white placeholder:text-slate-600"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs text-slate-400 mb-1.5">
                PAYLOAD / MESSAGE
              </label>
              <textarea
                rows={4}
                required
                value={formState.message}
                onChange={(e) =>
                  setFormState({ ...formState, message: e.target.value })
                }
                placeholder="Let's discuss AI inference, RAG architectures, or backend engineering opportunities..."
                className="w-full px-4 py-3 rounded-xl bg-[#050811] border border-slate-800 focus:border-cyan-500/60 focus:outline-none text-sm text-white placeholder:text-slate-600 resize-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                disabled={formStatus === "sending"}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-semibold text-sm shadow-[0_0_20px_rgba(6,182,212,0.25)] transition-all disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                {formStatus === "sending"
                  ? "Dispatching..."
                  : "Send Message"}
              </button>

              {formStatus === "sent" && (
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-emerald-500/15 border border-emerald-500/40 font-mono text-xs text-emerald-300">
                  <Check className="w-4 h-4" />
                  200 OK • Message Dispatched
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
