import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-[#010a14] to-[#051a2d] text-center text-white">
      <p className="text-[#48c78e] text-sm sm:text-base mb-4 font-medium">
        Oops! Page Not Found
      </p>
      <h1 className="text-3xl sm:text-5xl font-bold mb-4">Error Page</h1>
      <h2 className="text-4xl sm:text-6xl font-extrabold mb-4 text-[#48c78e]">
        404 Not Found
      </h2>
      <p className="text-gray-300 max-w-md mb-8 px-4">
        The page you're looking for might have been removed, renamed, or doesn't exist.
      </p>
      <Link
        to="/"
        className="bg-[#48c78e] text-[#010a14] px-6 py-2 rounded-md font-semibold hover:bg-[#3ea176] transition duration-300"
      >
        Back to Home
      </Link>
    </div>
  );
};

export default NotFound;
