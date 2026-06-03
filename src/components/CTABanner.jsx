import { motion } from "framer-motion";
import { WHATSAPP_NUMBER } from "../constants";
import { fadeUp } from "../animations";
import AnimatedSection from "./AnimatedSection";

export default function CTABanner({ onNavClick }) {
  return (
    <section className="py-20 bg-gradient-to-r from-rose-600 via-pink-600 to-rose-700 relative overflow-hidden">

      {/* Shimmer overlay */}
      <motion.div
        animate={{ x: [-20, 20, -20] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(255,255,255,0.1),transparent)]"
      />

      <AnimatedSection className="relative z-10 text-center px-6">

        <motion.h2
          variants={fadeUp}
          className="font-display text-4xl md:text-5xl font-light text-white mb-4"
        >
          Ready to Feel{" "}
          <span className="italic">Gorgeous?</span>
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="text-rose-100 mb-8 text-base font-light"
        >
          Book your appointment today — WhatsApp or call us directly
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="flex flex-wrap justify-center gap-4"
        >
          {/* WhatsApp Button */}
          <motion.a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.97 }}
            className="bg-white text-rose-700 px-8 py-3.5 rounded-full font-medium text-sm shadow-xl no-underline"
          >
            💬 WhatsApp Us
          </motion.a>

          {/* Book Appointment Button */}
          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onNavClick("Contact")}
            className="border border-white/60 text-white bg-transparent px-8 py-3.5 rounded-full font-medium text-sm cursor-pointer hover:bg-white/10 transition-colors"
          >
            📅 Book Appointment
          </motion.button>
        </motion.div>

      </AnimatedSection>
    </section>
  );
}