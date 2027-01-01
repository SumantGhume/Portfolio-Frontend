import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Eye, EyeOff, Loader2, Lock, ShieldCheck, Sparkles } from "lucide-react";
import api from "../api/client";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const { isAuthenticated, login, setupAdmin } = useAuth();
  const toast = useToast();

  const [mode, setMode] = useState("login"); // "login" | "setup"
  const [checking, setChecking] = useState(true);
  const [backendOffline, setBackendOffline] = useState(false);

  const [name, setName] = useState("Sumant Ghume");
  const [email, setEmail] = useState("sumantghume12@gmail.com");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/admin", { replace: true });
      return;
    }
    let active = true;
    async function checkStatus() {
      try {
        const { data } = await api.get("/auth/status");
        if (active && data.needsSetup) {
          setMode("setup");
        }
      } catch {
        if (active) setBackendOffline(true);
      } finally {
        if (active) setChecking(false);
      }
    }
    checkStatus();
    return () => {
      active = false;
    };
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      if (mode === "setup") {
        await setupAdmin({ name, email, password, seedPortfolio: true });
        toast.success("Admin created & portfolio initialized!");
      } else {
        await login(email, password);
        toast.success("Welcome back!");
      }
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(err.friendlyMessage || "Authentication failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#050816] bg-cyber-grid flex items-center justify-center p-5 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 bg-sky-500/20 blur-[120px] rounded-full" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 bg-purple-500/20 blur-[120px] rounded-full" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md glass-panel rounded-3xl p-7 sm:p-9 relative z-10 shadow-2xl border border-sky-500/25"
      >
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-slate-500 dark:text-slate-400 hover:text-sky-500 mb-6 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Portfolio
        </Link>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-500 via-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            {mode === "setup" ? (
              <ShieldCheck className="w-6 h-6 text-white" />
            ) : (
              <Lock className="w-6 h-6 text-white" />
            )}
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              {mode === "setup" ? "Initialize Admin" : "Admin Sign In"}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {mode === "setup"
                ? "First-time setup: creates your admin account & seeds data"
                : "Manage projects, images, skills & languages"}
            </p>
          </div>
        </div>

        {checking ? (
          <div className="py-12 flex flex-col items-center gap-3 text-slate-500">
            <Loader2 className="w-6 h-6 animate-spin text-sky-500" />
            <span className="text-xs font-mono-tech">Checking API status...</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {backendOffline && (
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-700 dark:text-amber-300 leading-relaxed">
                Backend API is not connected yet. Start the backend server with a valid{" "}
                <code className="font-mono-tech">MONGO_URI</code> &amp;{" "}
                <code className="font-mono-tech">JWT_SECRET</code> in{" "}
                <code className="font-mono-tech">backend/.env</code> (or set{" "}
                <code className="font-mono-tech">VITE_API_URL</code> on Vercel).
              </div>
            )}

            {error && (
              <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-600 dark:text-rose-300">
                {error}
              </div>
            )}

            {mode === "setup" && (
              <div className="p-3 rounded-xl bg-sky-500/10 border border-sky-500/25 text-xs text-sky-700 dark:text-sky-300 flex items-start gap-2">
                <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  No admin exists in your database yet. Create yours once — your portfolio projects, skills, and journey will be pre-seeded automatically!
                </span>
              </div>
            )}

            {mode === "setup" && (
              <div>
                <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm focus:outline-none focus:border-sky-500"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="sumantghume12@gmail.com"
                className="w-full px-4 py-3 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm focus:outline-none focus:border-sky-500"
              />
            </div>

            <div>
              <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password (min 6 chars)"
                  className="w-full pl-4 pr-11 py-3 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm focus:outline-none focus:border-sky-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-500 text-white text-sm font-semibold shadow-xl shadow-indigo-500/25 hover:-translate-y-0.5 transition disabled:opacity-60"
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
              {mode === "setup" ? "Create Admin & Launch CMS" : "Sign In to Dashboard"}
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
}
