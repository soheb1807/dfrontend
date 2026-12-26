import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import API from "../api/axios";
import { Users, ExternalLink, Sparkles, Search, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export default function Creators() {
  const [creators, setCreators] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/influencers")
      .then((res) => setCreators(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const categories = [
    "All",
    ...new Set(creators.map((c) => c.category).filter(Boolean)),
  ];

  const filtered = creators.filter((c) => {
    const name = c.user?.name?.toLowerCase() || "";
    const cat = c.category?.toLowerCase() || "";
    const matchSearch =
      name.includes(search.toLowerCase()) || cat.includes(search.toLowerCase());
    const matchCat = category === "All" || c.category === category;
    return matchSearch && matchCat;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-slate-900">
      {/* Header */}
      <div className="text-center mb-12">
        <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full glass-card text-gold-dark text-xs font-semibold uppercase tracking-widest mb-4">
          <Sparkles size={13} /> Verified Talent
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900">
          Creator <span className="text-gold-dark">Profiles</span>
        </h1>
        <p className="text-slate-600 mt-3 max-w-xl mx-auto text-sm sm:text-base">
          Browse top influencers by category and follower reach for your next
          campaign.
        </p>
      </div>

      {/* Search & Filter */}
      <div className="glass-card rounded-2xl p-4 mb-10 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search
            size={16}
            className="text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
          />
          <input
            placeholder="Search creator or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/85 border border-slate-200 focus:border-gold rounded-xl pl-10 pr-4 py-2 text-sm outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                category === cat
                  ? "bg-gradient-to-r from-gold to-gold-dark text-white border-gold shadow-sm"
                  : "bg-white/80 text-slate-700 border-slate-200 hover:border-gold/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Profiles Grid */}
      {loading ? (
        <p className="text-center text-slate-500">
          Loading creator profiles...
        </p>
      ) : filtered.length === 0 ? (
        <div className="text-center glass-card rounded-2xl p-10">
          <Users className="text-gold-dark mx-auto mb-3" size={32} />
          <p className="text-slate-600">No creators match your search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((creator, idx) => (
            <motion.div
              key={creator._id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              className="glass-card rounded-2xl p-7 flex flex-col justify-between transition"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gold-light to-gold text-white font-black text-lg flex items-center justify-center shadow-md shadow-gold/25">
                    {(creator.user?.name || "C")[0].toUpperCase()}
                  </div>
                  <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full">
                    {creator.category || "Creator"}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900">
                  {creator.user?.name || "Creator"}
                </h3>
                <p className="text-gold-dark font-extrabold text-sm mt-1">
                  {(creator.followers || 0).toLocaleString("en-IN")} Followers
                </p>

                <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-3">
                  <Mail size={13} className="text-gold-dark" />
                  {creator.user?.email || "N/A"}
                </p>
              </div>

              <div className="flex items-center justify-between pt-5 mt-6 border-t border-slate-200 gap-3">
                {creator.socialMedia ? (
                  <a
                    href={creator.socialMedia}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-gold-dark transition"
                  >
                    Social Profile <ExternalLink size={14} />
                  </a>
                ) : (
                  <span className="text-xs text-slate-400">No link added</span>
                )}

                <Link
                  to="/contact"
                  className="bg-gradient-to-r from-gold to-gold-dark text-white font-bold text-xs px-4 py-2 rounded-xl hover:opacity-95 transition shadow-sm"
                >
                  Collaborate
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
