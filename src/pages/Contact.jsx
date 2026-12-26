import { useState } from "react";
import { motion } from "framer-motion";
import API from "../api/axios";
import {
  Phone,
  Mail,
  MapPin,
  CheckCircle,
  Send,
  Clock,
  Sparkles,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Contact() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    subject: "",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post("/enquiries", { ...form, user: user?._id });
      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      alert(err.response?.data?.message || "Failed to send enquiry");
    } finally {
      setLoading(false);
    }
  };

  const contactItems = [
    {
      icon: <Phone className="text-gold-dark" size={20} />,
      label: "Phone",
      value: "+91 98765 43210",
      sub: "Mon – Sat, 10:00 AM to 7:00 PM",
    },
    {
      icon: <Mail className="text-gold-dark" size={20} />,
      label: "Email",
      value: "contact@dhumakulmedia.com",
      sub: "We typically reply within 24 hours",
    },
    {
      icon: <MapPin className="text-gold-dark" size={20} />,
      label: "Office Location",
      value: "Kolhapur, Maharashtra, India",
      sub: "Serving local brands & creators",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-slate-900">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-14"
      >
        <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full glass-card text-gold-dark text-xs font-semibold uppercase tracking-widest mb-4">
          <Sparkles size={13} /> Let's Collaborate
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900">
          Contact <span className="text-gold-dark">Dhumakul Media</span>
        </h1>
        <p className="text-slate-600 mt-3 max-w-xl mx-auto text-sm sm:text-base">
          Have a campaign idea, reel shoot requirement, or creator enquiry? Send
          us a message and our team will get back to you.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
        {/* Left: Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-2 glass-card rounded-3xl p-7 sm:p-8 space-y-6"
        >
          <div>
            <h2 className="text-xl font-bold text-slate-900">Get in Touch</h2>
            <p className="text-slate-600 text-sm mt-1">
              Reach out directly via phone, email, or visit our studio.
            </p>
          </div>

          <div className="space-y-5 pt-2">
            {contactItems.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-4 p-3.5 rounded-2xl bg-white/70 border border-slate-200/70 hover:border-gold/50 transition"
              >
                <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/25 flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs font-semibold text-gold-dark uppercase tracking-wide">
                    {item.label}
                  </p>
                  <p className="font-bold text-slate-900 text-sm mt-0.5">
                    {item.value}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-600 pt-2 border-t border-slate-200/80">
            <Clock size={14} className="text-gold-dark" />
            Fast response for brand campaign bookings
          </div>
        </motion.div>

        {/* Right: Enquiry Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="lg:col-span-3 glass-card rounded-3xl p-7 sm:p-9"
        >
          {sent ? (
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-12"
            >
              <div className="w-16 h-16 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="text-gold-dark" size={34} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                Enquiry Submitted!
              </h3>
              <p className="text-slate-600 text-sm max-w-sm mx-auto mb-6">
                Thank you for reaching out to Dhumakul Media. Our team will
                contact you shortly.
              </p>
              <button
                onClick={() => setSent(false)}
                className="bg-gradient-to-r from-gold to-gold-dark text-white font-semibold text-sm px-6 py-2.5 rounded-xl hover:opacity-95 transition shadow-sm cursor-pointer"
              >
                Send another enquiry
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Send us an Enquiry
                </h2>
                <p className="text-slate-500 text-xs mt-1">
                  Fill out the form below and we'll respond soon.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Your Name
                  </label>
                  <input
                    required
                    placeholder="e.g., Rohan Patil"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-white/80 border border-slate-200 focus:border-gold focus:ring-2 focus:ring-gold/20 rounded-xl px-4 py-2.5 text-slate-900 placeholder:text-slate-400 outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full bg-white/80 border border-slate-200 focus:border-gold focus:ring-2 focus:ring-gold/20 rounded-xl px-4 py-2.5 text-slate-900 placeholder:text-slate-400 outline-none transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Subject
                </label>
                <input
                  required
                  placeholder="e.g., Promotional Reel Package for my Shop"
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                  className="w-full bg-white/80 border border-slate-200 focus:border-gold focus:ring-2 focus:ring-gold/20 rounded-xl px-4 py-2.5 text-slate-900 placeholder:text-slate-400 outline-none transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Tell us about your brand, budget, and preferred timeline..."
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="w-full bg-white/80 border border-slate-200 focus:border-gold focus:ring-2 focus:ring-gold/20 rounded-xl px-4 py-2.5 text-slate-900 placeholder:text-slate-400 outline-none transition resize-none"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-gold to-gold-dark text-white font-bold py-3 rounded-xl hover:opacity-95 transition shadow-md shadow-gold/25 cursor-pointer disabled:opacity-60"
              >
                <Send size={17} />
                {loading ? "Sending Enquiry..." : "Send Enquiry"}
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
