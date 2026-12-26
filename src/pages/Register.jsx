import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  UserCheck,
  ArrowRight,
  Sparkles,
  User,
  Phone,
  Mail,
  Lock,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "brand",
    brandName: "",
    description: "",
    location: "",
    socialMedia: "",
    followers: "",
    category: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await register({
        ...form,
        followers: Number(form.followers) || 0,
      });
      navigate(data.role === "admin" ? "/admin" : "/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-white/85 border border-slate-200 focus:border-gold focus:ring-2 focus:ring-gold/20 rounded-xl px-4 py-2.5 text-slate-900 placeholder:text-slate-400 outline-none shadow-[inset_0_2px_4px_rgba(15,23,42,0.04)] transition text-sm";

  return (
    <div className="relative min-h-[88vh] flex items-center justify-center px-4 py-12 overflow-hidden">
      {/* Floating 3D Ambient Orbs */}
      <motion.div
        animate={{ y: [0, -16, 0], x: [0, -10, 0] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-10 right-10 w-72 h-72 rounded-full bg-gold/20 blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 18, 0], x: [0, 12, 0] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-10 left-10 w-80 h-80 rounded-full bg-sky-400/20 blur-3xl"
      />

      <div className="w-full max-w-xl" style={{ perspective: "1200px" }}>
        <motion.div
          initial={{ opacity: 0, y: 28, rotateX: 6 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          whileHover={{ y: -3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="bg-white/75 backdrop-blur-2xl border border-white rounded-3xl p-7 sm:p-9 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.16),0_4px_12px_rgba(184,134,11,0.08),inset_0_1px_0_rgba(255,255,255,0.95)]"
        >
          <div className="text-center mb-6">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-gold-dark bg-gold/10 border border-gold/25 px-3 py-1 rounded-full mb-3">
              <Sparkles size={12} /> Join The Platform
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Create Your <span className="text-gold-dark">DM Account</span>
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              Sign up as a Brand or Content Creator / Influencer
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
            {/* 3D Role Selector */}
            <div className="grid grid-cols-2 gap-3 p-1.5 bg-slate-100/80 rounded-2xl border border-slate-200/80 shadow-[inset_0_2px_4px_rgba(15,23,42,0.05)]">
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => setForm({ ...form, role: "brand" })}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-sm transition cursor-pointer ${
                  form.role === "brand"
                    ? "bg-gradient-to-b from-gold-light via-gold to-gold-dark text-white shadow-[0_6px_16px_rgba(184,134,11,0.35),inset_0_1px_1px_rgba(255,255,255,0.45)]"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Building2 size={16} /> Brand
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => setForm({ ...form, role: "influencer" })}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-sm transition cursor-pointer ${
                  form.role === "influencer"
                    ? "bg-gradient-to-b from-gold-light via-gold to-gold-dark text-white shadow-[0_6px_16px_rgba(184,134,11,0.35),inset_0_1px_1px_rgba(255,255,255,0.45)]"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <UserCheck size={16} /> Influencer
              </motion.button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative">
                <User
                  size={16}
                  className="text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                />
                <input
                  name="name"
                  required
                  placeholder="Full Name"
                  onChange={handleChange}
                  className={`${inputClass} pl-10`}
                />
              </div>
              <div className="relative">
                <Phone
                  size={16}
                  className="text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                />
                <input
                  name="phone"
                  required
                  placeholder="Mobile Number"
                  onChange={handleChange}
                  className={`${inputClass} pl-10`}
                />
              </div>
            </div>

            <div className="relative">
              <Mail
                size={16}
                className="text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
              />
              <input
                name="email"
                type="email"
                required
                placeholder="Email Address"
                onChange={handleChange}
                className={`${inputClass} pl-10`}
              />
            </div>

            <div className="relative">
              <Lock
                size={16}
                className="text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
              />
              <input
                name="password"
                type="password"
                required
                placeholder="Password"
                onChange={handleChange}
                className={`${inputClass} pl-10`}
              />
            </div>

            <AnimatePresence mode="wait">
              {form.role === "brand" ? (
                <motion.div
                  key="brand-fields"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-3 pt-3 border-t border-slate-200/80"
                >
                  <input
                    name="brandName"
                    required
                    placeholder="Brand / Shop Name"
                    onChange={handleChange}
                    className={inputClass}
                  />
                  <input
                    name="location"
                    required
                    placeholder="City / Location"
                    onChange={handleChange}
                    className={inputClass}
                  />
                  <textarea
                    name="description"
                    rows={2}
                    placeholder="Short description about your brand"
                    onChange={handleChange}
                    className={`${inputClass} resize-none`}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="influencer-fields"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-3 pt-3 border-t border-slate-200/80"
                >
                  <input
                    name="socialMedia"
                    required
                    placeholder="Instagram / YouTube Profile Link"
                    onChange={handleChange}
                    className={inputClass}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      name="followers"
                      type="number"
                      required
                      placeholder="Followers Count"
                      onChange={handleChange}
                      className={inputClass}
                    />
                    <input
                      name="category"
                      required
                      placeholder="Category (Food, Tech...)"
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ y: 1, scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full mt-2 flex items-center justify-center gap-2 bg-gradient-to-b from-gold-light via-gold to-gold-dark text-white font-bold py-3 rounded-xl shadow-[0_10px_24px_rgba(184,134,11,0.35),inset_0_1px_1px_rgba(255,255,255,0.5)] hover:opacity-95 transition cursor-pointer disabled:opacity-60"
            >
              {loading ? "Creating Account..." : "Create Account"}
              {!loading && <ArrowRight size={17} />}
            </motion.button>
          </form>

          <p className="text-slate-600 text-sm text-center mt-6 pt-5 border-t border-slate-200/80">
            Already registered?{" "}
            <Link
              to="/login"
              className="text-gold-dark font-semibold hover:underline"
            >
              Login here
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
