"use client";
import React from "react";
import Image from "next/image";
import { TypeAnimation } from 'react-type-animation';

const HeroSection = () => {
  return (
    <section className="bg-black text-white min-h-screen flex items-center justify-center">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center px-8 w-full max-w-7xl">


        <div className="col-span-1 lg:col-span-7 space-y-6 lg:space-y-8 flex flex-col items-start justify-center">
          <h1 className="text-white text-4xl lg:text-6xl font-extrabold">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
              Hello, I'm Rafianto
            </span>
            <TypeAnimation
              sequence={[
                'Content Creator',
                1000, 
                'Developer',
                1000,
                'Business Analyst',
                1000
              ]}
              wrapper="span"
              speed={50}
              style={{ fontSize: '2em', display: 'inline-block' }}
              repeat={Infinity}
            />
          </h1>
          <p className="text-lg lg:text-xl">
            Never Stop Learning, Because Life Never Stops Teaching
          </p>
          <div className="flex space-x-4">
         
            <a 
              href="https://wa.me/6282240625848" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-white text-black hover:bg-gray-200"
            >
              Contact Me
            </a>
            
            <a 
              href="/CV/RafiantoTriAushaf CV.pdf" 
              download="RafiantoTriAushaf CV.pdf"
              className="px-6 py-3 rounded-full bg-transparent text-white border border-white hover:bg-gray-800"
            >
              Download CV
            </a>
          </div>
        </div>

        <div className="col-span-1 lg:col-span-5 flex justify-center lg:justify-end mt-6 lg:mt-0">
          <div className="w-[250px] h-[250px] lg:w-[400px] lg:h-[400px] rounded-full overflow-hidden bg-amber-100">
            <Image
              src="/images/hero-image.png" 
              alt="Hero Image"
              width={400}
              height={400}
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
