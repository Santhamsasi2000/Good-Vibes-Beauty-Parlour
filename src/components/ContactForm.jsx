import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SERVICES } from "../constants";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    return newErrors;
  };

  const handleSubmit = () => {
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: "", phone: "", service: "", date: "", message: "" });
  };

  const inputClass = (field) =>
    `w-full bg-white border rounded-lg px-4 py-3 text-sm outline-none transition-colors duration-200 focus:border-rose-400 ${
      errors[field] ? "border-rose-500" : "border-rose-200"
    }`;

  return (
    <div className="bg-white rounded-3xl p-8 border border-rose-100 shadow-xl shadow-rose-100">
      <h3 className="font-display text-2xl text-rose-900 mb-6">
        Send a Message
      </h3>

      {/* Success Message */}
      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="bg-green-50 border border-green-200 text-green-700 rounded-2xl p-4 mb-6 text-sm text-center"
          >
            ✅ Message sent! We'll contact you soon.
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col gap-4">

        {/* Name */}
        <div>
          <input
            placeholder="Your Name *"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className={inputClass("name")}
          />
          {errors.name && (
            <p className="text-rose-500 text-xs mt-1">{errors.name}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <input
            placeholder="Phone Number *"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className={inputClass("phone")}
          />
          {errors.phone && (
            <p className="text-rose-500 text-xs mt-1">{errors.phone}</p>
          )}
        </div>

        {/* Service */}
        <select
          value={formData.service}
          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
          className="w-full bg-white border border-rose-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-rose-400 transition-colors duration-200"
        >
          <option value="">Select Service</option>
          {SERVICES.map((s) => (
            <option key={s.title} value={s.title}>
              {s.title}
            </option>
          ))}
        </select>

        {/* Date */}
        <input
          type="date"
          value={formData.date}
          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          className="w-full bg-white border border-rose-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-rose-400 transition-colors duration-200"
        />

        {/* Message */}
        <textarea
          rows={3}
          placeholder="Any special requests..."
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="w-full bg-white border border-rose-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-rose-400 transition-colors duration-200 resize-y"
        />

        {/* Submit */}
        <motion.button
          whileHover={{ scale: 1.03, boxShadow: "0 12px 30px rgba(225,29,72,0.3)" }}
          whileTap={{ scale: 0.97 }}
          onClick={handleSubmit}
          className="rose-gradient text-white w-full py-3.5 rounded-full font-medium text-base border-none cursor-pointer"
        >
          ✨ Send Appointment Request
        </motion.button>

      </div>
    </div>
  );
}