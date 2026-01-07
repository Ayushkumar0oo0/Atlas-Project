import React from "react";
import { FaLongArrowAltRight } from "react-icons/fa";
import { NavLink } from "react-router-dom";

function HeroSection() {
  return (
    <main className="bg-gray-900 text-white min-h-[80vh] flex items-center">
      <div className="container mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col items-start space-y-6 order-2 md:order-1">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
            Explore the World, <br />
            <span className="text-blue-500">One Country</span> at a Time.
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-lg leading-relaxed">
            Discover the history, culture, and beauty of every nation. Sort,
            search, and filter through countries to find the details you need.
          </p>
          <NavLink to={"/country"}>
          <button className="flex items-center gap-3 px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white text-lg font-semibold rounded-full shadow-lg transition-all duration-300 transform hover:scale-105">
            Start Exploring <FaLongArrowAltRight />
          </button>
          </NavLink>
        </div>
        
        <div className="w-full flex justify-center md:justify-end order-1 md:order-2">
          <img
            src="https://images.pexels.com/photos/335394/pexels-photo-335394.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260"
            alt="world is beauty"
            className="w-full max-w-md md:max-w-lg h-auto object-cover drop-shadow-2xl animate-pulse-slow"
          />
        </div>
      </div>
    </main>
  );
}

export default HeroSection;