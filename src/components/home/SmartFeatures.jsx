
import React from "react";
import { features } from "../../constants";

const SmartFeatures = () => {
  return (
    <div className="bg-[#0A0F1E] text-white py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <p className="text-[#00E88F] text-sm font-medium mb-2 inline-block border border-gray-600/40 px-3 py-1 rounded-lg">
          What We Offer
        </p>

        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-12">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight md:w-1/2">
            Smart Features That <br /> Empower You
          </h2>
          <p className="text-gray-400 md:w-1/2 mt-4 md:mt-0 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus,
            luctus nec ullamcorper mattis, pulvinar dapibus leo.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-[#121A2A] p-6 rounded-2xl border border-gray-800 transition-all text-center"
            >
              <div className="flex items-start mb-4">
                <img
                  src={feature.img}
                  alt={feature.title}
                  className="w-16 h-16 rounded-lg object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-start">{feature.title}</h3>
              <p className="text-gray-400 text-sm text-start">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SmartFeatures;
