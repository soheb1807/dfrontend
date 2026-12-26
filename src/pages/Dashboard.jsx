import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";
import {
  PlusCircle,
  CheckCircle,
  Clock,
  XCircle,
  Megaphone,
  Users,
  Calendar,
  Download,
  BarChart3,
  Sparkles,
  Send,
  Phone,
  Mail,
  ExternalLink,
  IndianRupee,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function Dashboard() {
  const { user } = useAuth();
  const [campaigns, setCampaigns] = useState([]);
  const [collabs, setCollabs] = useState([]);
  const [form, setForm] = useState({
    campaignName: "",
    description: "",
    minBudget: "",
    maxBudget: "",
    startDate: "",
  });
  const [bidDrafts, setBidDrafts] = useState({});
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      const [campRes, colRes] = await Promise.all([
        API.get("/campaigns"),
        API.get("/collaborations"),
      ]);
      setCampaigns(campRes.data);
      setCollabs(colRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const showNotice = (text) => {
    setMsg(text);
    setTimeout(() => setMsg(""), 4000);
  };

  const handleCreateCampaign = async (e) => {
    e.preventDefault();
    if (Number(form.minBudget) > Number(form.maxBudget)) {
      return showNotice("Min budget cannot be greater than Max budget");
    }
    try {
      await API.post("/campaigns", form);
      setForm({
        campaignName: "",
        description: "",
        minBudget: "",
        maxBudget: "",
        startDate: "",
      });
      showNotice("Campaign launched with budget range!");
      loadData();
    } catch (err) {
      showNotice(err.response?.data?.message || "Error creating campaign");
    }
  };

  const handleBidChange = (campaignId, field, value) => {
    setBidDrafts((prev) => ({
      ...prev,
      [campaignId]: {
        ...prev[campaignId],
        [field]: value,
      },
    }));
  };

  const handlePlaceBid = async (campaign) => {
    const draft = bidDrafts[campaign._id] || {};
    const bidAmount = Number(draft.bidAmount);
    if (!bidAmount) {
      return showNotice("Please enter your bid amount");
    }
    try {
      await API.post("/collaborations", {
        campaignId: campaign._id,
        bidAmount,
        pitchMessage: draft.pitchMessage || "",
      });
      showNotice(`Bid of ₹${bidAmount.toLocaleString("en-IN")} submitted!`);
      loadData();
    } catch (err) {
      showNotice(err.response?.data?.message || "Could not submit bid");
    }
  };

  const handleCollabStatus = async (id, status) => {
    try {
      await API.patch(`/collaborations/${id}/status`, { status });
      showNotice(`Bid marked as ${status}`);
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  const exportDashboardPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.setTextColor(184, 134, 11);
    doc.text("Dhumakul Media - Campaign Bids Summary", 14, 20);
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(
      `User: ${user?.name || "N/A"} (${user?.role}) | Date: ${new Date().toLocaleDateString()}`,
      14,
      27,
    );
    autoTable(doc, {
      startY: 34,
      head: [
        ["Campaign", "Influencer", "Followers", "Phone", "Bid (Rs)", "Status"],
      ],
      body: collabs.map((col) => [
        col.campaign?.campaignName || "N/A",
        col.influencer?.user?.name || "Creator",
        col.influencer?.followers?.toLocaleString("en-IN") || "0",
        col.influencer?.user?.phone || "N/A",
        col.bidAmount || 0,
        col.status,
      ]),
      headStyles: { fillColor: [184, 134, 11] },
    });
    doc.save("Dhumakul-Media-Bids-Report.pdf");
  };

  const statusBadge = (status) => {
    const styles = {
      Pending: "bg-amber-100 text-amber-800 border-amber-200",
      Approved: "bg-blue-100 text-blue-800 border-blue-200",
      Active: "bg-emerald-100 text-emerald-800 border-emerald-200",
      Completed: "bg-indigo-100 text-indigo-800 border-indigo-200",
      Accepted: "bg-emerald-100 text-emerald-800 border-emerald-200",
      Rejected: "bg-red-100 text-red-700 border-red-200",
    };
    return styles[status] || "bg-slate-100 text-slate-700 border-slate-200";
  };

  const acceptedCount = collabs.filter((c) => c.status === "Accepted").length;
  const pendingCount = collabs.filter((c) => c.status === "Pending").length;

  const chartData = [
    "Pending",
    "Approved",
    "Active",
    "Completed",
    "Rejected",
  ].map((st) => ({
    status: st,
    count: campaigns.filter((c) => c.status === st).length,
  }));

  const kpis = [
    {
      label: user?.role === "brand" ? "Your Campaigns" : "Open Campaigns",
      value: campaigns.length,
      icon: <Megaphone className="text-gold-dark" size={22} />,
      sub: "Total listed",
    },
    {
      label: "Total Bids",
      value: collabs.length,
      icon: <Users className="text-indigo-600" size={22} />,
      sub: `${acceptedCount} accepted`,
    },
    {
      label: "Pending Bids",
      value: pendingCount,
      icon: <Clock className="text-amber-600" size={22} />,
      sub: "Awaiting action",
    },
    {
      label: "Accepted Collabs",
      value: acceptedCount,
      icon: <CheckCircle className="text-emerald-600" size={22} />,
      sub: "Ready to execute",
    },
  ];

  const inputClass =
    "bg-white/85 border border-slate-200 focus:border-gold focus:ring-2 focus:ring-gold/20 rounded-xl px-4 py-2.5 text-slate-900 placeholder:text-slate-400 outline-none shadow-[inset_0_2px_4px_rgba(15,23,42,0.04)] transition text-sm w-full";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-slate-900">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 pb-6"
      >
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-gold-dark bg-gold/10 border border-gold/25 px-3 py-1 rounded-full mb-2">
            <Sparkles size={12} /> {user?.role} Workspace
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Welcome, <span className="text-gold-dark">{user?.name}</span>
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            {user?.role === "brand"
              ? "Set min/max budgets, compare influencer bids & contact creators directly."
              : "Browse campaigns and submit your best bid within the brand's budget range."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {msg && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-gold/15 border border-gold/40 text-gold-dark text-sm font-medium px-4 py-2 rounded-xl shadow-sm"
            >
              {msg}
            </motion.div>
          )}
          <motion.button
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={exportDashboardPDF}
            className="inline-flex items-center gap-2 bg-white border border-slate-200 hover:border-gold/60 text-slate-800 font-semibold text-sm px-4 py-2.5 rounded-xl shadow-sm transition cursor-pointer"
          >
            <Download size={16} className="text-gold-dark" /> Export Bids PDF
          </motion.button>
        </div>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {kpis.map((k, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.06 }}
            whileHover={{ y: -3 }}
            className="glass-card rounded-2xl p-5 sm:p-6 shadow-[0_16px_40px_-15px_rgba(15,23,42,0.12)]"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center shadow-sm">
                {k.icon}
              </div>
              <span className="text-xs text-slate-400 font-medium">
                {k.sub}
              </span>
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {loading ? "—" : k.value}
            </p>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">{k.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Brand: Create Campaign Form with Min & Max Budget */}
      {user?.role === "brand" && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-3xl p-6 sm:p-8"
        >
          <h2 className="text-xl font-bold flex items-center gap-2 text-slate-900 mb-5">
            <PlusCircle className="text-gold-dark" size={22} /> Create New
            Campaign (With Bid Range)
          </h2>
          <form
            onSubmit={handleCreateCampaign}
            className="grid grid-cols-1 md:grid-cols-4 gap-4"
          >
            <input
              required
              placeholder="Campaign Name"
              value={form.campaignName}
              onChange={(e) =>
                setForm({ ...form, campaignName: e.target.value })
              }
              className={inputClass}
            />
            <input
              type="number"
              required
              min={100}
              placeholder="Min Budget (₹)"
              value={form.minBudget}
              onChange={(e) => setForm({ ...form, minBudget: e.target.value })}
              className={inputClass}
            />
            <input
              type="number"
              required
              min={100}
              placeholder="Max Budget (₹)"
              value={form.maxBudget}
              onChange={(e) => setForm({ ...form, maxBudget: e.target.value })}
              className={inputClass}
            />
            <input
              type="date"
              required
              value={form.startDate}
              onChange={(e) => setForm({ ...form, startDate: e.target.value })}
              className={inputClass}
            />
            <textarea
              required
              rows={2}
              placeholder="Campaign details, target audience, reels requirement..."
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className={`md:col-span-3 resize-none ${inputClass}`}
            />
            <motion.button
              whileHover={{ y: -1, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="bg-gradient-to-b from-gold-light via-gold to-gold-dark text-white font-bold rounded-xl py-2.5 shadow-md shadow-gold/25 hover:opacity-95 transition cursor-pointer flex items-center justify-center gap-2"
            >
              <Send size={16} /> Launch Campaign
            </motion.button>
          </form>
        </motion.div>
      )}

      {/* Campaigns List */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">
          {user?.role === "brand"
            ? "Your Campaigns"
            : "Open Campaigns for Bidding"}
        </h2>
        {campaigns.length === 0 ? (
          <div className="glass-card rounded-2xl p-8 text-center text-slate-500">
            No campaigns found yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {campaigns.map((c) => {
              const draft = bidDrafts[c._id] || {};
              return (
                <motion.div
                  key={c._id}
                  whileHover={{ y: -4 }}
                  className="glass-card rounded-2xl p-6 flex flex-col justify-between space-y-4 transition"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="font-bold text-lg text-slate-900">
                        {c.campaignName}
                      </h3>
                      <span
                        className={`text-xs px-2.5 py-1 rounded-full font-semibold border shrink-0 ${statusBadge(
                          c.status,
                        )}`}
                      >
                        {c.status}
                      </span>
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {c.description}
                    </p>
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-gold-dark bg-gold/10 border border-gold/25 px-3 py-1 rounded-full">
                      <IndianRupee size={13} />
                      Budget: ₹{(c.minBudget || 1000).toLocaleString("en-IN")} –
                      ₹{(c.maxBudget || 10000).toLocaleString("en-IN")}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-200/80 space-y-3">
                    <p className="text-xs text-slate-500 flex items-center gap-1.5">
                      <Calendar size={14} className="text-gold-dark" />
                      Start: {new Date(c.startDate).toLocaleDateString()} |
                      Brand:{" "}
                      <span className="font-semibold text-slate-700">
                        {c.brand?.brandName || "N/A"}
                      </span>
                    </p>

                    {user?.role === "influencer" && (
                      <div className="space-y-2 pt-2">
                        <input
                          type="number"
                          placeholder={`Your Bid (₹${c.minBudget || 1000} - ₹${c.maxBudget || 10000})`}
                          value={draft.bidAmount || ""}
                          onChange={(e) =>
                            handleBidChange(c._id, "bidAmount", e.target.value)
                          }
                          className={inputClass}
                        />
                        <input
                          type="text"
                          placeholder="Short pitch (e.g., 2 reels + 3 stories)"
                          value={draft.pitchMessage || ""}
                          onChange={(e) =>
                            handleBidChange(
                              c._id,
                              "pitchMessage",
                              e.target.value,
                            )
                          }
                          className={inputClass}
                        />
                        <motion.button
                          whileTap={{ scale: 0.97 }}
                          onClick={() => handlePlaceBid(c)}
                          className="w-full bg-gradient-to-b from-gold-light via-gold to-gold-dark text-white font-semibold py-2.5 rounded-xl hover:opacity-95 transition shadow-sm cursor-pointer"
                        >
                          Submit Bid
                        </motion.button>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </section>

      {/* Bids / Collaborations List with FULL Influencer Details */}
      <section className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <h2 className="text-xl font-bold text-slate-900">
            {user?.role === "brand"
              ? "Influencer Bids (Lowest Price First)"
              : "Your Submitted Bids"}
          </h2>
          <span className="text-xs font-semibold text-slate-500">
            {collabs.length} Bids
          </span>
        </div>

        {collabs.length === 0 ? (
          <p className="text-slate-500 text-sm">No bids placed yet.</p>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white/75">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50/90 border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="p-4 font-semibold">Campaign</th>
                  <th className="p-4 font-semibold">Influencer Details</th>
                  <th className="p-4 font-semibold">Profile & Followers</th>
                  <th className="p-4 font-semibold">Bid Amount</th>
                  <th className="p-4 font-semibold">Status</th>
                  {user?.role === "brand" && (
                    <th className="p-4 font-semibold">Action</th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70">
                {collabs.map((col) => {
                  const inf = col.influencer;
                  const infUser = inf?.user;
                  return (
                    <tr
                      key={col._id}
                      className="hover:bg-slate-50/60 transition align-top"
                    >
                      <td className="p-4">
                        <p className="font-semibold text-slate-900">
                          {col.campaign?.campaignName || "N/A"}
                        </p>
                        {col.pitchMessage && (
                          <p className="text-xs text-slate-500 mt-1 italic">
                            "{col.pitchMessage}"
                          </p>
                        )}
                      </td>
                      <td className="p-4 space-y-1">
                        <p className="font-bold text-slate-900">
                          {infUser?.name || "Creator"}
                        </p>
                        <p className="text-xs text-slate-600 flex items-center gap-1.5">
                          <Phone size={12} className="text-gold-dark" />
                          {infUser?.phone || "N/A"}
                        </p>
                        <p className="text-xs text-slate-600 flex items-center gap-1.5">
                          <Mail size={12} className="text-gold-dark" />
                          {infUser?.email || "N/A"}
                        </p>
                      </td>
                      <td className="p-4 space-y-1">
                        <p className="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 inline-block px-2 py-0.5 rounded-full">
                          {inf?.category || "Creator"}
                        </p>
                        <p className="text-xs font-bold text-slate-800">
                          {(inf?.followers || 0).toLocaleString("en-IN")}{" "}
                          Followers
                        </p>
                        {inf?.socialMedia && (
                          <a
                            href={inf.socialMedia}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-gold-dark font-semibold hover:underline"
                          >
                            View Profile <ExternalLink size={12} />
                          </a>
                        )}
                      </td>
                      <td className="p-4">
                        <span className="text-base font-extrabold text-gold-dark">
                          ₹{(col.bidAmount || 0).toLocaleString("en-IN")}
                        </span>
                      </td>
                      <td className="p-4">
                        <span
                          className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border ${statusBadge(
                            col.status,
                          )}`}
                        >
                          {col.status === "Accepted" ? (
                            <CheckCircle size={13} />
                          ) : col.status === "Rejected" ? (
                            <XCircle size={13} />
                          ) : (
                            <Clock size={13} />
                          )}
                          {col.status}
                        </span>
                      </td>
                      {user?.role === "brand" && (
                        <td className="p-4 space-x-2 whitespace-nowrap">
                          <button
                            onClick={() =>
                              handleCollabStatus(col._id, "Accepted")
                            }
                            className="text-xs font-semibold bg-emerald-50 border border-emerald-200 text-emerald-700 px-3 py-1.5 rounded-lg hover:bg-emerald-100 transition cursor-pointer"
                          >
                            Accept
                          </button>
                          <button
                            onClick={() =>
                              handleCollabStatus(col._id, "Rejected")
                            }
                            className="text-xs font-semibold bg-red-50 border border-red-200 text-red-700 px-3 py-1.5 rounded-lg hover:bg-red-100 transition cursor-pointer"
                          >
                            Reject
                          </button>
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Campaign Analytics Chart */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card rounded-3xl p-6 sm:p-8"
      >
        <div className="flex items-center gap-2.5 mb-5">
          <BarChart3 className="text-gold-dark" size={22} />
          <h2 className="text-xl font-bold text-slate-900">
            Campaign <span className="text-gold-dark">Breakdown</span>
          </h2>
        </div>
        <div className="w-full h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis
                dataKey="status"
                tick={{ fill: "#475569", fontSize: 12 }}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fill: "#475569", fontSize: 12 }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(255,255,255,0.95)",
                  borderRadius: "12px",
                  border: "1px solid #E2E8F0",
                  boxShadow: "0 10px 24px rgba(15,23,42,0.1)",
                }}
              />
              <Bar dataKey="count" fill="#B8860B" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.section>
    </div>
  );
}
