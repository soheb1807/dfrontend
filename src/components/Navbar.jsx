import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate("/login");
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Creators", path: "/creators" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <motion.nav
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="sticky top-0 z-50 bg-white/75 backdrop-blur-xl border-b border-slate-200/80 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* DM Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <motion.span
              whileHover={{ scale: 1.08, rotate: -3 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-br from-gold-light to-gold text-white font-black px-2.5 py-1 rounded-lg text-lg tracking-wider shadow-md shadow-gold/25"
            >
              DM
            </motion.span>
            <span className="text-slate-900 font-bold text-lg tracking-wide">
              DHUMAKUL <span className="text-gold">MEDIA</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-7 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative py-1 transition-colors ${
                  isActive(link.path)
                    ? "text-gold font-semibold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {link.name}
                {isActive(link.path) && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-gold rounded-full"
                  />
                )}
              </Link>
            ))}

            {user ? (
              <div className="flex items-center gap-4">
                <Link
                  to={user.role === "admin" ? "/admin" : "/dashboard"}
                  className={`relative py-1 transition-colors ${
                    isActive("/admin") || isActive("/dashboard")
                      ? "text-gold font-semibold"
                      : "text-slate-700 hover:text-gold"
                  }`}
                >
                  {user.role === "admin" ? "Admin Panel" : "Dashboard"}
                  {(isActive("/admin") || isActive("/dashboard")) && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-gold rounded-full"
                    />
                  )}
                </Link>
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 bg-white border border-gold/40 text-gold-dark px-3.5 py-1.5 rounded-xl hover:bg-gold hover:text-white transition shadow-sm cursor-pointer"
                >
                  <LogOut size={15} /> Logout
                </motion.button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  to="/login"
                  className="text-slate-700 hover:text-gold px-2 py-1 transition"
                >
                  Login
                </Link>
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                >
                  <Link
                    to="/register"
                    className="inline-block bg-gradient-to-r from-gold to-gold-dark text-white font-semibold px-4 py-2 rounded-xl shadow-md shadow-gold/25 hover:opacity-95 transition"
                  >
                    Get Started
                  </Link>
                </motion.div>
              </div>
            )}
          </div>

          {/* Mobile Toggle */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setOpen(!open)}
            className="md:hidden text-slate-800 p-1.5 rounded-lg hover:bg-slate-100 transition cursor-pointer"
            aria-label="Toggle Menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>

        {/* Mobile Animated Dropdown Menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="md:hidden overflow-hidden border-t border-slate-200/70"
            >
              <div className="py-4 flex flex-col gap-3 text-sm font-medium">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setOpen(false)}
                    className={`px-2 py-1.5 rounded-lg transition ${
                      isActive(link.path)
                        ? "bg-gold/10 text-gold font-semibold"
                        : "text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}

                {user ? (
                  <>
                    <Link
                      to={user.role === "admin" ? "/admin" : "/dashboard"}
                      onClick={() => setOpen(false)}
                      className="px-2 py-1.5 rounded-lg text-gold font-semibold hover:bg-gold/10 transition"
                    >
                      {user.role === "admin" ? "Admin Panel" : "Dashboard"}
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="text-left px-2 py-1.5 rounded-lg text-red-600 hover:bg-red-50 transition cursor-pointer"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <div className="flex flex-col gap-2 pt-2 border-t border-slate-200/70">
                    <Link
                      to="/login"
                      onClick={() => setOpen(false)}
                      className="px-2 py-1.5 rounded-lg text-slate-700 hover:bg-slate-100"
                    >
                      Login
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setOpen(false)}
                      className="text-center bg-gradient-to-r from-gold to-gold-dark text-white font-semibold py-2 rounded-xl shadow-sm"
                    >
                      Get Started
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
