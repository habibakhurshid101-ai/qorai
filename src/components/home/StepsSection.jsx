// src/components/StepsSection.jsx
import React from "react";
import { motion } from "framer-motion";
import { steps } from "../../constants";

const StepsSection = () => {
  return (
    <section className="bg-[#0A0F1E] text-white py-16 px-6 sm:px-10">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 items-start">
        
        {/* LEFT SECTION */}
        <motion.div
          className="flex-[0.9] text-center lg:text-left"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-[#59AC77] text-sm font-medium mb-3 border border-gray-600/40 rounded-full px-4 py-1 inline-block">
            How It Works
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold leading-tight mb-4">
            Simple Steps to <br className="hidden sm:block" /> Get Started
          </h2>
          <p className="text-gray-400 text-sm mb-6 max-w-md mx-auto lg:mx-0">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
            tellus, luctus nec ullamcorper mattis.
          </p>
          <button className="bg-[#59AC77] text-black font-medium px-6 py-2 rounded-lg hover:bg-[#4A9B65] transition">
            Get Started
          </button>
        </motion.div>

        {/* RIGHT SECTION */}
        <motion.div
          className="flex-[1.4] flex flex-col gap-6 w-full"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="bg-[#121A2A] border border-[#1b2d42] rounded-xl p-8 flex justify-between items-center w-full hover:border-[#59AC77]/40 transition"
              whileHover={{ scale: 1.03 }}
            >
              <div>
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm">{step.desc}</p>
              </div>
              <h4 className="text-4xl font-bold text-[#59AC77]">{step.number}</h4>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default StepsSection;
