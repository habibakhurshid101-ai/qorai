// src/components/Logos.jsx
import React from "react";

const Logos = () => {
  return (
    <div className="relative bg-gradient-to-r from-[#02111b] via-[#011b33] to-[#386641] py-20 text-center text-white overflow-hidden">
      {/* 🔥 Soft Blur Background at the Top */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[500px] h-[200px] rounded-full opacity-60"></div>

      {/* Content */}
      <div className="relative z-10">
        {/* Heading */}
        <p className="text-[#59AC77] text-sm font-medium tracking-wide mb-2">
          Partners & Integrations
        </p>

        {/* Subtitle */}
        <h3 className="text-gray-300 text-lg mb-10">
          Seamlessly connect with the platforms you already use
        </h3>

        {/* Logo Row */}
        <div className="flex flex-wrap justify-center items-center gap-12 px-8 opacity-80">
          <img
            src="logo-1.png"
            alt="Kanba"
            className="h-10 grayscale hover:grayscale-0 transition duration-300"
          />
          <img
            src="logo-2.png"
            alt="CodeLab"
            className="h-10 grayscale hover:grayscale-0 transition duration-300"
          />
          <img
            src="logo-3.png"
            alt="Hexa"
            className="h-10 grayscale hover:grayscale-0 transition duration-300"
          />
          <img
            src="logo-4.png"
            alt="Earth2.0"
            className="h-10 grayscale hover:grayscale-0 transition duration-300"
          />
          <img
            src="logo-5.png"
            alt="HexLab"
            className="h-10 grayscale hover:grayscale-0 transition duration-300"
          />
          <img
            src="logo-6.png"
            alt="Velocity"
            className="h-10 grayscale hover:grayscale-0 transition duration-300"
          />
        </div>
      </div>
    </div>
  );
};

export default Logos;
