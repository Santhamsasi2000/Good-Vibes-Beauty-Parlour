import { motion } from "framer-motion";
import { SERVICES } from "../constants";
import { fadeUp } from "../animations";
import AnimatedSection from "./AnimatedSection";
import ServiceCard from "./ServiceCard";

export default function Services({ onBook }) {
  return (
    <section id="Services" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection>

          {/* Header */}
          <motion.div
            variants={fadeUp}
            className="text-center mb-16"
          >
            <p className="text-rose-500 tracking-[0.3em] text-xs uppercase mb-3">
              ✦ What We Offer
            </p>
            <h2 className="font-display text-5xl font-light text-rose-950 mb-4">
              Our{" "}
              <span className="gold-text italic">Services</span>
            </h2>
            <p className="text-rose-600/60 text-base max-w-md mx-auto">
              Every service crafted with love, expertise and attention to detail
            </p>
          </motion.div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((svc) => (
              <ServiceCard key={svc.title} {...svc} onBook={onBook} />
            ))}
          </div>

        </AnimatedSection>
      </div>
    </section>
  );
}