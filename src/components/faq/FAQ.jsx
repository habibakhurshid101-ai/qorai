// src/components/FAQ.jsx
import React, { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

const faqs = [
  {
    question: "Q1. What is an AI Chatbot Service?",
    answer:
      "An AI Chatbot Service is a virtual assistant that uses artificial intelligence to interact with users and provide automated responses or services.",
  },
  {
    question: "Q2. How can an AI chatbot benefit my business?",
    answer:
      "AI chatbots can help your business by improving customer support, saving time, increasing engagement, and providing 24/7 availability.",
  },
  {
    question: "Q3. Can the chatbot integrate with my existing tools?",
    answer:
      "Yes, chatbots can integrate with your existing tools like CRM systems, social media platforms, and other business applications.",
  },
  {
    question: "Q4. Is the chatbot customizable for my brand?",
    answer:
      "Absolutely! You can customize the chatbot’s appearance, tone, and responses to match your brand’s identity and values.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-[#0A0F1E] text-white py-20 px-6 sm:px-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold mb-10">
          General Question
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-b border-gray-700 pb-4 cursor-pointer"
              onClick={() => toggleFAQ(index)}
            >
              <div className="flex justify-between items-center text-lg">
                <p>{faq.question}</p>
                <span>
                  {openIndex === index ? (
                    <FaMinus className="text-[#59AC77]" />
                  ) : (
                    <FaPlus className="text-[#59AC77]" />
                  )}
                </span>
              </div>

              {openIndex === index && (
                <p className="mt-3 text-gray-300 leading-relaxed text-base">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
