// src/components/Engage.jsx
import React from "react";
import { motion } from "framer-motion";

const Engage = () => {
  return (
    <section className="bg-gradient-to-b from-[#09412b] to-[#0A0F1E] text-white py-20 px-6 sm:px-12">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        
        {/* LEFT SIDE */}
        <motion.div
          className="flex-1 flex flex-col justify-center text-center lg:text-left"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 leading-tight">
            Engage Customers 24/7 with{" "}
            <span className="text-[#59AC77]">Intelligent Chatbots</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base mb-8 max-w-md mx-auto lg:mx-0">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
            tellus, luctus nec ullamcorper mattis.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button className="bg-[#59AC77] text-black font-medium px-6 py-3 rounded-lg hover:bg-[#4A9B65] transition">
              Download App
            </button>
            <button className="border border-gray-500 text-white font-medium px-6 py-3 rounded-lg hover:bg-[#59AC77] hover:text-black transition">
              Contact Us
            </button>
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
          <div className="p-4 border border-neutral-700 bg-gradient-to-b from-[#09412b] to-[#0A0F1E] rounded-2xl shadow-lg">
            <img
              src="img-3.png"
              alt="Chatbot Illustration"
              className="w-full h-[400px] sm:h-[500px] object-cover rounded-2xl"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Engage;
