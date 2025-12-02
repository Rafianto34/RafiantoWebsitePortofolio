"use client";
import React from "react";
import { Link as ScrollLink } from "react-scroll"; 

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#121212] bg-opacity-90 backdrop-blur-md">
      <div className="flex flex-wrap items-center justify-between mx-auto p-8 bg-black">
        <ScrollLink
          to="home"
          smooth={true}
          duration={500}
          className="text-5xl text-white font-semibold cursor-pointer"
        >
          Welcome to My Website
        </ScrollLink>
        <div className="flex space-x-4 ml-7">
         
          <ScrollLink
            to="about-me"
            smooth={true}
            duration={500}
            className="text-white hover:text-gray-400 cursor-pointer"
          >
            About
          </ScrollLink>

          
          <ScrollLink
            to="projects"
            smooth={true}
            duration={500}
            className="text-white hover:text-gray-400 cursor-pointer"
          >
            Projects
          </ScrollLink>

          <ScrollLink
            to="contact"
            smooth={true}
            duration={500}
            className="text-white hover:text-gray-400 cursor-pointer"
          >
            Contact
          </ScrollLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
