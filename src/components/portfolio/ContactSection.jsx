import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, Calendar, CheckCircle2, Loader2 } from "lucide-react";
import api from "../../api/client";
import { useToast } from "../../context/ToastContext";
import { SocialIcon } from "../ui/IconMap";

export default function ContactSection({ profile }) {
  const toast = useToast();
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post("/messages", form);
      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
      toast.success("Message sent! Thank you for reaching out.");
    } catch (err) {
      toast.error(
        err.friendlyMessage ||
          "Could not reach the backend API yet. Please email me directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-cyber-grid">
      <div className="pointer-events-none absolute bottom-0 left-1/3 w-[480px] h-[480px] rounded-full bg-indigo-500/12 blur-[120px]" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-block text-xs font-mono-tech uppercase tracking-[0.22em] text-sky-500 dark:text-sky-400 mb-3">
            Let&apos;s Connect
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            Have an exciting role, API integration project, or full-stack build in mind? Send a message directly to my inbox.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-6">
              Send a message
            </h3>

            {sent ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7 text-emerald-500" />
                </div>
                <h4 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Message delivered!
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 max-w-sm mx-auto">
                  Your message has been saved securely in the portfolio inbox. I&apos;ll reply soon.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="px-5 py-2 rounded-full glass-panel text-sm font-medium text-sky-500 hover:border-sky-500/40"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono-tech uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Alex Sharma"
                      className="w-full px-4 py-3 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300/80 dark:border-slate-700/80 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-sky-500 transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono-tech uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300/80 dark:border-slate-700/80 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-sky-500 transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono-tech uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Project collaboration / Opportunity"
                    className="w-full px-4 py-3 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300/80 dark:border-slate-700/80 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-sky-500 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono-tech uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about your project, timeline, or role..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300/80 dark:border-slate-700/80 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-sky-500 transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-500 text-white text-sm font-semibold shadow-xl shadow-indigo-500/25 hover:-translate-y-0.5 transition disabled:opacity-60 disabled:pointer-events-none"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Info & Availability Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="glass-panel rounded-3xl p-6 space-y-4">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Contact Information
              </h3>

              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-4 p-3.5 rounded-2xl bg-slate-100/70 dark:bg-slate-900/60 hover:border-sky-500/40 border border-transparent transition"
              >
                <div className="w-10 h-10 rounded-xl bg-sky-500/15 text-sky-500 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Email</div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                    {profile.email}
                  </div>
                </div>
              </a>

              <a
                href={`tel:${(profile.phone || "").replace(/\s+/g, "")}`}
                className="flex items-center gap-4 p-3.5 rounded-2xl bg-slate-100/70 dark:bg-slate-900/60 hover:border-sky-500/40 border border-transparent transition"
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-500/15 text-indigo-500 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Phone</div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    {profile.phone}
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-slate-100/70 dark:bg-slate-900/60">
                <div className="w-10 h-10 rounded-xl bg-purple-500/15 text-purple-500 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Location</div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    {profile.location}
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="glass-panel rounded-3xl p-6">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                Social Profiles
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {(profile.socials || []).map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target={social.url.startsWith("http") ? "_blank" : undefined}
                    rel={social.url.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="flex flex-col items-center gap-2 p-3.5 rounded-2xl bg-slate-100/70 dark:bg-slate-900/60 hover:border-sky-500/40 border border-transparent text-slate-700 dark:text-slate-200 hover:text-sky-500 transition"
                  >
                    <SocialIcon name={social.icon || social.name} className="w-5 h-5" />
                    <span className="text-xs font-medium">{social.name}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability Card + Working Schedule Call Action */}
            {profile.availableForWork && (
              <div className="rounded-3xl p-6 border border-emerald-500/30 bg-emerald-500/10 backdrop-blur-xl space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-display font-bold text-slate-900 dark:text-white">
                    {profile.availabilityTitle || "Available for work"}
                  </span>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {profile.availabilityText}
                </p>
                <a
                  href={profile.calendlyUrl || `mailto:${profile.email}`}
                  target={(profile.calendlyUrl || "").startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold transition"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  Schedule a Call
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
