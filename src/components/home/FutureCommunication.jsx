// src/components/FutureCommunication.jsx
import React from "react";
import CountUp from "react-countup";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

const FutureCommunication = () => {
  return (
    <div className="min-h-screen bg-[#0A0F1E] text-white flex items-center justify-center px-16 py-20">
      <div className="grid md:grid-cols-2 gap-8 max-w-7xl w-full items-stretch">
        {/* LEFT SECTION */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-between"
        >
          <div>
            <p className="text-[#00E88F] text-sm font-medium mb-2 inline-block border border-gray-500/50 px-3 py-1 rounded-lg">
              Get to Know Us
            </p>

            <h1 className="text-4xl md:text-5xl font-bold mb-3 leading-snug">
              Building the Future of Communication
            </h1>

            <p className="text-gray-400 mb-6 max-w-md">
              Innovative AI solutions designed to make human connection smarter
              and faster.
            </p>
          </div>

          {/* Left Image (aligned with right cards) */}
          <div className="flex justify-start items-stretch h-full">
            <img
              src="img-2.jpg"
              alt="Robotic Hand"
              className="rounded-2xl shadow-lg shadow-[#00E88F]/20 w-[100%] object-cover h-full"
            />
          </div>
        </motion.div>

        {/* RIGHT SECTION */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-between space-y-6"
        >
          {/* Learn More Button - Above Behind the Technology */}
          <div className="flex justify-end">
            <button className="bg-[#59AC77] text-[#0A0F1E] px-6 py-2 rounded-lg font-medium hover:bg-[#4A9B65] transition-all flex items-center gap-2">
              Learn More <FaArrowRight className="text-lg" />
            </button>
          </div>

          {/* Behind the Technology */}
          <div className="bg-[#121A2A] p-6 rounded-2xl shadow-lg hover:shadow-[#00E88F]/10 transition flex flex-col justify-between h-full">
            <div>
              <h2 className="text-xl font-semibold mb-2">
                Behind the Technology
              </h2>
              <p className="text-gray-400 mb-3">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
                tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
              </p>
            </div>
            <div className="flex items-center justify-between mt-auto">
              <h3 className="text-4xl font-bold text-[#00E88F]">
                <CountUp end={350} duration={3} />+
              </h3>
              <p className="text-gray-400 text-sm">Projects Completed</p>
            </div>
          </div>

          {/* Smart Solutions, Human Touch */}
          <div className="bg-[#121A2A] p-6 rounded-2xl shadow-lg hover:shadow-[#00E88F]/10 transition grid md:grid-cols-2 gap-6 items-center h-full">
            <div>
              <p className="text-[#00E88F] text-sm font-medium mb-1">
                Partners & Integrations
              </p>
              <h2 className="text-xl font-semibold mb-2">
                Smart Solutions, Human Touch
              </h2>
              <p className="text-gray-400 mb-5">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
                tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
              </p>
              <button className="bg-[#59AC77] text-[#0A0F1E] px-5 py-2 rounded-lg font-medium hover:bg-[#4A9B65] transition-all">
                Get Started
              </button>
            </div>

            <div className="flex justify-center overflow-hidden rounded-2xl shadow-lg shadow-[#00E88F]/20 w-[85%] h-[200px]">
              <img
                src="profile-img.jpg"
                alt="Profile-img"
                className="object-cover object-top w-full h-full"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default FutureCommunication;
