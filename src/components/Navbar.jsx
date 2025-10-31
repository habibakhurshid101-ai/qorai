// src/components/Navbar.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [pageDropdown, setPageDropdown] = useState(false);
  let timeoutId;

  // Hover delay for dropdown
  const handleMouseEnter = () => {
    clearTimeout(timeoutId);
    setPageDropdown(true);
  };

  const handleMouseLeave = () => {
    timeoutId = setTimeout(() => setPageDropdown(false), 250);
  };

  return (
    <nav className="bg-gradient-to-r from-[#02111b] via-[#011b33] to-[#386641] text-white px-10 py-5 w-full top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* LEFT - Logo */}
        <div className="flex-shrink-0">
          <img src="/Logo.png" alt="logo" className="w-28" />
        </div>

        {/* CENTER - Menu Links */}
        <ul className="hidden md:flex gap-8 text-base items-center relative mx-auto">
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

          {/* PAGE DROPDOWN */}
          <li
            className="relative group"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <button className="hover:text-[#59AC77] transition-colors duration-300">
              Page +
            </button>

            {pageDropdown && (
              <ul className="absolute left-0 mt-3 w-52 bg-[#0A1A2F] rounded-lg shadow-lg py-2 text-sm text-gray-200 border-t-2 border-[#59AC77] z-50">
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
        </ul>

        {/* RIGHT - Contact Button */}
        <div className="hidden md:block">
          <Link to="/contact">
            <button className="bg-[#59AC77] text-white px-5 py-2 rounded-lg hover:bg-[#4A9B65] transition duration-300">
              Contact Us
            </button>
          </Link>
        </div>

        {/* MOBILE MENU ICON */}
        <div
          className="md:hidden cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes size={24} /> : <FaBars size={24} />}
        </div>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="absolute top-16 left-0 w-full bg-gradient-to-l from-[#041627] to-[#02111b] text-white flex flex-col items-center py-6 gap-6 md:hidden">
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="hover:text-[#59AC77] transition"
          >
            Home
          </Link>
          <Link
            to="/about"
            onClick={() => setOpen(false)}
            className="hover:text-[#59AC77] transition"
          >
            About Us
          </Link>
          <Link
            to="/features"
            onClick={() => setOpen(false)}
            className="hover:text-[#59AC77] transition"
          >
            Features
          </Link>

          <details className="w-full text-center">
            <summary className="cursor-pointer hover:text-[#59AC77]">
              Page +
            </summary>
            <div className="flex flex-col mt-2 space-y-2">
              <Link
                to="/pricing"
                onClick={() => setOpen(false)}
                className="hover:text-[#59AC77]"
              >
                Pricing Plan
              </Link>
              <Link
                to="/blog"
                onClick={() => setOpen(false)}
                className="hover:text-[#59AC77]"
              >
                Blog
              </Link>
              <Link
                to="/single-post"
                onClick={() => setOpen(false)}
                className="hover:text-[#59AC77]"
              >
                Single Post
              </Link>
              <Link
                to="/career"
                onClick={() => setOpen(false)}
                className="hover:text-[#59AC77]"
              >
                Career
              </Link>
              <Link
                to="/faqs"
                onClick={() => setOpen(false)}
                className="hover:text-[#59AC77]"
              >
                FAQs
              </Link>
              <Link
                to="/downloads"
                onClick={() => setOpen(false)}
                className="hover:text-[#59AC77]"
              >
                Downloads
              </Link>
            </div>
          </details>

          <button className="bg-[#59AC77] px-4 py-2 rounded-lg hover:bg-[#4A9B65] transition">
            Contact Us
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
