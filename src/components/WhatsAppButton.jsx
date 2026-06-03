import { motion } from "framer-motion";
import { WHATSAPP_NUMBER } from "../constants";

export default function WhatsAppButton() {
  return (
    <motion.a
      href={`https://wa.me/${WHATSAPP_NUMBER}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, duration: 0.4 }}
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-8 right-8 z-50 w-14 h-14 rounded-full bg-green-500 flex items-center justify-center text-2xl shadow-lg shadow-green-400/40 no-underline"
      title="Chat on WhatsApp"
    >
      💬
    </motion.a>
  );
}