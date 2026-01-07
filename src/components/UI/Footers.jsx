import React from 'react';
import { NavLink } from 'react-router-dom';
import { IoCallSharp } from "react-icons/io5";
import { MdPlace } from "react-icons/md";
import { TbMailPlus } from "react-icons/tb";
import footerContact from "../../api/footerApi.json";

function Footers() {
  const footerIcon = {
    MdPlace: <MdPlace className="w-8 h-8" />,
    IoCallSharp: <IoCallSharp className="w-8 h-8" />,
    TbMailPlus: <TbMailPlus className="w-8 h-8" />,
  };

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
        {footerContact.map((curData, index) => {
          const { icon, title, details } = curData;
          return (
            <div className="flex flex-col items-center justify-center text-center space-y-3" key={index}>
              <div className="text-blue-500">
                {footerIcon[icon]}
              </div>
              <div>
                <p className="text-lg font-semibold mb-1">{title}</p>
                <p className="text-gray-400 text-sm">{details}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-gray-700 pt-6">
        <div className="container mx-auto px-4 flex justify-center items-center">
          <div className="text-center">
            <p className="text-sm text-gray-500">
              Copyright &copy; 2025, All Right Reserved
              <NavLink
                to="https://www.linkedin.com/in/ayushkumar91232/"
                target="_blank"
                className="text-blue-500 hover:text-blue-400 font-medium transition-colors duration-300 ml-1"
              >
                Ayush Kumar
              </NavLink>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footers;