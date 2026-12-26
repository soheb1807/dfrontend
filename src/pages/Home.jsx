import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Video,
  Users,
  TrendingUp,
  ArrowRight,
  Megaphone,
  Calculator,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  BarChart3,
} from "lucide-react";

export default function Home() {
  const [budget, setBudget] = useState(10000);
  const [platform, setPlatform] = useState("Instagram");

  const estimatedViews =
    Math.round((budget * (platform === "Instagram" ? 4.2 : 3.5)) / 100) * 100;
  const estimatedReach = Math.round(estimatedViews * 0.72);
  const suggestedCreators = Math.max(1, Math.floor(budget / 3000));

  const stats = [
    { value: "150+", label: "Campaigns Delivered" },
    { value: "80+", label: "Verified Creators" },
    { value: "5M+", label: "Reel Views Generated" },
    { value: "4.8/5", label: "Brand Satisfaction" },
  ];

  const steps = [
    {
      num: "01",
      title: "Post Your Brand Brief",
      desc: "Define your target city, budget, content type, and campaign timeline in under 2 minutes.",
      icon: <Megaphone className="text-gold-dark" size={24} />,
    },
    {
      num: "02",
      title: "Match Verified Creators",
      desc: "Browse creators by category and followers, or let Dhumakul Media assign the right team.",
      icon: <Users className="text-gold-dark" size={24} />,
    },
    {
      num: "03",
      title: "Track Reach & Reports",
      desc: "Monitor deliverables, approve live reel links, and download automated PDF campaign reports.",
      icon: <BarChart3 className="text-gold-dark" size={24} />,
    },
  ];

  const highlights = [
    {
      icon: <Video className="text-gold-dark" size={26} />,
      title: "Promotional Reels",
      desc: "High-retention short-form videos crafted to boost local footfall and online engagement.",
    },
    {
      icon: <ShieldCheck className="text-gold-dark" size={26} />,
      title: "Verified Marketplace",
      desc: "Transparent creator profiles with category tags, follower counts, and engagement stats.",
    },
    {
      icon: <TrendingUp className="text-gold-dark" size={26} />,
      title: "Live Analytics",
      desc: "Visual dashboards tracking active campaigns, pending collaborations, and campaign ROI.",
    },
    {
      icon: <Sparkles className="text-gold-dark" size={26} />,
      title: "End-to-End PR",
      desc: "From script approval to final invoice generation—everything managed in one workspace.",
    },
  ];

  return (
    <div className="min-h-screen text-slate-900 overflow-x-hidden">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-gold-dark text-xs font-semibold tracking-widest uppercase mb-6">
            <Sparkles size={14} /> Social Media PR & Brand Collaboration
          </span>

          <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight max-w-4xl mx-auto text-slate-900">
            Elevate Your Brand With{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-dark via-gold to-gold-light">
              Dhumakul Media
            </span>
          </h1>

          <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto mt-6 leading-relaxed">
            A modern platform connecting local businesses, growing brands, and
            verified content creators for promotional reels, PR campaigns, and
            measurable digital growth.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
            <Link
              to="/register"
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-gold to-gold-dark text-white font-bold px-8 py-3.5 rounded-xl hover:opacity-95 transition shadow-lg shadow-gold/25"
            >
              Start Collaborating <ArrowRight size={18} />
            </Link>
            <Link
              to="/services"
              className="glass-card text-slate-800 font-semibold px-8 py-3.5 rounded-xl hover:bg-white transition"
            >
              Explore Packages
            </Link>
          </div>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-16"
        >
          {stats.map((s, idx) => (
            <div key={idx} className="glass-card rounded-2xl p-6 transition">
              <p className="text-2xl sm:text-3xl font-extrabold text-gold-dark">
                {s.value}
              </p>
              <p className="text-slate-600 text-xs sm:text-sm mt-1 font-medium">
                {s.label}
              </p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Live ROI & Budget Calculator */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="glass-card rounded-3xl p-6 sm:p-10">
          <div className="flex items-center gap-3 mb-2">
            <Calculator className="text-gold-dark" size={26} />
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Campaign <span className="text-gold-dark">ROI Estimator</span>
            </h2>
          </div>
          <p className="text-slate-600 text-sm mb-8">
            Estimate your expected reach and recommended creators before
            launching a campaign.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-700 font-medium">
                    Campaign Budget
                  </span>
                  <span className="text-gold-dark font-bold">
                    ₹{budget.toLocaleString("en-IN")}
                  </span>
                </div>
                <input
                  type="range"
                  min={3000}
                  max={50000}
                  step={1000}
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="w-full accent-[#B8860B] cursor-pointer"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>₹3,000</span>
                  <span>₹50,000</span>
                </div>
              </div>

              <div>
                <p className="text-sm text-slate-700 font-medium mb-2">
                  Primary Platform
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {["Instagram", "YouTube"].map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPlatform(p)}
                      className={`py-2.5 rounded-xl font-semibold text-sm border transition cursor-pointer ${
                        platform === p
                          ? "bg-gradient-to-r from-gold to-gold-dark text-white border-gold shadow-sm"
                          : "bg-white/80 text-slate-700 border-slate-200 hover:border-gold/60"
                      }`}
                    >
                      {p} Reels / Shorts
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-1 gap-4">
              <div className="bg-white/80 border border-slate-200/80 rounded-2xl p-4 flex justify-between items-center shadow-sm">
                <span className="text-slate-600 text-sm font-medium">
                  Est. Video Views
                </span>
                <span className="text-xl font-bold text-gold-dark">
                  ~{estimatedViews.toLocaleString("en-IN")}+
                </span>
              </div>
              <div className="bg-white/80 border border-slate-200/80 rounded-2xl p-4 flex justify-between items-center shadow-sm">
                <span className="text-slate-600 text-sm font-medium">
                  Est. Unique Reach
                </span>
                <span className="text-xl font-bold text-slate-900">
                  ~{estimatedReach.toLocaleString("en-IN")}+
                </span>
              </div>
              <div className="bg-white/80 border border-slate-200/80 rounded-2xl p-4 flex justify-between items-center shadow-sm">
                <span className="text-slate-600 text-sm font-medium">
                  Suggested Creators
                </span>
                <span className="text-xl font-bold text-indigo-700">
                  {suggestedCreators} Creators
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900">
            How <span className="text-gold-dark">It Works</span>
          </h2>
          <p className="text-slate-600 text-sm mt-2">
            Simple 3-step workflow from brief to live promotion
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="glass-card rounded-2xl p-7 relative transition"
            >
              <span className="text-4xl font-black text-slate-200 absolute top-5 right-6">
                {step.num}
              </span>
              <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center mb-5">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {step.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-12 text-slate-900">
          Why Choose <span className="text-gold-dark">Dhumakul Media</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, idx) => (
            <div key={idx} className="glass-card rounded-2xl p-6 transition">
              <div className="mb-4">{item.icon}</div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                {item.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 bg-white/60 backdrop-blur-lg mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <span className="bg-gradient-to-br from-gold-light to-gold text-white font-black px-2 py-0.5 rounded shadow-sm">
              DM
            </span>
            <span className="text-slate-900 font-semibold">Dhumakul Media</span>
          </div>
          <div className="flex items-center gap-6">
            <Link to="/services" className="hover:text-gold-dark transition">
              Services
            </Link>
            <Link to="/contact" className="hover:text-gold-dark transition">
              Contact
            </Link>
            <Link to="/login" className="hover:text-gold-dark transition">
              Login
            </Link>
          </div>
          <p className="text-xs flex items-center gap-1">
            <CheckCircle2 size={14} className="text-gold-dark" /> © 2026
            Dhumakul Media. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
