import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS } from "../constants";

export default function Navbar({ activeNav, onNavClick }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleClick = (link) => {
    onNavClick(link);
    setMenuOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/85 backdrop-blur-md border-b border-rose-100"
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-400 to-pink-600 flex items-center justify-center text-white text-lg">
            ✿
          </div>
          <div>
            <p className="font-display font-semibold text-rose-950 text-lg leading-tight">
              Good Vibes
            </p>
            <p className="text-xs text-rose-400 tracking-widest uppercase">
              Beauty Parlour
            </p>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => handleClick(link)}
              className={`text-sm tracking-wide transition-colors duration-200 cursor-pointer bg-transparent border-none
                ${activeNav === link
                  ? "text-rose-600 font-medium"
                  : "text-rose-900/50 hover:text-rose-700"
                }`}
            >
              {link}
            </button>
          ))}
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => handleClick("Contact")}
            className="rose-gradient text-white text-sm px-5 py-2.5 rounded-full font-medium cursor-pointer border-none"
          >
            Book Now
          </motion.button>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-rose-700 text-2xl bg-transparent border-none cursor-pointer"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white border-t border-rose-100 px-6 pb-4 overflow-hidden"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link}
                onClick={() => handleClick(link)}
                className="block w-full text-left py-3 text-rose-800 border-b border-rose-50 text-sm bg-transparent border-none cursor-pointer"
              >
                {link}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}