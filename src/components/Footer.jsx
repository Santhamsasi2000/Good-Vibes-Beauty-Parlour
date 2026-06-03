import { NAV_LINKS, INSTAGRAM_URL, WHATSAPP_NUMBER } from "../constants";

export default function Footer({ onNavClick }) {
  return (
    <footer className="bg-rose-950 text-rose-200 py-12">
      <div className="max-w-6xl mx-auto px-6">

        {/* Top Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">

          {/* Brand */}
          <div className="text-center md:text-left">
            <p className="font-display text-2xl text-white mb-1">
              Good Vibes Beauty Parlour
            </p>
            <p className="text-rose-400 text-sm">
              Adichapuram, Tamil Nadu • Feel the Glow ✦
            </p>
          </div>

          {/* Nav Links */}
          <div className="flex flex-wrap justify-center gap-6">
            {NAV_LINKS.map((link) => (
              <button
                key={link}
                onClick={() => onNavClick(link)}
                className="text-rose-300 text-sm bg-transparent border-none cursor-pointer hover:text-white transition-colors duration-200"
              >
                {link}
              </button>
            ))}
          </div>
        </div>

        {/* Social Links */}
        <div className="flex flex-wrap gap-3 mb-8">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-rose-300 text-sm border border-rose-800 px-4 py-2 rounded-full no-underline hover:text-white hover:border-rose-600 transition-colors duration-200"
          >
            📸 Instagram
          </a>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-rose-300 text-sm border border-rose-800 px-4 py-2 rounded-full no-underline hover:text-white hover:border-rose-600 transition-colors duration-200"
          >
            💬 WhatsApp
          </a>
          <a
            href="https://facebook.com/Kalvikarasi"
            target="_blank"
            rel="noopener noreferrer"
            className="text-rose-300 text-sm border border-rose-800 px-4 py-2 rounded-full no-underline hover:text-white hover:border-rose-600 transition-colors duration-200"
          >
            📘 Facebook
          </a>
        </div>

        {/* Bottom Divider */}
        <div className="border-t border-rose-900 pt-8 text-center">
          <p className="text-rose-500 text-xs">
            © 2025 Good Vibes Beauty Parlour — Kalvipavithran. All rights
            reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}