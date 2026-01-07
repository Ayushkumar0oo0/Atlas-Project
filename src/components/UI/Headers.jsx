import React, { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { NavLink } from "react-router-dom";

function Headers() {
  const [show, setShow] = useState(false);

  const handleButtonToggle = () => {
    setShow(!show);
  };

  return (
    <header className="w-full fixed top-0 left-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="text-2xl font-bold text-blue-600">
            <NavLink to="/">WorldAtlas</NavLink>
          </div>

          <nav className="hidden md:block">
            <ul className="flex gap-8 text-lg font-medium">
              <li>
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    isActive ? "text-blue-600" : "text-gray-700 hover:text-blue-500"
                  }
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/about"
                  className={({ isActive }) =>
                    isActive ? "text-blue-600" : "text-gray-700 hover:text-blue-500"
                  }
                >
                  About
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/country"
                  className={({ isActive }) =>
                    isActive ? "text-blue-600" : "text-gray-700 hover:text-blue-500"
                  }
                >
                  Country
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/contact"
                  className={({ isActive }) =>
                    isActive ? "text-blue-600" : "text-gray-700 hover:text-blue-500"
                  }
                >
                  Contact
                </NavLink>
              </li>
            </ul>
          </nav>

          <button
            onClick={handleButtonToggle}
            className="md:hidden text-2xl text-gray-700"
          >
            <GiHamburgerMenu />
          </button>
        </div>

        {show && (
          <nav className="md:hidden">
            <ul className="flex flex-col gap-4 py-4 text-lg font-medium">
              <li>
                <NavLink to="/" onClick={() => setShow(false)}>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" onClick={() => setShow(false)}>
                  About
                </NavLink>
              </li>
              <li>
                <NavLink to="/country" onClick={() => setShow(false)}>
                  Country
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" onClick={() => setShow(false)}>
                  Contact
                </NavLink>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}

export default Headers;