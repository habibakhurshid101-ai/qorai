import React from "react";
import { motion } from "framer-motion";
import { FaCalendarAlt } from "react-icons/fa";

const blogPosts = [
  {
    category: "Uncategorized",
    date: "August 27, 2025",
    title: "Top 5 Ways AI Chatbots Boost Business Productivity",
    desc: "Home Single Post Top 5 Ways AI Chatbots Boost Business Productivity Lorem ipsum dolor sit amet, consectetur...",
    img: "img-4.jpg",
  },
  {
    category: "Uncategorized",
    date: "August 27, 2025",
    title: "How Conversational AI Improves Customer Engagement",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore...",
    img: "img-5.jpg",
  },
  {
    category: "Uncategorized",
    date: "August 27, 2025",
    title: "Top 5 Ways AI Chatbots Boost Business Productivity",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore...",
    img: "img-6.jpg",
  },
];

const Blog = () => {
  return (
    <section className="bg-[#0A0F1E] text-white py-20 px-6 sm:px-12">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <p className="text-[#59AC77] font-medium mb-3">Our Blog</p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
          The Role of AI in <span className="text-[#59AC77]">E-commerce Automation</span>
        </h2>
      </div>

      {/* Blog Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {blogPosts.map((post, index) => (
          <motion.div
            key={index}
            className="bg-[#0D1726] border border-neutral-700 rounded-2xl overflow-hidden shadow-lg hover:shadow-[#59AC77]/30 transition-all duration-300"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            {/* Image */}
            <div className="relative">
              <img
                src={post.img}
                alt={post.title}
                className="w-full h-56 object-cover"
              />
              <span className="absolute top-4 left-4 bg-[#59AC77]/20 text-[#59AC77] text-xs px-3 py-1 rounded-full font-medium">
                {post.category}
              </span>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">
                <FaCalendarAlt className="text-[#59AC77]" />
                <span>{post.date}</span>
              </div>

              <h3 className="text-lg font-semibold mb-3 hover:text-[#59AC77] transition-all">
                {post.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                {post.desc}
              </p>

              <button className="bg-[#59AC77] hover:bg-[#4f9b6b] text-[#0A0F1E] font-semibold px-6 py-2 rounded-full transition-all duration-300">
                Read More
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Blog;