import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, Calendar, CheckCircle2, Loader2 } from "lucide-react";
import api from "../../api/client";
import { useToast } from "../../context/ToastContext";
import { SocialIcon } from "../ui/IconMap";

export default function ContactSection({ profile }) {
  const toast = useToast();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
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
      toast.error(err.friendlyMessage || "Could not send message. Please email me directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 bg-[#fffbf7] dark:bg-[#0b1120] bg-theme-grid border-t border-orange-100 dark:border-slate-800/80 relative overflow-hidden"
    >
      <div className="pointer-events-none absolute -bottom-24 left-1/4 w-[420px] h-[420px] rounded-full bg-orange-200/35 dark:bg-slate-200/8 blur-[110px]" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-block px-3 py-1 rounded-full text-xs font-mono-tech uppercase tracking-[0.18em] badge-accent mb-3">
            Let&apos;s Connect
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-stone-900 dark:text-slate-100 mb-3">
            Get In <span className="text-accent">Touch</span>
          </h2>
          <p className="text-stone-600 dark:text-slate-400 text-base">
            Have an exciting role, API integration project, or full-stack build in mind? Send a message directly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-7 theme-card rounded-3xl p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-stone-900 dark:text-white mb-6">
              Send a message
            </h3>

            {sent ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-2xl badge-accent flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h4 className="font-display text-xl font-bold text-stone-900 dark:text-white">
                  Message delivered!
                </h4>
                <p className="text-sm text-stone-600 dark:text-slate-400 max-w-sm mx-auto">
                  Thank you for reaching out. I&apos;ll reply soon.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="px-5 py-2 rounded-full btn-secondary text-sm font-semibold"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 dark:text-slate-400 mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Alex Sharma"
                      className="w-full px-4 py-3 rounded-xl bg-orange-50/40 dark:bg-slate-900 border border-orange-200 dark:border-slate-700 text-sm text-stone-900 dark:text-white focus:outline-none focus:border-orange-500 dark:focus:border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 dark:text-slate-400 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-orange-50/40 dark:bg-slate-900 border border-orange-200 dark:border-slate-700 text-sm text-stone-900 dark:text-white focus:outline-none focus:border-orange-500 dark:focus:border-slate-300"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-600 dark:text-slate-400 mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Project collaboration / Opportunity"
                    className="w-full px-4 py-3 rounded-xl bg-orange-50/40 dark:bg-slate-900 border border-orange-200 dark:border-slate-700 text-sm text-stone-900 dark:text-white focus:outline-none focus:border-orange-500 dark:focus:border-slate-300"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-600 dark:text-slate-400 mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about your project, timeline, or role..."
                    className="w-full px-4 py-3 rounded-xl bg-orange-50/40 dark:bg-slate-900 border border-orange-200 dark:border-slate-700 text-sm text-stone-900 dark:text-white focus:outline-none focus:border-orange-500 dark:focus:border-slate-300 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 rounded-full btn-primary text-sm font-bold disabled:opacity-60"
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

          {/* Info Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="theme-card rounded-3xl p-6 space-y-3.5">
              <h3 className="font-display text-base font-bold text-stone-900 dark:text-white">
                Contact Details
              </h3>

              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3.5 p-3 rounded-2xl bg-orange-50/60 dark:bg-slate-900/70 border border-orange-100 dark:border-slate-700 hover:border-orange-400 dark:hover:border-slate-300 transition"
              >
                <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 text-orange-600 dark:text-slate-100 flex items-center justify-center shrink-0 shadow-xs">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-stone-500 dark:text-slate-400">Email</div>
                  <div className="text-sm font-semibold text-stone-900 dark:text-white truncate">
                    {profile.email}
                  </div>
                </div>
              </a>

              <a
                href={`tel:${(profile.phone || "").replace(/\s+/g, "")}`}
                className="flex items-center gap-3.5 p-3 rounded-2xl bg-orange-50/60 dark:bg-slate-900/70 border border-orange-100 dark:border-slate-700 hover:border-orange-400 dark:hover:border-slate-300 transition"
              >
                <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 text-orange-600 dark:text-slate-100 flex items-center justify-center shrink-0 shadow-xs">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-stone-500 dark:text-slate-400">Phone</div>
                  <div className="text-sm font-semibold text-stone-900 dark:text-white">
                    {profile.phone}
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-orange-50/60 dark:bg-slate-900/70 border border-orange-100 dark:border-slate-700">
                <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 text-orange-600 dark:text-slate-100 flex items-center justify-center shrink-0 shadow-xs">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-stone-500 dark:text-slate-400">Location</div>
                  <div className="text-sm font-semibold text-stone-900 dark:text-white">
                    {profile.location}
                  </div>
                </div>
              </div>
            </div>

            <div className="theme-card rounded-3xl p-6">
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-slate-400 mb-3">
                Social Profiles
              </h3>
              <div className="grid grid-cols-3 gap-2.5">
                {(profile.socials || []).map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target={social.url.startsWith("http") ? "_blank" : undefined}
                    rel={social.url.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-orange-50/60 dark:bg-slate-900/70 border border-orange-100 dark:border-slate-700 text-stone-700 dark:text-slate-200 hover:text-orange-600 dark:hover:text-white hover:border-orange-400 dark:hover:border-slate-300 transition"
                  >
                    <SocialIcon name={social.icon || social.name} className="w-4 h-4" />
                    <span className="text-xs font-semibold">{social.name}</span>
                  </a>
                ))}
              </div>
            </div>

            {profile.availableForWork && (
              <div className="rounded-3xl p-6 bg-gradient-to-br from-orange-500 to-orange-600 dark:from-slate-800 dark:to-slate-900 border border-orange-400/50 dark:border-slate-500/40 text-white space-y-3 shadow-xl shadow-orange-500/20 dark:shadow-slate-200/5">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-white dark:bg-slate-200 animate-pulse" />
                  <span className="font-display font-bold text-base">
                    {profile.availabilityTitle || "Available for work"}
                  </span>
                </div>
                <p className="text-sm text-orange-50 dark:text-slate-300 leading-relaxed">
                  {profile.availabilityText}
                </p>
                <a
                  href={profile.calendlyUrl || `mailto:${profile.email}`}
                  target={(profile.calendlyUrl || "").startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-slate-100 text-orange-600 dark:text-slate-900 text-xs font-bold hover:scale-105 transition"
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
