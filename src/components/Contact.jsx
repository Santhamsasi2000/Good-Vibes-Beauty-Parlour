import { motion } from "framer-motion";
import { CONTACT_INFO } from "../constants";
import { fadeUp } from "../animations";
import AnimatedSection from "./AnimatedSection";
import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <section id="Contact" className="py-24 bg-[#fdf6f0]">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection>

          {/* Header */}
          <motion.div variants={fadeUp} className="text-center mb-16">
            <p className="text-rose-500 tracking-[0.3em] text-xs uppercase mb-3">
              ✦ Get in Touch
            </p>
            <h2 className="font-display text-5xl font-light text-rose-950">
              Book an{" "}
              <span className="gold-text italic">Appointment</span>
            </h2>
          </motion.div>

          {/* Two Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

            {/* Info Cards */}
            <motion.div variants={fadeUp} className="flex flex-col gap-4">
              {CONTACT_INFO.map(({ icon, label, value }) => (
                <div
                  key={label}
                  className="flex gap-4 items-start bg-white rounded-2xl p-5 border border-rose-100"
                >
                  <span className="text-2xl">{icon}</span>
                  <div>
                    <p className="text-rose-900 font-medium text-sm mb-1">
                      {label}
                    </p>
                    <p className="text-rose-600/70 text-sm leading-relaxed whitespace-pre-line">
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Booking Form */}
            <motion.div variants={fadeUp}>
              <ContactForm />
            </motion.div>

          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}