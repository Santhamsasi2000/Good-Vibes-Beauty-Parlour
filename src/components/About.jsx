import { motion } from "framer-motion";
import { TESTIMONIALS, ABOUT_SKILLS } from "../constants";
import { fadeUp } from "../animations";
import AnimatedSection from "./AnimatedSection";
import StarRating from "./StarRating";

export default function About() {
  return (
    <section id="About" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

            {/* Left: Bio */}
            <motion.div variants={fadeUp}>
              <p className="text-rose-500 tracking-[0.3em] text-xs uppercase mb-3">
                ✦ Our Story
              </p>
              <h2 className="font-display text-5xl font-light text-rose-950 mb-6">
                About{" "}
                <span className="gold-text italic">Kalvipavithran</span>
              </h2>

              <p className="text-rose-700/70 leading-relaxed mb-5 font-light">
                With over{" "}
                <strong className="font-medium">7 years of experience</strong>{" "}
                at Naturals Salon and 100+ successful bridal makeovers, Kalvi
                brings professional artistry and warmth to every client who
                walks through the door.
              </p>

              <p className="text-rose-700/70 leading-relaxed mb-8 font-light">
                As a certified Pro Makeup Artist, Hair Stylist, Saree Draping
                Expert, and Aari Designer, she offers complete beauty solutions
                under one roof — right in the heart of Adichapuram, Tamil Nadu.
              </p>

              {/* Skills Grid */}
              <div className="grid grid-cols-2 gap-3">
                {ABOUT_SKILLS.map(({ label, icon }) => (
                  <div
                    key={label}
                    className="flex items-center gap-3 bg-rose-50 rounded-2xl px-4 py-3"
                  >
                    <span className="text-xl">{icon}</span>
                    <span className="text-rose-800 text-sm font-medium">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right: Testimonials */}
            <motion.div variants={fadeUp} className="flex flex-col gap-4">
              {TESTIMONIALS.map((t) => (
                <motion.div
                  key={t.name}
                  whileHover={{ x: 6 }}
                  className="bg-[#fdf6f0] rounded-3xl p-6 border border-rose-100"
                >
                  <StarRating count={t.stars} />
                  <p className="font-display italic text-rose-800/80 text-sm leading-relaxed my-3">
                    "{t.text}"
                  </p>
                  <p className="text-rose-500 text-xs font-medium">
                    — {t.name}
                  </p>
                </motion.div>
              ))}
            </motion.div>

          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}