
import ParticlesBackground from "../Components/ParticlesBackground";
import { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import Astra from "../assets/Astra.png";

const SERVICE_ID = import.meta.env.VITE_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_PUBLIC_KEY;

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    budget: "",
    idea: "",
  });

  const [error, setError] = useState({});
  const [status, setStatus] = useState("");

  // Automatically remove success message
  useEffect(() => {
    if (status === "success" || status === "error") {
      const timer = setTimeout(() => {
        setStatus("");
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [status]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "budget" && value && !/^\d+$/.test(value)) {
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (error[name]) {
      setError((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    const required = ["name", "email", "service", "idea"];

    required.forEach((field) => {
      if (!formData[field].trim()) {
        newErrors[field] = "Please fill this field";
      }
    });

    if (
      formData.service !== "other" &&
      !formData.budget.trim()
    ) {
      newErrors.budget = "Please fill this field";
    }

    if (
      formData.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email";
    }

    setError(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setStatus("sending");

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          ...formData,
          from_name: formData.name,
          reply_to: formData.email,
        },
        PUBLIC_KEY
      );

      setStatus("success");

      setFormData({
        name: "",
        email: "",
        service: "",
        budget: "",
        idea: "",
      });

      setError({});
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
    }
  };

  const inputStyle = (field) =>
    `w-full p-2.5 rounded-md bg-gray-500/20 border ${
      error[field] ? "border-red-500" : "border-gray-500"
    } text-white placeholder-gray-400 focus:outline-none focus:border-blue-500`;

  return (
    <section
      id="contact"
      className="w-full min-h-screen relative bg-black overflow-hidden text-white py-16 px-6 md:px-16 flex flex-col items-center justify-center"
    >
      <ParticlesBackground />

      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-6">

        {/* Astra Image */}
        <motion.div
          className="w-full md:w-1/2 flex justify-center items-center"
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.img
            src={Astra}
            alt="Astra"
            className="w-full max-w-[500px] h-[300px] md:h-[360px] object-contain rounded-2xl"
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.div>

        {/* Contact Form */}
        <motion.div
          className="w-full  md:w-[70%] bg-white/5 p-3 md:p-3 rounded-2xl shadow-lg border border-white/10 "
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-bold mb-1">
            Let's work together!
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-1">

            {/* Name */}
            <div className="flex flex-col">
              <label className="mb-1 text-sm">
                Your Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className={inputStyle("name")}
              />
              {error.name && (
                <p className="text-red-500 text-xs mt-1">{error.name}</p>
              )}
            </div>

            {/* Email */}
            <div className="flex flex-col">
              <label className="mb-1 text-sm">
                Your Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                className={inputStyle("email")}
              />
              {error.email && (
                <p className="text-red-500 text-xs mt-1">{error.email}</p>
              )}
            </div>

            {/* Service */}
            <div className="flex flex-col">
              <label className="mb-1 text-sm">
                Service Needed <span className="text-red-500">*</span>
              </label>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                className={inputStyle("service")}
              >
                <option value="" disabled className="bg-gray-800 text-white">
                  Something in mind?
                </option>
                <option value="web development" className="bg-gray-800 text-white">
                  Web Development
                </option>
                <option value="mobile development" className="bg-gray-800 text-white">
                  Mobile Development
                </option>
                <option value="other" className="bg-gray-800 text-white">
                  Other
                </option>
              </select>
              {error.service && (
                <p className="text-red-500 text-xs mt-1">{error.service}</p>
              )}
            </div>

            {/* Budget */}
            {formData.service && formData.service !== "other" && (
              <div className="flex flex-col">
                <label className="mb-1 text-sm">
                  Budget <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="budget"
                  placeholder="Your Budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className={inputStyle("budget")}
                />
                {error.budget && (
                  <p className="text-red-500 text-xs mt-1">{error.budget}</p>
                )}
              </div>
            )}

            {/* Idea */}
            <div className="flex flex-col">
              <label className="mb-1 text-sm">
                Explain your Idea <span className="text-red-500">*</span>
              </label>
              <textarea
                name="idea"
                placeholder="Tell me about your project..."
                rows={3}
                value={formData.idea}
                onChange={handleChange}
                className={`${inputStyle("idea")} resize-none`}
              />
              {error.idea && (
                <p className="text-red-500 text-xs mt-1">{error.idea}</p>
              )}
            </div>

            {/* Status */}
            {status && (
              <p
                className={`text-sm ${
                  status === "success"
                    ? "text-green-400"
                    : status === "error"
                    ? "text-red-400"
                    : "text-yellow-400"
                }`}
              >
                {status === "sending"
                  ? "Sending..."
                  : status === "success"
                  ? "Message sent successfully! ✅"
                  : "❌ Something went wrong. Please try again."}
              </p>
            )}

            {/* Submit Button */}
            <motion.button
              className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white py-2.5 rounded-md font-semibold transition"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Sending..." : "Send Message"}
            </motion.button>

          </form>
        </motion.div>

      </div>
    </section>
  );
}
