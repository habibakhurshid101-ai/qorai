// src/components/Testimonials.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaQuoteRight, FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "Emily Davis",
    role: "Marketing Manager",
    text: "“Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.”",
    img: "img-2.jpg",
  },
  {
    name: "Michael Lee",
    role: "Product Designer",
    text: "“Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.”",
    img: "img-2.jpg",
  },
  {
    name: "Sarah Johnson",
    role: "CEO, BrightTech",
    text: "“Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.”",
    img: "img-2.jpg",
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-[#0A0F1E] text-white py-20 px-6 sm:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">

        {/* LEFT SIDE */}
        <motion.div
          className="flex-1"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-[#59AC77] font-medium mb-2">Testimonials</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8 leading-tight">
            Trusted by Businesses <span className="text-[#59AC77]">Worldwide</span>
          </h2>

          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.6 }}
              className="bg-[#0D1726] border border-neutral-700 rounded-2xl p-8 shadow-lg relative"
            >
              {/* Stars */}
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className="text-[#59AC77] text-xl mr-1" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-gray-300 text-sm sm:text-base mb-6 leading-relaxed">
                {testimonials[current].text}
              </p>

              {/* Reviewer Info */}
              <div>
                <h4 className="text-white font-semibold text-lg">
                  {testimonials[current].name}
                </h4>
                <p className="text-[#59AC77] text-sm">{testimonials[current].role}</p>
              </div>

              {/* Quote Icon */}
              <FaQuoteRight className="text-[#59AC77] text-4xl absolute bottom-6 right-6" />
            </motion.div>
          </AnimatePresence>

          {/* Dots Navigation */}
          <div className="flex justify-center lg:justify-start mt-6 gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  i === current ? "bg-[#59AC77] w-5" : "bg-gray-600"
                }`}
              ></button>
            ))}
          </div>
        </motion.div>

        {/* RIGHT SIDE IMAGE */}
        <motion.div
          className="flex-1 w-full"
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6 }}
              className="p-4  rounded-2xl shadow-lg"
            >
              <img
                src={testimonials[current].img}
                alt={testimonials[current].name}
                className="w-full h-[400px] sm:h-[500px] object-cover rounded-2xl"
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};

export default Testimonials;
