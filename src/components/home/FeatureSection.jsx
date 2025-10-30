import React from "react";

const FeatureSection = () => {
  return (
    <section className="bg-[#0A0F1E] text-white py-16 px-8">
      <div className="max-w-7xl mx-auto">
        {/* Top Row */}
        <div className="flex flex-col lg:flex-row gap-6 items-stretch">
          {/* Left Image Box */}
          <div className="bg-[#0d2235] rounded-xl overflow-hidden flex-1 flex items-center justify-center relative">
            <img
              src="img-2.jpg"
              alt="Watch Now"
              className="object-cover w-full h-full opacity-70"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="bg-[#00E88F] w-16 h-16 flex items-center justify-center rounded-full text-black font-bold text-2xl">
                ▶
              </div>
              <p className="mt-3 font-medium text-white text-lg">Watch Now!</p>
            </div>
          </div>

          {/* Middle Box */}
          <div className="bg-gradient-to-r from-[#59AC77] to-[#4A9B65] text-white rounded-xl p-8 flex-1 flex flex-col justify-center">
            <h2 className="text-5xl font-bold mb-2">95%</h2>
            <h3 className="text-xl font-semibold mb-3">
              Customer Satisfaction
            </h3>
            <p className="text-sm text-white leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
              tellus, luctus.
            </p>
          </div>

          {/* Right Text */}
          <div className="flex-1">
            <div className="">
              <p className="text-[#00E88F] text-sm font-medium mb-3 border border-gray-600/40 rounded-full px-4 py-1 inline-block">
                Driven by Innovation
              </p>
              <h2 className="text-4xl font-bold leading-tight mb-4">
                Empowering Businesses <br /> with AI
              </h2>
              <p className="text-gray-400 text-sm mb-6">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
                tellus, luctus nec ullamcorper mattis.
              </p>
              <button className="bg-[#59AC77] text-black font-medium px-6 py-2 rounded-lg hover:bg-[#4A9B65] transition">
                Learn More
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Card */}
        <div className="mt-10 bg-[#121A2A] border border-[#1b2d42] rounded-xl p-6 flex items-center gap-5">
          <div className="bg-[#00E88F]/10 p-3 rounded-lg">
            <img
              src="i-5.png"
              alt="icon"
              className="w-10 h-10"
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-1">
              Easy Setup & Management
            </h3>
            <p className="text-gray-400 text-sm">
              No coding skills required — manage everything with a simple
              dashboard.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
