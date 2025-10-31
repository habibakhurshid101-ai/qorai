// src/components/FAQs.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus, FaMinus } from "react-icons/fa";
import { faqs } from "../../constants";

const Faqs = () => {
  const [activeIndex, setActiveIndex] = useState(6); // Q7 open by default

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="bg-[#0A0F1E] text-white py-20 px-6 ">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <p className="text-[#59AC77] font-medium mb-2">FAQs</p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
          Frequently Asked <span className="text-[#59AC77]">Questions</span>
        </h2>
        <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
      </div>

      {/* FAQ Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-7xl mx-auto">
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            className="bg-[#0D1726] border border-neutral-700 rounded-2xl p-6 transition-all duration-300 cursor-pointer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.05 }}
            viewport={{ once: true }}
            onClick={() => toggleFAQ(index)}
          >
            {/* Question Row */}
            <div className="flex justify-between items-center">
              <h4
                className={`font-semibold text-lg ${
                  activeIndex === index ? "text-[#59AC77]" : "text-white"
                }`}
              >
                Q{index + 1}. {faq.question}
              </h4>
              <span className="ml-4">
                {activeIndex === index ? (
                  <FaMinus className="text-[#59AC77]" />
                ) : (
                  <FaPlus className="text-gray-400" />
                )}
              </span>
            </div>

            {/* Answer Animation */}
            <AnimatePresence>
              {activeIndex === index && (
                <motion.p
                  className="text-gray-400 mt-3 text-sm sm:text-base leading-relaxed"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  {faq.answer}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Faqs;