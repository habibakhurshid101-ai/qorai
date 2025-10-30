// src/components/Hero.jsx
import React from "react";
import { FaRobot, FaComments } from "react-icons/fa";

const Hero = () => {
  return (
    <div className="bg-gradient-to-r from-[#02111b] via-[#011b33] to-[#386641] text-white pt-24 pb-28 relative overflow-hidden">
      <section className="text-center px-6 relative">
        {/* Heading */}
        <h2 className="text-5xl font-bold mb-4 leading-tight">
          Transforming the Way You Communicate
        </h2>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto text-gray-300 mb-8">
          We specialize in creating intelligent chatbot systems tailored to your
          business needs. Our mission is to make communication seamless, fast,
          and effective with the power of AI.
        </p>

        {/* Button */}
        <button className="bg-[#59AC77] text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-[#4A9B65] transition duration-300">
          Download Now
        </button>

        {/* New Layout Section */}
        <div className="mt-16 flex flex-col md:flex-row justify-center items-center gap-8 px-4 md:px-10">
          {/* Left Column */}
          <div className="flex flex-col gap-5 w-full md:w-1/3">
            {/* Top card */}
            <div className="bg-[#041627]/70 border border-[#0f2830] rounded-2xl p-6 backdrop-blur-md shadow-[0_0_25px_rgba(89,172,119,0.15)] text-left">
              <div className="flex items-center gap-2 text-green-400 mb-2">
                <FaRobot size={20} />
                <h4 className="font-semibold text-white">
                  Building the Future of Communication
                </h4>
              </div>
              <p className="text-gray-400 text-sm">
                We specialize in creating intelligent chatbot systems tailored.
              </p>
            </div>

            {/* Green Card */}
            <div className="bg-[#59AC77] text-white rounded-2xl p-6 shadow-[0_0_25px_rgba(89,172,119,0.3)]">
              <h4 className="text-lg text-left font-semibold">
                Transforming the Way You Communicate
              </h4>
              <p className="text-sm mt-2 text-left">
                We specialize in creating intelligent chatbot systems tailored.
              </p>
            </div>
          </div>

          {/* Middle Image Section */}
          <div className="w-full md:w-1/3 flex justify-center">
            <img
              src="img-1.png"
              alt="AI Chat App"
              className="w-full rounded-2xl shadow-[0_0_30px_rgba(89,172,119,0.4)] border border-[#0f2830]"
            />
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-5 w-full md:w-1/3">
            {/* Client Happy Section */}
            <div className="bg-[#041627]/70 border border-[#1a2f3c] rounded-2xl p-6 backdrop-blur-md shadow-[0_0_25px_rgba(89,172,119,0.1)] text-left">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex -space-x-2">
                  <img
                    src="https://i.pravatar.cc/30?img=1"
                    alt="Client"
                    className="w-8 h-8 rounded-full border border-[#011b33]"
                  />
                  <img
                    src="https://i.pravatar.cc/30?img=2"
                    alt="Client"
                    className="w-8 h-8 rounded-full border border-[#011b33]"
                  />
                  <img
                    src="https://i.pravatar.cc/30?img=3"
                    alt="Client"
                    className="w-8 h-8 rounded-full border border-[#011b33]"
                  />
                </div>
                <p className="text-gray-300 text-sm ml-2">
                  10,000+ Client Happy
                </p>
              </div>
            </div>

            {/* Smart Solutions Card */}
            <div className="bg-[#041627]/70 border border-[#1a2f3c] rounded-2xl p-6 backdrop-blur-md shadow-[0_0_25px_rgba(89,172,119,0.1)] text-left">
              <div className="flex items-center gap-2 mb-2">
                <FaComments size={20} className="text-green-400" />
                <h4 className="font-semibold text-white">
                  Smart Solutions, Human Touch
                </h4>
              </div>
              <p className="text-gray-400 text-sm">
                We specialize in creating intelligent chatbot systems tailored.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
