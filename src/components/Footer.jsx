import React from 'react';
import { FaFacebook, FaTwitter, FaLinkedin } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-gray-300 py-12 px-6 sm:px-10 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {/* Logo & About */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <img src="Logo.png" alt="QorAI Logo" className="w-36 h-auto" />
          </div>
          <h2 className="text-xl font-semibold text-white mb-3">AI Chatbot Service</h2>
          <p className="text-base leading-relaxed">
            We specialize in creating intelligent chatbot systems tailored to your business needs.
            Our mission is to make communication seamless, fast, and effective with the power of AI.
          </p>
        </div>

        {/* Navigation */}
        <div className="md:ml-24">
          <h3 className="text-white font-semibold text-xl mb-4">Navigation</h3>
          <ul className="space-y-2 text-base">
            <li><a href="#" className="hover:text-white transition">Home</a></li>
            <li><a href="#" className="hover:text-white transition">About Us</a></li>
            <li><a href="#" className="hover:text-white transition">Services</a></li>
            <li><a href="#" className="hover:text-white transition">FAQs</a></li>
          </ul>
        </div>

        {/* Quick Link */}
        <div className="md:ml-14">
          <h3 className="text-white font-semibold text-xl mb-4">Quick Link</h3>
          <ul className="space-y-2 text-base">
            <li><a href="#" className="hover:text-white transition">Pages</a></li>
            <li><a href="#" className="hover:text-white transition">FAQs</a></li>
            <li><a href="#" className="hover:text-white transition">Contact</a></li>
            <li><a href="#" className="hover:text-white transition">Blog</a></li>
          </ul>
        </div>

        {/* Featured */}
        <div>
          <h3 className="text-white font-semibold text-xl mb-4">Featured</h3>
          <ul className="space-y-2 text-base">
            <li><a href="#" className="hover:text-white transition">Product</a></li>
            <li><a href="#" className="hover:text-white transition">Careers</a></li>
            <li><a href="#" className="hover:text-white transition">Services</a></li>
            <li><a href="#" className="hover:text-white transition">Quick Link</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-700 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center text-base text-white gap-3">
        <p className="text-center md:text-left">
          CopyRight 2025 By <span className="text-white font-medium">Enative</span>
        </p>
        <div className="flex flex-wrap justify-center md:justify-end gap-8">
          <a href="#" className="hover:text-white transition">Terms & Services</a>
          <a href="#" className="hover:text-white transition">Privacy Policy</a>
          <a href="#" className="hover:text-white transition">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
