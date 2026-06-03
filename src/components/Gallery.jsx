import { motion } from "framer-motion";
import { GALLERY_ITEMS, INSTAGRAM_URL } from "../constants";
import { fadeUp } from "../animations";
import AnimatedSection from "./AnimatedSection";

export default function Gallery() {
  return (
    <section id="Gallery" className="petal-bg py-24">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection>

          {/* Header */}
          <motion.div
            variants={fadeUp}
            className="text-center mb-16"
          >
            <p className="text-rose-500 tracking-[0.3em] text-xs uppercase mb-3">
              ✦ Our Work
            </p>
            <h2 className="font-display text-5xl font-light text-rose-950 mb-4">
              Beauty{" "}
              <span className="gold-text italic">Gallery</span>
            </h2>
            <p className="text-rose-600/60 text-sm max-w-md mx-auto">
              Real transformations by Kalvipavithran — follow us on Instagram
              for more
            </p>
          </motion.div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {GALLERY_ITEMS.map((item) => (
              <motion.div
                key={item.label}
                variants={fadeUp}
                whileHover={{ scale: 1.03 }}
                className={`bg-gradient-to-br ${item.bg} rounded-3xl aspect-square flex items-end p-5 cursor-pointer overflow-hidden relative group`}
              >
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />

                {/* Label */}
                <div className="relative z-10">
                  <p className="font-display italic text-white text-lg drop-shadow-md">
                    {item.label}
                  </p>
                </div>

                {/* Arrow */}
                <div className="absolute top-4 right-4 text-white/60 text-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  ↗
                </div>
              </motion.div>
            ))}
          </div>

          {/* Instagram CTA */}
          <motion.div
            variants={fadeUp}
            className="text-center mt-10"
          >
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="border border-rose-400 text-rose-600 bg-transparent px-8 py-3 rounded-full text-sm font-medium cursor-pointer hover:bg-rose-600 hover:text-white transition-all duration-300"
              >
                📸 View More on Instagram
              </motion.button>
            </a>
          </motion.div>

        </AnimatedSection>
      </div>
    </section>
  );
}