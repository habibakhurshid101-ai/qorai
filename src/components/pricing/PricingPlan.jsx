import React from "react";
import { plans } from "../../constants";
const PricingPlan = () => {
  

  return (
    <div className="bg-gradient-to-r from-[#02111b] via-[#011b33] to-[#386641] text-white py-20 px-8">
      <div className="max-w-7xl mx-auto text-center">
        {/* Section Header */}
        <div className="mb-10">
          <button className="bg-[#041627]/70 border border-[#1a2f3c] px-4 py-1 rounded-full text-sm text-[#59AC77] mb-3">
            Pricing Plan
          </button>
          <h2 className="text-4xl font-bold mb-2">
            Flexible Pricing for Every Business
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
            tellus, luctus nec ullamcorper mattis.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
          {plans.map((plan, index) => (
            <div
              key={index}
              className="bg-[#041627]/80 border border-[#0f2830] rounded-2xl p-8 shadow-[0_0_25px_rgba(89,172,119,0.15)] hover:shadow-[0_0_35px_rgba(89,172,119,0.3)] transition-all duration-300"
            >
              <h3 className="text-xl font-semibold text-[#59AC77] mb-4">
                {plan.name}
              </h3>
              <p className="text-4xl font-bold mb-2">
                {plan.price}
                <span className="text-gray-400 text-lg font-normal">
                  /month
                </span>
              </p>
              <p className="text-gray-400 mb-6">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod.
              </p>

              <ul className="text-left space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-300">
                    <span className="text-[#59AC77] font-bold">✔</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <button className="w-full bg-[#59AC77] text-white py-3 rounded-lg font-medium hover:bg-[#4A9B65] transition duration-300">
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PricingPlan;
