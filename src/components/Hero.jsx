import { motion, useScroll, useTransform } from "framer-motion";
import { HERO_STATS, HERO_FLOATING_BADGES } from "../constants";
import { fadeUp, slideInLeft, scaleIn } from "../animations";

export default function Hero({ onNavClick }) {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, -120]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section id="Home" className="petal-bg min-h-screen flex items-center relative overflow-hidden pt-20">

      {/* Decorative Rotating Petals */}
      {[
        "w-72 h-72 -top-10 -left-10 bg-pink-100",
        "w-52 h-52 top-1/2 -right-8 bg-amber-100",
        "w-36 h-36 top-1/3 right-16 bg-pink-100",
      ].map((classes, i) => (
        <motion.div
          key={i}
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 30 + i * 10, repeat: Infinity, ease: "linear" }}
          className={`absolute opacity-20 rounded-[60%_40%_60%_40%] ${classes}`}
        />
      ))}

      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center w-full">

        {/* Left: Text */}
        <motion.div style={{ y: heroY, opacity: heroOpacity }}>

          <motion.p
            variants={slideInLeft}
            initial="hidden"
            animate="visible"
            className="text-rose-500 tracking-[0.3em] text-xs uppercase mb-4"
          >
            ✦ Kambangudi Arch, Tamil Nadu
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="font-display text-6xl md:text-7xl font-light text-rose-950 leading-tight mb-6"
          >
            Feel The
            <br />
            <span className="gold-text italic font-semibold">Glow</span>{" "}
            Within
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-rose-700/70 text-lg leading-relaxed mb-8 font-light"
          >
            7 years of expertise in Bridal Makeup, Hair Styling, Saree Draping
            & Aari Designing. 100+ brides beautifully transformed.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 12px 30px rgba(225,29,72,0.3)" }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onNavClick("Contact")}
              className="rose-gradient text-white px-8 py-3.5 rounded-full font-medium text-base border-none cursor-pointer"
            >
              Book Appointment
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onNavClick("Services")}
              className="border border-rose-300 text-rose-700 bg-transparent px-8 py-3.5 rounded-full font-medium text-base cursor-pointer hover:bg-rose-50 transition-colors"
            >
              View Services
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="flex gap-8 mt-12"
          >
            {HERO_STATS.map(({ num, label }) => (
              <div key={label}>
                <p className="font-display text-3xl font-semibold text-rose-900">
                  {num}
                </p>
                <p className="text-rose-500/70 text-xs uppercase tracking-widest">
                  {label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: Illustration */}
        <motion.div
          variants={scaleIn}
          initial="hidden"
          animate="visible"
          className="hidden md:flex justify-center"
        >
          <div className="relative">

            {/* Rotating dashed ring */}
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="w-80 h-80 rounded-full border-2 border-dashed border-rose-200 absolute -inset-8"
            />

            {/* Main circle */}
            <div className="w-72 h-72 rounded-full bg-gradient-to-br from-rose-100 via-pink-100 to-amber-100 flex items-center justify-center relative overflow-visible shadow-2xl shadow-rose-200">
              <div className="text-center">
                <div className="text-8xl mb-2">💄</div>
                <p className="font-display italic text-rose-700 text-xl">
                  Pro Artist
                </p>
                <p className="text-rose-400 text-sm">Kalvipavithran</p>
              </div>

              {/* Floating Badges */}
              {HERO_FLOATING_BADGES.map(({ emoji, label }, i) => (
                <motion.div
                  key={label}
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: 3 + i,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className={`absolute bg-white/85 backdrop-blur-sm rounded-2xl px-3 py-2 shadow-lg border border-rose-100 text-center
                    ${i === 0 ? "-left-10 top-2" : ""}
                    ${i === 1 ? "-right-12 bottom-8" : ""}
                    ${i === 2 ? "-right-14 top-10" : ""}
                  `}
                >
                  <span className="text-xl">{emoji}</span>
                  <p className="text-xs text-rose-700 font-medium">{label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <p className="text-rose-400 text-xs tracking-widest uppercase">Scroll</p>
        <div className="w-px h-8 bg-gradient-to-b from-rose-400 to-transparent" />
      </motion.div>

    </section>
  );
}