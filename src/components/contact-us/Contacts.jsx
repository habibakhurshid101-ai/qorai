import React from "react";
import { motion } from "framer-motion";
import { FaPhoneAlt, FaEnvelope, FaGlobe } from "react-icons/fa";

const Contacts = () => {
  return (
    <section className="bg-[#0A0F1E] text-white py-20 px-6 sm:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-[#59AC77] font-medium mb-3"
          >
            Contact Us
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl font-bold"
          >
            Get In <span className="text-[#59AC77]">Touch</span>
          </motion.h2>
        </div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-16"
        >
          <div className="bg-[#0D1726] p-8 rounded-2xl text-center border border-neutral-700 hover:border-[#59AC77]/60 transition-all duration-300">
            <FaPhoneAlt className="text-[#59AC77] text-3xl mx-auto mb-3" />
            <h3 className="text-xl font-semibold mb-2">Phone</h3>
            <p className="text-gray-400">+1 (234) 567 890</p>
          </div>

          <div className="bg-[#0D1726] p-8 rounded-2xl text-center border border-neutral-700 hover:border-[#59AC77]/60 transition-all duration-300">
            <FaEnvelope className="text-[#59AC77] text-3xl mx-auto mb-3" />
            <h3 className="text-xl font-semibold mb-2">Email</h3>
            <p className="text-gray-400">example@mail.com</p>
          </div>

          <div className="bg-[#0D1726] p-8 rounded-2xl text-center border border-neutral-700 hover:border-[#59AC77]/60 transition-all duration-300">
            <FaGlobe className="text-[#59AC77] text-3xl mx-auto mb-3" />
            <h3 className="text-xl font-semibold mb-2">Website</h3>
            <p className="text-gray-400">www.site123.com</p>
          </div>
        </motion.div>

        {/* Contact Form + Image + Map */}
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="bg-[#0D1726] p-8 rounded-2xl border border-neutral-700 shadow-lg"
          >
            <h3 className="text-2xl font-semibold mb-6">Your Details</h3>

            <div className="grid sm:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm mb-2">First Name*</label>
                <input
                  type="text"
                  placeholder="Enter your first name"
                  className="w-full bg-[#0A0F1E] border border-neutral-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#59AC77] placeholder-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm mb-2">Last Name*</label>
                <input
                  type="text"
                  placeholder="Enter your last name"
                  className="w-full bg-[#0A0F1E] border border-neutral-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#59AC77] placeholder-gray-500"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm mb-2">Email Address*</label>
              <input
                type="email"
                placeholder="example@email.com"
                className="w-full bg-[#0A0F1E] border border-neutral-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#59AC77] placeholder-gray-500"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm mb-2">Subject*</label>
              <input
                type="text"
                placeholder="How can we help you?"
                className="w-full bg-[#0A0F1E] border border-neutral-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#59AC77] placeholder-gray-500"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm mb-2">Comments / Questions*</label>
              <textarea
                rows="4"
                placeholder="Your message..."
                className="w-full bg-[#0A0F1E] border border-neutral-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#59AC77] placeholder-gray-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-[#59AC77] hover:bg-[#4f9b6b] text-[#0A0F1E] font-semibold py-3 rounded-lg transition-all duration-300"
            >
              Send Message
            </button>
          </motion.form>

          {/* Right Side: Image + Map */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <img
              src="img-6.jpg"
              alt="Contact"
              className="rounded-2xl shadow-lg object-cover w-full h-[380px]"
            />

            <iframe
              title="map"
              src="https://www.google.com/maps?q=London&output=embed"
              className="w-full h-[300px] rounded-2xl border-0"
              loading="lazy"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contacts;