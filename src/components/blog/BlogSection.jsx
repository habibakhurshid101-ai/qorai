// src/components/BlogSection.jsx
import React from "react";
import { FaCalendarAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

const BlogSection = () => {
  const blogs = [
    {
      id: 1,
      category: "Uncategorized",
      date: "August 27, 2025",
      title: "Top 5 Ways AI Chatbots Boost Business Productivity",
      description:
        "AI chatbots help automate customer interactions, save time, and increase efficiency. They improve support by handling multiple queries at once and offering 24/7 availability.",
      image:
        "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&w=800&q=80",
      content: `AI chatbots are revolutionizing business communication by automating repetitive queries, offering real-time support, and collecting insights. 
      They free up human agents for more complex tasks and ensure customers receive instant answers 24/7.`,
    },
    {
      id: 2,
      category: "Uncategorized",
      date: "August 27, 2025",
      title: "How Conversational AI Improves Customer Engagement",
      description:
        "Conversational AI allows businesses to interact naturally with customers using voice and chat, providing a personalized experience.",
      image: "img-5.jpg",
      content: `Conversational AI builds a bridge between customers and brands by understanding natural language and responding contextually. 
      It helps boost engagement, retention, and satisfaction.`,
    },
    {
      id: 3,
      category: "Uncategorized",
      date: "August 27, 2025",
      title: "AI and the Future of Automation",
      description:
        "AI is transforming industries through automation, predictive analytics, and intelligent decision-making.",
      image: "img-2.jpg",
      content: `From healthcare to finance, AI-driven automation reduces manual effort and increases accuracy. 
      The future will rely heavily on intelligent systems that learn and adapt.`,
    },
    {
      id: 4,
      category: "Uncategorized",
      date: "August 27, 2025",
      title: "How AI Personalization is Changing E-commerce",
      description:
        "Personalized AI experiences are helping online stores recommend products that customers actually want.",
      image: "img-6.jpg",
      content: `AI personalization in e-commerce analyzes browsing habits, past purchases, and preferences to deliver a tailored shopping journey. 
      This boosts conversions and loyalty.`,
    },
  ];

  return (
    <div className="bg-gradient-to-r from-[#02111b] via-[#011b33] to-[#386641] text-white py-20 px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <button className="bg-[#041627]/70 border border-[#1a2f3c] px-4 py-1 rounded-full text-sm text-[#59AC77] mb-3">
            Our Blog
          </button>
          <h2 className="text-4xl font-bold mb-4">
            The Role of AI in E-commerce Automation
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Discover how AI is reshaping online business through automation,
            personalization, and customer engagement.
          </p>
        </div>

        {/* Blog Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogs.map((post) => (
            <div
              key={post.id}
              className="bg-[#041627]/80 border border-[#0f2830] rounded-2xl overflow-hidden shadow-[0_0_25px_rgba(89,172,119,0.15)]  transition-all duration-300"
            >
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-64 object-cover"
              />

              <div className="p-6">
                <span className="inline-block bg-[#041627]/70 border border-[#1a2f3c] text-[#59AC77] text-xs px-3 py-1 rounded-full mb-4">
                  {post.category}
                </span>

                <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">
                  <FaCalendarAlt size={14} className="text-[#59AC77]" />
                  <span>{post.date}</span>
                </div>

                <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
                <p className="text-gray-400 text-sm mb-6">{post.description}</p>

                <Link
                  to={`/blog/${post.id}`}
                  state={{ post }}
                  className="bg-[#59AC77] text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-[#4A9B65] transition duration-300 inline-block"
                >
                  Read More
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogSection;
