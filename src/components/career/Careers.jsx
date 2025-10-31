import React from "react";
import { motion } from "framer-motion";
import { positions } from "../../constants";


const Careers = () => {
  return (
    <section className="bg-[#0A0F1E] text-white py-20 px-6 sm:px-12">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.h2
          className="text-center text-3xl sm:text-4xl lg:text-5xl font-bold mb-16"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Open Positions
        </motion.h2>

        {/* Job Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 mb-16">
          {positions.map((job, index) => (
            <motion.div
              key={index}
              className="text-center sm:text-left"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-[#59AC77] text-xl font-semibold mb-2">
                {job.title}
              </h3>
              <p className="text-gray-400 text-sm sm:text-base">{job.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Divider Line */}
        <div className="border-t border-neutral-700 mb-16"></div>

        {/* Call to Action */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl sm:text-3xl font-semibold mb-4">
            Call to Action
          </h3>
          <p className="text-gray-400 mb-6">
            Ready to build the future of AI conversations with us?
          </p>
          <button className="bg-[#59AC77] hover:bg-[#4f9b6b] text-[#0A0F1E] font-semibold px-8 py-3 rounded-full transition-all duration-300">
            Apply Now
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Careers;