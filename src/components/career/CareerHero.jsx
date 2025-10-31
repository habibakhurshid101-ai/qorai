import React from "react";

const CareerHero = () => {
  return (
    <div>
      <div className="bg-gradient-to-r from-[#02111b] via-[#011b33] to-[#386641] text-white pt-24 pb-28 relative overflow-hidden">
        <section className="text-center px-6 relative">
          {/* Breadcrumb */}
          <div className="flex justify-center mb-6">
            <div className="bg-[#041627]/70 border border-[#0f2830] rounded-full px-6 py-2 text-sm text-gray-300">
              <span className="text-green-400">Home</span>
              <span className="mx-2">›</span>
              <span className="text-white font-medium">About</span>
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Smart Technology, Human- <br /> Conversations
          </h1>

          {/* Subtitle */}
          <p className="max-w-3xl mx-auto text-gray-300 text-base md:text-lg">
            We specialize in creating intelligent chatbot systems tailored to
            your business needs. Our mission is to make communication seamless,
            fast, and effective with the power of AI.
          </p>
        </section>
      </div>
    </div>
  );
};

export default CareerHero;
