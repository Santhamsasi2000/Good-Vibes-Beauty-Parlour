import { motion } from "framer-motion";
import { fadeUp } from "../animations";

export default function ServiceCard({ icon, title, desc, price, onBook }) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -8, boxShadow: "0 20px 50px rgba(225,29,72,0.12)" }}
      className="bg-[#fdf6f0] rounded-3xl p-7 border border-rose-100 group transition-all duration-300"
    >
      {/* Icon */}
      <div className="text-4xl mb-4 inline-block group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>

      {/* Title */}
      <h3 className="font-display text-2xl text-rose-950 mb-2">
        {title}
      </h3>

      {/* Description */}
      <p className="text-rose-600/60 text-sm leading-relaxed mb-4">
        {desc}
      </p>

      {/* Price + Book Button */}
      <div className="flex items-center justify-between">
        <span className="text-rose-600 font-semibold text-lg">
          {price}
        </span>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBook}
          className="text-xs text-rose-600 border border-rose-300 px-4 py-1.5 rounded-full bg-transparent cursor-pointer hover:bg-rose-600 hover:text-white transition-all duration-200"
        >
          Book
        </motion.button>
      </div>
    </motion.div>
  );
}