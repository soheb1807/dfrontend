import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import API from "../api/axios";
import { Sparkles, ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/services")
      .then((res) => setServices(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-slate-900">
      <div className="text-center mb-14">
        <span className="inline-block px-4 py-1 rounded-full glass-card text-gold-dark text-xs font-semibold uppercase tracking-widest mb-4">
          Transparent Pricing
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900">
          Promotional <span className="text-gold-dark">Services</span>
        </h1>
        <p className="text-slate-600 mt-3 max-w-xl mx-auto text-sm sm:text-base">
          Flexible social media marketing, reel production, and creator
          collaboration packages tailored for your brand.
        </p>
      </div>

      {loading ? (
        <p className="text-center text-slate-500">Loading packages...</p>
      ) : services.length === 0 ? (
        <div className="text-center glass-card rounded-2xl p-10">
          <Sparkles className="text-gold-dark mx-auto mb-3" size={32} />
          <p className="text-slate-600">No services added yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={service._id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="glass-card rounded-2xl p-7 flex flex-col justify-between transition"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold text-gold-dark bg-gold/10 border border-gold/30 px-3 py-1 rounded-full">
                    Package #{idx + 1}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {service.serviceName}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <div className="space-y-2 text-xs text-slate-700 mb-6">
                  <p className="flex items-center gap-2">
                    <Check size={14} className="text-gold-dark" /> Dedicated
                    Campaign Manager
                  </p>
                  <p className="flex items-center gap-2">
                    <Check size={14} className="text-gold-dark" /> Performance &
                    Reach Report
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-5 border-t border-slate-200">
                <div>
                  <span className="text-xs text-slate-500 block">
                    Starting at
                  </span>
                  <span className="text-2xl font-extrabold text-gold-dark">
                    ₹{Number(service.price).toLocaleString("en-IN")}
                  </span>
                </div>
                <Link
                  to="/contact"
                  className="flex items-center gap-1.5 bg-gradient-to-r from-gold to-gold-dark text-white font-bold text-sm px-4 py-2 rounded-xl hover:opacity-95 transition shadow-sm"
                >
                  Book Now <ArrowRight size={15} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
