import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import API from "../api/axios";
import {
  Trash2,
  Plus,
  Briefcase,
  Megaphone,
  MessageSquare,
  Download,
  BarChart3,
  Users,
  Sparkles,
  Phone,
  Mail,
  ExternalLink,
  IndianRupee,
  Calendar,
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

export default function AdminDashboard() {
  const [services, setServices] = useState([]);
  const [campaigns, setCampaigns] = useState([]);
  const [collabs, setCollabs] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [newService, setNewService] = useState({
    serviceName: "",
    description: "",
    price: "",
  });
  const [loading, setLoading] = useState(true);

  const fetchAll = async () => {
    try {
      const [sRes, cRes, colRes, eRes] = await Promise.all([
        API.get("/services"),
        API.get("/campaigns"),
        API.get("/collaborations"),
        API.get("/enquiries"),
      ]);
      setServices(sRes.data);
      setCampaigns(cRes.data);
      setCollabs(colRes.data);
      setEnquiries(eRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const addService = async (e) => {
    e.preventDefault();
    await API.post("/services", {
      ...newService,
      price: Number(newService.price),
    });
    setNewService({ serviceName: "", description: "", price: "" });
    fetchAll();
  };

  const deleteService = async (id) => {
    if (!window.confirm("Delete this service package?")) return;
    await API.delete(`/services/${id}`);
    fetchAll();
  };

  const updateCampaignStatus = async (id, status) => {
    await API.patch(`/campaigns/${id}/status`, { status });
    fetchAll();
  };

  const updateCollabStatus = async (id, status) => {
    await API.patch(`/collaborations/${id}/status`, { status });
    fetchAll();
  };

  const updateEnquiryStatus = async (id, status) => {
    await API.patch(`/enquiries/${id}/status`, { status });
    fetchAll();
  };

  // Export Complete Admin Report PDF (Campaigns + Bids)
  const exportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.setTextColor(184, 134, 11);
    doc.text("Dhumakul Media - Complete Admin Report", 14, 20);

    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 27);

    // Table 1: Campaigns
    autoTable(doc, {
      startY: 34,
      head: [
        ["Campaign Name", "Brand", "Budget Range (Rs)", "Start Date", "Status"],
      ],
      body: campaigns.map((c) => [
        c.campaignName,
        c.brand?.brandName || "N/A",
        `${c.minBudget || 1000} - ${c.maxBudget || 10000}`,
        c.startDate ? new Date(c.startDate).toLocaleDateString() : "N/A",
        c.status,
      ]),
      headStyles: { fillColor: [184, 134, 11] },
    });

    // Table 2: Influencer Bids
    const finalY = doc.lastAutoTable?.finalY || 60;
    doc.setFontSize(13);
    doc.setTextColor(30, 41, 59);
    doc.text("Influencer Bids & Collaborations", 14, finalY + 12);

    autoTable(doc, {
      startY: finalY + 16,
      head: [
        ["Campaign", "Influencer", "Phone", "Followers", "Bid (Rs)", "Status"],
      ],
      body: collabs.map((col) => [
        col.campaign?.campaignName || "N/A",
        col.influencer?.user?.name || "Creator",
        col.influencer?.user?.phone || "N/A",
        (col.influencer?.followers || 0).toLocaleString("en-IN"),
        col.bidAmount || 0,
        col.status,
      ]),
      headStyles: { fillColor: [71, 85, 105] },
    });

    doc.save("Dhumakul-Media-Admin-Report.pdf");
  };

  // Analytics data for Recharts
  const statuses = ["Pending", "Approved", "Active", "Completed", "Rejected"];
  const chartData = statuses.map((st) => ({
    status: st,
    count: campaigns.filter((c) => c.status === st).length,
  }));

  const activeCampaigns = campaigns.filter((c) => c.status === "Active").length;
  const pendingBids = collabs.filter((c) => c.status === "Pending").length;
  const newEnquiries = enquiries.filter((e) => e.status === "New").length;

  const statusBadge = (status) => {
    const styles = {
      Pending: "bg-amber-100 text-amber-800 border-amber-200",
      Approved: "bg-blue-100 text-blue-800 border-blue-200",
      Active: "bg-emerald-100 text-emerald-800 border-emerald-200",
      Accepted: "bg-emerald-100 text-emerald-800 border-emerald-200",
      Completed: "bg-indigo-100 text-indigo-800 border-indigo-200",
      Rejected: "bg-red-100 text-red-700 border-red-200",
      New: "bg-amber-100 text-amber-800 border-amber-200",
      Reviewed: "bg-blue-100 text-blue-800 border-blue-200",
      Resolved: "bg-emerald-100 text-emerald-800 border-emerald-200",
    };
    return styles[status] || "bg-slate-100 text-slate-700 border-slate-200";
  };

  const kpis = [
    {
      label: "Total Services",
      value: services.length,
      icon: <Briefcase className="text-gold-dark" size={22} />,
      sub: "Live packages",
    },
    {
      label: "Total Campaigns",
      value: campaigns.length,
      icon: <Megaphone className="text-indigo-600" size={22} />,
      sub: `${activeCampaigns} active`,
    },
    {
      label: "Influencer Bids",
      value: collabs.length,
      icon: <Users className="text-sky-600" size={22} />,
      sub: `${pendingBids} pending`,
    },
    {
      label: "Enquiries",
      value: enquiries.length,
      icon: <MessageSquare className="text-emerald-600" size={22} />,
      sub: `${newEnquiries} new`,
    },
  ];

  const inputClass =
    "bg-white/85 border border-slate-200 focus:border-gold focus:ring-2 focus:ring-gold/20 rounded-xl px-4 py-2.5 text-slate-900 placeholder:text-slate-400 outline-none shadow-[inset_0_2px_4px_rgba(15,23,42,0.04)] transition text-sm";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-slate-900">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-gold-dark bg-gold/10 border border-gold/25 px-3 py-1 rounded-full mb-2">
            <Sparkles size={12} /> Control Center
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Admin <span className="text-gold-dark">Dashboard</span>
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Manage services, campaigns, influencer bids, enquiries & export
            reports.
          </p>
        </div>

        <motion.button
          whileHover={{ y: -2, scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={exportPDF}
          className="inline-flex items-center justify-center gap-2 bg-gradient-to-b from-gold-light via-gold to-gold-dark text-white font-bold text-sm px-5 py-2.5 rounded-xl shadow-[0_10px_24px_rgba(184,134,11,0.3),inset_0_1px_1px_rgba(255,255,255,0.45)] cursor-pointer"
        >
          <Download size={16} /> Export Full PDF
        </motion.button>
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

      {/* Analytics Chart */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12 }}
        className="glass-card rounded-3xl p-6 sm:p-8"
      >
        <div className="flex items-center gap-2.5 mb-6">
          <BarChart3 className="text-gold-dark" size={22} />
          <h2 className="text-xl font-bold text-slate-900">
            Campaign Status <span className="text-gold-dark">Overview</span>
          </h2>
        </div>
        <div className="w-full h-64">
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

      {/* Influencer Bids & Collaborations (FULL DETAILS) */}
      <section className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <h2 className="text-xl font-bold text-slate-900">
            Influencer Bids &{" "}
            <span className="text-gold-dark">Collaborations</span>
          </h2>
          <span className="text-xs font-semibold text-slate-500">
            {collabs.length} Total Bids (Lowest First)
          </span>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white/75">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50/90 border-b border-slate-200 text-slate-600">
              <tr>
                <th className="p-4 font-semibold">Campaign & Pitch</th>
                <th className="p-4 font-semibold">Influencer Contact</th>
                <th className="p-4 font-semibold">Profile & Followers</th>
                <th className="p-4 font-semibold">Bid Price</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/70">
              {collabs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-6 text-center text-slate-400">
                    No influencer bids submitted yet.
                  </td>
                </tr>
              ) : (
                collabs.map((col) => {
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
                        <p className="text-xs text-slate-500">
                          Brand: {col.campaign?.brand?.brandName || "N/A"}
                        </p>
                        {col.pitchMessage && (
                          <p className="text-xs text-slate-600 mt-1 italic">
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
                        <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 inline-block px-2 py-0.5 rounded-full">
                          {inf?.category || "Creator"}
                        </span>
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
                        <span className="inline-flex items-center text-base font-extrabold text-gold-dark">
                          <IndianRupee size={15} />
                          {(col.bidAmount || 0).toLocaleString("en-IN")}
                        </span>
                      </td>
                      <td className="p-4">
                        <span
                          className={`inline-block text-xs font-semibold px-3 py-1 rounded-full border ${statusBadge(
                            col.status,
                          )}`}
                        >
                          {col.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <select
                          value={col.status}
                          onChange={(e) =>
                            updateCollabStatus(col._id, e.target.value)
                          }
                          className="bg-white border border-slate-200 focus:border-gold rounded-lg px-2.5 py-1.5 text-slate-800 text-xs font-medium outline-none cursor-pointer"
                        >
                          {["Pending", "Accepted", "Rejected", "Completed"].map(
                            (st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ),
                          )}
                        </select>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Manage Campaigns */}
      <section className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-bold text-slate-900">
          All <span className="text-gold-dark">Campaigns</span>
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white/75">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50/90 border-b border-slate-200 text-slate-600">
              <tr>
                <th className="p-4 font-semibold">Campaign</th>
                <th className="p-4 font-semibold">Brand</th>
                <th className="p-4 font-semibold">Budget Range</th>
                <th className="p-4 font-semibold">Start Date</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold">Update</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/70">
              {campaigns.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-6 text-center text-slate-400">
                    No campaigns found.
                  </td>
                </tr>
              ) : (
                campaigns.map((c) => (
                  <tr key={c._id} className="hover:bg-slate-50/60 transition">
                    <td className="p-4">
                      <p className="font-semibold text-slate-900">
                        {c.campaignName}
                      </p>
                      <p className="text-xs text-slate-500 max-w-xs truncate">
                        {c.description}
                      </p>
                    </td>
                    <td className="p-4 text-slate-700 font-medium">
                      {c.brand?.brandName || "N/A"}
                    </td>
                    <td className="p-4 text-xs font-bold text-gold-dark whitespace-nowrap">
                      ₹{(c.minBudget || 1000).toLocaleString("en-IN")} – ₹
                      {(c.maxBudget || 10000).toLocaleString("en-IN")}
                    </td>
                    <td className="p-4 text-xs text-slate-600 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1">
                        <Calendar size={12} className="text-gold-dark" />
                        {c.startDate
                          ? new Date(c.startDate).toLocaleDateString()
                          : "N/A"}
                      </span>
                    </td>
                    <td className="p-4">
                      <span
                        className={`inline-block text-xs font-semibold px-3 py-1 rounded-full border ${statusBadge(
                          c.status,
                        )}`}
                      >
                        {c.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <select
                        value={c.status}
                        onChange={(e) =>
                          updateCampaignStatus(c._id, e.target.value)
                        }
                        className="bg-white border border-slate-200 focus:border-gold rounded-lg px-3 py-1.5 text-slate-800 text-xs font-medium outline-none cursor-pointer"
                      >
                        {[
                          "Pending",
                          "Approved",
                          "Active",
                          "Completed",
                          "Rejected",
                        ].map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Manage Services */}
      <section className="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">
            Manage <span className="text-gold-dark">Services</span>
          </h2>
          <span className="text-xs font-semibold text-slate-500">
            {services.length} Packages
          </span>
        </div>

        <form
          onSubmit={addService}
          className="grid grid-cols-1 md:grid-cols-4 gap-3"
        >
          <input
            required
            placeholder="Service Name"
            value={newService.serviceName}
            onChange={(e) =>
              setNewService({ ...newService, serviceName: e.target.value })
            }
            className={inputClass}
          />
          <input
            required
            type="number"
            placeholder="Price (₹)"
            value={newService.price}
            onChange={(e) =>
              setNewService({ ...newService, price: e.target.value })
            }
            className={inputClass}
          />
          <input
            required
            placeholder="Short Description"
            value={newService.description}
            onChange={(e) =>
              setNewService({ ...newService, description: e.target.value })
            }
            className={inputClass}
          />
          <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="bg-gradient-to-b from-gold-light via-gold to-gold-dark text-white font-bold rounded-xl flex items-center justify-center gap-1.5 py-2.5 shadow-md shadow-gold/25 cursor-pointer"
          >
            <Plus size={18} /> Add Service
          </motion.button>
        </form>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((s) => (
            <motion.div
              key={s._id}
              whileHover={{ y: -3 }}
              className="bg-white/80 border border-slate-200/80 hover:border-gold/50 rounded-2xl p-5 flex justify-between items-start gap-3 shadow-sm transition"
            >
              <div>
                <h3 className="font-bold text-slate-900">{s.serviceName}</h3>
                <p className="text-gold-dark text-base font-extrabold mt-0.5">
                  ₹{Number(s.price).toLocaleString("en-IN")}
                </p>
                <p className="text-slate-500 text-xs mt-1.5 leading-relaxed">
                  {s.description}
                </p>
              </div>
              <button
                onClick={() => deleteService(s._id)}
                className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition cursor-pointer shrink-0"
                title="Delete Service"
              >
                <Trash2 size={17} />
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Manage Enquiries */}
      <section className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-bold text-slate-900">
          Contact <span className="text-gold-dark">Enquiries</span>
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white/75">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50/90 border-b border-slate-200 text-slate-600">
              <tr>
                <th className="p-4 font-semibold">Name</th>
                <th className="p-4 font-semibold">Subject</th>
                <th className="p-4 font-semibold">Message</th>
                <th className="p-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/70">
              {enquiries.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-6 text-center text-slate-400">
                    No enquiries yet.
                  </td>
                </tr>
              ) : (
                enquiries.map((enq) => (
                  <tr key={enq._id} className="hover:bg-slate-50/60 transition">
                    <td className="p-4">
                      <p className="font-semibold text-slate-900">{enq.name}</p>
                      <p className="text-xs text-slate-500">{enq.email}</p>
                    </td>
                    <td className="p-4 text-slate-800 font-medium">
                      {enq.subject}
                    </td>
                    <td className="p-4 text-slate-600 max-w-xs">
                      {enq.message}
                    </td>
                    <td className="p-4">
                      <select
                        value={enq.status}
                        onChange={(e) =>
                          updateEnquiryStatus(enq._id, e.target.value)
                        }
                        className={`text-xs font-semibold px-3 py-1.5 rounded-lg border outline-none cursor-pointer ${statusBadge(
                          enq.status,
                        )}`}
                      >
                        {["New", "Reviewed", "Resolved"].map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
    