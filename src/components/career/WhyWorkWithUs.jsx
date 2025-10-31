import React from "react";

const WhyWorkWithUs = () => {
  const reasons = [
    "Fast-growing AI & tech company",
    "Opportunity to work with global clients",
    "Collaborative & inclusive work culture",
    "Room for career growth and skill development",
    "Work on cutting-edge AI technology",
  ];

  return (
    <div className="bg-[#0A0F1E] text-white py-20 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left Content */}
        <div>
          <button className="bg-[#041627]/70 border border-[#1a2f3c] px-4 py-1 rounded-full text-sm text-[#59AC77] mb-4">
            Career
          </button>

          <h2 className="text-4xl font-bold mb-4">Why Work With Us?</h2>
          <p className="text-gray-300 mb-6 max-w-md">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore.
          </p>

          <button className="bg-[#59AC77] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#4A9B65] transition duration-300">
            Get Started
          </button>
        </div>

        {/* Right Content */}
        <div className="flex flex-col gap-4">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="flex justify-between items-center bg-[#041627]/70 border border-[#1a2f3c] rounded-xl px-7 py-5 backdrop-blur-md shadow-[0_0_15px_rgba(89,172,119,0.1)] hover:shadow-[0_0_25px_rgba(89,172,119,0.25)] transition-all duration-300 "
            >
              <span className="text-gray-200 text-lg font-medium">
                {reason}
              </span>
              <span className="text-[#59AC77] text-3xl font-bold">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhyWorkWithUs;
