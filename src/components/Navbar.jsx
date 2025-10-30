// src/components/Navbar.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [pageDropdown, setPageDropdown] = useState(false);
  let timeoutId;

  // Hover delay logic
  const handleMouseEnter = () => {
    clearTimeout(timeoutId);
    setPageDropdown(true);
  };

  const handleMouseLeave = () => {
    timeoutId = setTimeout(() => setPageDropdown(false), 250); // delay 0.25s
  };

  return (
    <nav className="bg-gradient-to-r from-[#02111b] via-[#011b33] to-[#386641] flex justify-between items-center px-10 py-6 w-full top-0 z-50 text-white">
      {/* Logo */}
      <img src="/Logo.png" alt="logo" className="w-28" />

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-8 text-base items-center relative">
        <li>
          <Link
            to="/"
            className="hover:text-[#59AC77] transition-colors duration-300"
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/about"
            className="hover:text-[#59AC77] transition-colors duration-300"
          >
            About Us
          </Link>
        </li>
        <li>
          <Link
            to="/features"
            className="hover:text-[#59AC77] transition-colors duration-300"
          >
            Features
          </Link>
        </li>

        {/* Page Dropdown */}
        <li
          className="relative group"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <button className="hover:text-[#59AC77] transition-colors duration-300">
            Page +
          </button>

          {/* Dropdown Menu */}
          {pageDropdown && (
            <ul className="absolute left-0 mt-3 w-52 bg-[#0A1A2F] rounded-lg shadow-lg py-2 text-sm text-gray-200 z-50 border-t-2 border-[#59AC77] transition-all duration-300">
              <li>
                <Link
                  to="/pricing"
                  className="block px-4 py-2 hover:bg-[#59AC77] hover:text-white transition"
                >
                  Pricing Plan
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  className="block px-4 py-2 hover:bg-[#59AC77] hover:text-white transition"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  to="/single-post"
                  className="block px-4 py-2 hover:bg-[#59AC77] hover:text-white transition"
                >
                  Single Post 
                </Link>
              </li>
              <li>
                <Link
                  to="/career"
                  className="block px-4 py-2 hover:bg-[#59AC77] hover:text-white transition"
                >
                  Career
                </Link>
              </li>
              <li>
                <Link
                  to="/faqs"
                  className="block px-4 py-2 hover:bg-[#59AC77] hover:text-white transition"
                >
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  to="/downloads"
                  className="block px-4 py-2 hover:bg-[#59AC77] hover:text-white transition"
                >
                  Downloads
                </Link>
              </li>
            </ul>
          )}
        </li>

        <li>
          <Link
            to="/system"
            className="hover:text-[#59AC77] transition-colors duration-300"
          >
            System +
          </Link>
        </li>
        <li>
          <Link
            to="/contact"
            className="hover:text-[#59AC77] transition-colors duration-300"
          >
            Contact Us
          </Link>
        </li>

        <button className="bg-gray-800 border border-gray-700 px-5 py-2 rounded-lg hover:bg-[#4A9B65] hover:border-[#4A9B65] transition-colors duration-300">
          Download App
        </button>
      </ul>

      {/* Mobile Menu Button */}
      <div className="md:hidden cursor-pointer" onClick={() => setOpen(!open)}>
        {open ? <FaTimes size={24} /> : <FaBars size={24} />}
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="absolute top-16 left-0 w-full bg-gradient-to-l from-[#041627] to-[#02111b] text-white flex flex-col items-center py-6 gap-6 md:hidden">
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="hover:text-green-400 transition-colors"
          >
            Home
          </Link>
          <Link
            to="/about"
            onClick={() => setOpen(false)}
            className="hover:text-green-400 transition-colors"
          >
            About Us
          </Link>
          <Link
            to="/features"
            onClick={() => setOpen(false)}
            className="hover:text-green-400 transition-colors"
          >
            Features
          </Link>

          {/* Dropdown (Mobile) */}
          <details className="w-full text-center">
            <summary className="cursor-pointer hover:text-green-400 transition-colors">
              Page +
            </summary>
            <div className="flex flex-col mt-2 space-y-2">
              <Link
                to="/pricing"
                onClick={() => setOpen(false)}
                className="hover:text-green-400 transition"
              >
                Pricing Plan
              </Link>
              <Link
                to="/blog"
                onClick={() => setOpen(false)}
                className="hover:text-green-400 transition"
              >
                Blog
              </Link>
              <Link
                to="/single-post"
                onClick={() => setOpen(false)}
                className="hover:text-green-400 transition"
              >
                Single Post 
              </Link>
              <Link
                to="/career"
                onClick={() => setOpen(false)}
                className="hover:text-green-400 transition"
              >
                Career
              </Link>
              <Link
                to="/faqs"
                onClick={() => setOpen(false)}
                className="hover:text-green-400 transition"
              >
                FAQs
              </Link>
              <Link
                to="/downloads"
                onClick={() => setOpen(false)}
                className="hover:text-green-400 transition"
              >
                Downloads
              </Link>
            </div>
          </details>

          <Link
            to="/system"
            onClick={() => setOpen(false)}
            className="hover:text-green-400 transition-colors"
          >
            System +
          </Link>
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="hover:text-green-400 transition-colors"
          >
            Contact Us
          </Link>

          <button className="bg-[#59AC77] px-4 py-2 rounded-lg hover:bg-[#4A9B65] transition">
            Download App
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
