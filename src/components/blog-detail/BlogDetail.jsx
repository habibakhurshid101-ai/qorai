import React from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import { FaCalendarAlt } from "react-icons/fa";

const BlogDetail = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  // Get data from state passed via Link
  const blog = location.state?.post;

  // If no blog found (e.g., direct URL access)
  if (!blog) {
    return (
      <div className="bg-[#02111b] text-white min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="mb-4 text-lg">Blog not found 😢</p>
          <button
            onClick={() => navigate("/")}
            className="bg-[#59AC77] px-4 py-2 rounded-lg"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-[#02111b] via-[#011b33] to-[#386641] text-white min-h-screen py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 bg-[#59AC77] hover:bg-[#4A9B65] text-white px-4 py-2 rounded-lg"
        >
          ← Back
        </button>

        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-80 object-cover rounded-xl mb-6"
        />

        <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
          <FaCalendarAlt size={14} className="text-[#59AC77]" />
          <span>{blog.date}</span>
        </div>

        <h1 className="text-3xl font-bold mb-4">{blog.title}</h1>
        <p className="text-gray-300 text-lg leading-relaxed whitespace-pre-line">
          {blog.content}
        </p>
      </div>
    </div>
  );
};

export default BlogDetail;
