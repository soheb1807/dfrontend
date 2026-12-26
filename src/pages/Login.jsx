import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Lock, ArrowRight, Sparkles, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await login(email, password);
      navigate(data.role === "admin" ? "/admin" : "/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-[88vh] flex items-center justify-center px-4 py-12 overflow-hidden">
      {/* Floating 3D Ambient Orbs */}
      <motion.div
        animate={{ y: [0, -18, 0], x: [0, 10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-10 left-10 w-72 h-72 rounded-full bg-gold/20 blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 20, 0], x: [0, -12, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-0 right-10 w-80 h-80 rounded-full bg-indigo-400/20 blur-3xl"
      />

      <div className="w-full max-w-md" style={{ perspective: "1200px" }}>
        <motion.div
          initial={{ opacity: 0, y: 28, rotateX: 8 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          whileHover={{ y: -4, rotateX: 2, rotateY: -2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative bg-white/75 backdrop-blur-2xl border border-white rounded-3xl p-8 sm:p-9 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.16),0_4px_12px_rgba(184,134,11,0.08),inset_0_1px_0_rgba(255,255,255,0.95)]"
        >
          {/* Top 3D Badge */}
          <div className="flex flex-col items-center text-center mb-7">
            <motion.div
              whileHover={{ rotate: -6, scale: 1.08 }}
              className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gold-light via-gold to-gold-dark text-white font-black text-xl flex items-center justify-center shadow-[0_12px_24px_rgba(184,134,11,0.35),inset_0_2px_4px_rgba(255,255,255,0.45)] mb-4"
            >
              DM
            </motion.div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-gold-dark bg-gold/10 border border-gold/25 px-3 py-1 rounded-full mb-2">
              <Sparkles size={12} /> Secure Workspace
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Welcome Back
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              Sign in to manage campaigns & collaborations
            </p>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-2.5 rounded-xl mb-5 shadow-sm"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail
                  size={17}
                  className="text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-white/85 border border-slate-200 focus:border-gold focus:ring-2 focus:ring-gold/20 rounded-xl pl-10 pr-4 py-2.5 text-slate-900 placeholder:text-slate-400 outline-none shadow-[inset_0_2px_4px_rgba(15,23,42,0.04)] transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock
                  size={17}
                  className="text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white/85 border border-slate-200 focus:border-gold focus:ring-2 focus:ring-gold/20 rounded-xl pl-10 pr-4 py-2.5 text-slate-900 placeholder:text-slate-400 outline-none shadow-[inset_0_2px_4px_rgba(15,23,42,0.04)] transition"
                />
              </div>
            </div>

            <motion.button
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ y: 1, scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full mt-2 flex items-center justify-center gap-2 bg-gradient-to-b from-gold-light via-gold to-gold-dark text-white font-bold py-3 rounded-xl shadow-[0_10px_24px_rgba(184,134,11,0.35),inset_0_1px_1px_rgba(255,255,255,0.5)] hover:opacity-95 transition cursor-pointer disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Login"}
              {!loading && <ArrowRight size={17} />}
            </motion.button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-200/80 text-center space-y-2">
            <p className="text-slate-600 text-sm">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-gold-dark font-semibold hover:underline"
              >
                Register here
              </Link>
            </p>
            <p className="inline-flex items-center gap-1 text-[11px] text-slate-400">
              <ShieldCheck size={13} className="text-gold-dark" /> Protected by
              JWT Authentication
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
