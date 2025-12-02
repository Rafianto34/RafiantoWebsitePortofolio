"use client";
import React, { useState, useEffect, useTransition } from "react";
import Image from "next/image";
import TabButton from "./TabButton";
import { gsap } from "gsap"; 
import { ScrollTrigger } from "gsap/ScrollTrigger"; 

gsap.registerPlugin(ScrollTrigger); 
const TabData = [
  {
    title: "Skills",
    id: "skills",
    content: (
      <ul>
        <li>
          - Programming Languages: Python, JavaScript, Java, C++, Golang
          <br />
          - Web Development: HTML, CSS, React.js, Next.js
          <br />
          - Mobile Development: Flutter
          <br />
          - Business Analysis
          <br />
          - Game Design
          <br />
          - Content Development
          <br />
          - Graphic Design
        </li>
      </ul>
    ),
  },
  {
    title: "Education",
    id: "education",
    content: (
      <ul>
        <li>Telkom University</li>
      </ul>
    ),
  },
  {
    title: "Experience",
    id: "experience",
    content: (
      <ul>
        <li>
          - Intern at PT. Telkom Indonesia (Business Analyst)
          <br />
          - Intern at SF Group Services Enterprise (AI Social Media Specialist)
            <br />
          - Content Creator at nontonduluyuk
          <br />
          -  Practicum Assistant for Data Structure Academic Year September 2024 and September 2025 
          <br />
          -  Assistant Lecturer Assistant for Data Structure Course Academic Year September 2024  and September 2025
          <br />
          -   Practicum Assistant for computer network Academic Year February 2025 
          <br />
          -   Practicum Assistant for Object-Based Programming Course Academic Year February 2025 and September 2025
          <br />
          -   Lecturer Assistant for Database Course Even Semester Academic Year February 2025
          <br />
        </li>
      </ul>
    ),
  },
];

export const AboutSection = () => {
  const [tab, setTab] = useState("skills");
  const [isPending, startTransition] = useTransition();
  const [currentImage, setCurrentImage] = useState(0);
  const [currentBackgroundImage, setCurrentBackgroundImage] = useState(0);


  const images = ["/images/fotoganteng.png", "/images/fotoganteng1.png", "/images/fotoium.png", "/images/fotomagang.png", "/images/fotongawas.png"]; 
  const backgroundImages = ["/images/fotoganteng.png", "/images/fotoganteng1.png", "/images/fotoium.png", "/images/fotomagang.png", "/images/fotongawas.png"];
  

  const handleTabChange = (id) => {
    startTransition(() => {
      setTab(id);
    });
  };

  const activeTab = TabData.find((t) => t.id === tab);

  
  useEffect(() => {
    gsap.fromTo(
      ".about-me", 
      { opacity: 0, y: 50 }, 
      { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".about-me", start: "top 80%" } }
    );

    gsap.fromTo(
      ".tab-content", 
      { opacity: 0 }, 
      { opacity: 1, duration: 0.8, ease: "power3.out" }
    );

    
    gsap.fromTo(
      ".about-image", 
      { opacity: 0, y: 50 }, 
      { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".about-image", start: "top 80%" } }
    );

    
    gsap.to(".background-images", {
      opacity: 1,
      scale: 0.97, 
      filter: "blur(5px)", 
      duration: 5, 
      ease: "linear",
      repeat: -1,
      yoyo: true, 
      onRepeat: () => {
        setCurrentBackgroundImage((prev) => (prev + 1) % backgroundImages.length);
      },
    });
  }, []);

  
  useEffect(() => {
    gsap.fromTo(
      ".tab-content", 
      { opacity: 0 },
      { opacity: 1, duration: 0.8, ease: "power3.out" }
    );
  }, [tab]);


  const handleImageClick = () => {
    gsap.to(".about-image", {
      x: -500, 
      opacity: 0,
      duration: 0.5, 
      ease: "power3.out",
      onComplete: () => {
        setCurrentImage((prev) => (prev + 1) % images.length); 
        gsap.to(".about-image", { x: 0, opacity: 1, duration: 0.5, ease: "power3.out" }); 
      },
    });
  };

  return (
    <section className="text-white" id="about-me">
      <div className="md:grid md:grid-cols-2 gap-8 items-center py-8 px-4 xl:gap-16 sm:py-16 xl:px-16 relative">
       
        <div className="background-images absolute top-0 left-0 w-full h-full bg-cover bg-no-repeat" style={{ backgroundImage: `url(${images[currentBackgroundImage]})` }}></div>

        
        <div className="about-image-container" onClick={handleImageClick}>
          <Image
            src={images[currentImage]} 
            width={500}
            height={500}
            alt="Profile Image"
            className="about-image rounded-lg transition-all duration-500 ease-in-out" 
          />
        </div>
        <div className="about-me">
          <h2 className="text-4xl font-extrabold text-black mb-4">About Me</h2>
          <p className="text-base   font-semibold text-white- lg:text-lg">
            I am a Bachelor of Informatics student at Telkom University with a
            strong interest in information technology and digital development. I
            consistently stay current with emerging technologies and actively
            develop proficiency in areas such as Python programming and digital
            illustration. With experience in game development, mobile programming,
            web development, and artificial intelligence, I believe I can contribute
            to creating innovative solutions that meet industry needs. My experience
            in the creative field also enriches my perspective, enabling me to solve
            problems in a unique and effective way.
          </p>

        
          <div className="flex flex-row mt-8">
            {TabData.map((tabItem) => (
              <TabButton
                key={tabItem.id}
                selectTab={() => handleTabChange(tabItem.id)}
                active={tab === tabItem.id}
              >
                {tabItem.title}
              </TabButton>
            ))}
          </div>

         
          <div className="mt-8 tab-content">{activeTab?.content}</div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
