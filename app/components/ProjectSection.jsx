"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { gsap } from "gsap"; 
import { ScrollTrigger } from "gsap/ScrollTrigger"; 

gsap.registerPlugin(ScrollTrigger); 

const ProjectData = [
  {
  title: "HTML Project Website",
  category: "Programming",
  description: "GoHealthy is a health-focused website built using HTML, CSS, and JavaScript. It offers users valuable information on maintaining a healthy lifestyle through articles, tips, and interactive features.",
  image: "/images/GoHealthy.png",
  link: "https://github.com/Rafianto34/TasteCraft_FE-mobile"
  
  },
  {
  title: "Laravel Project Website",
  category: "Programming",
  description: "tastecraft is a culinary website developed using the Laravel framework. It provides users with a rich collection of recipes and cooking tips, all presented in an engaging and user-friendly manner.",
  image: "/images/tastecraft.png",
  link: "https://youtu.be/b2QIrLYguVs"
  },
  {
  title: "Laravel Project App",
  category: "Programming",
  description: "tastecraft is a culinary mobile application developed using the Laravel framework for the backend and React Native for the frontend. It offers users a rich collection of recipes and cooking tips, all presented in an engaging and user-friendly manner.",
  image: "/images/tastecraftmobile.png",
  link: "https://github.com/Rafianto34/TasteCraft_FE-mobile"
  
  },
  {
  title: "Gulamu APP",
  category: "Programming",
  description: "Gulamu APP is a mobile app developed with Flutter, created to help users track their daily sugar intake and promote a healthy lifestyle. Designed for collaboration among mobile developers, UI/UX designers, and business analysts, it offers user-friendly features to monitor sugar consumption, provide useful information, and suggest healthy eating habits.",
  image: "/images/gulamu.png",
  link: "https://www.instagram.com/p/C5sWQxyLtd0/?img_index=1"
  },
  {
  title: "Memorias Oblitus Game Design Project",
  category: "Programming",
  description: "Memorias Oblitus is a procedural rogue-like RPG where players explore floors, defeat enemies, and collect items. The goal is to complete all five floors without dying, defeat bosses, and collect all Scattered Memories for a good ending. Dying resets progress to floor 1. The game includes an equipment system, skill tree, and an evolving story with increasing difficulty. The ending depends on the memories collected.",
  image: "/images/gamedesign.png",
  link: "https://docs.google.com/document/d/1BGYU6gl4DANGjZxWeabwFGSvlA_lkvv5cwXxD4ptrnU/edit?usp=sharing"
  },
  {
  title: "nontonduluyuk Content Creator",
  category: "Creative",
  description: "Nontonduluyuk is a content creation project focused on delivering entertaining videos centered around Japanese anime, manga, Japanese lifestyle, news, and streaming. The project aims to engage a diverse audience by providing valuable and enjoyable content across these genres.",
  image: "/images/nntonduluyuk.png",
  link: "https://www.youtube.com/@nontonduluyuk"
  },
  {
  title: "MV Editor",
  category: "Creative",
  description: "MV editor is a video editing project that specializes in creating visually stunning music videos. Utilizing advanced editing techniques and creative storytelling, the project aims to enhance the musical experience through compelling visuals and seamless transitions.",
  image: "/images/mveditor.png",
  link: "https://youtu.be/EluVSwyqDPw?si=lP1kCt-E8gLjddua"
  },
  {
  title: "Ai Social Media Specialist",
  category: "Creative",
  description: "Ai Social Media Specialist is a project dedicated to optimizing social media presence through the use of artificial intelligence. The project focuses on content creation, audience engagement, and data analysis to enhance brand visibility and reach on various social media platforms.",
  image: "/images/aipromter.png",
  link: "https://drive.google.com/drive/folders/1hRpOsjDy49m8eJ2PiHUmpAt6bFhIBDuU?usp=sharing"
  },
  {
  title: "Dashboard AM Chess Master",
  category: "Programming",
  description: "Dashboard AM Chess Master is a web-based application designed to help chess enthusiasts analyze and improve their game performance. Built with modern web technologies, the dashboard offers features like performance analysis and tracking, providing an interactive platform for users to monitor their progress and enhance their skills.",
  image: "/images/dashboard.png",
  link: "https://dashboardam.streamlit.app/"
  }, {
  title: "AM Award Video Production",
  category: "Creative",
  description: "AM Award Video Production is a project dedicated to creating an engaging video for the AM Award ceremony. The video highlights the achievements of the best players, celebrates their success, and reveals the standout performer based on their exceptional performance, all presented through captivating storytelling and high-quality production.",
  image: "/images/amaward.png",
  link: "https://drive.google.com/file/d/1WVIVYJqTxVXcupm6e9KRYog928-978zO/view?usp=sharing"
  
  },
  ];
const ProjectSection = () => {
  const [filter, setFilter] = useState("All");

  const filteredProjects = ProjectData.filter(
    (project) => filter === "All" || project.category === filter
  );

  useEffect(() => {
    gsap.fromTo(
      ".project-section",
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".project-section",
          start: "top 80%",
        },
      }
    );

    gsap.fromTo(
      ".project-header",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    );

    gsap.fromTo(
      ".filter-button",
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 0.8, ease: "power3.out", stagger: 0.2 }
    );

    gsap.fromTo(
      ".project-item",
      { opacity: 0, y: 50, scale: 1 },
      {
        opacity: 1,
        y: 0,
        scale: 1.05, 
        duration: 1,
        ease: "power3.out",
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".project-item",
          start: "top 80%",
          toggleActions: "play none none none",
        },
      }
    );

    gsap.to(".project-section video", {
      y: 50,
      repeat: -1,
      yoyo: true, 
      duration: 5,
      ease: "sine.inOut",
    });
  }, [filter]);

  const handleMouseEnter = (e) => {
    gsap.to(e.target.closest(".project-item"), { 
      scale: 1.05, 
      duration: 0.3, 
      ease: "ease.out" 
    });
  };

  const handleMouseLeave = (e) => {
    gsap.to(e.target.closest(".project-item"), { 
      scale: 1, 
      duration: 0.3, 
      ease: "ease.out" 
    });
  };

  return (
    <section id="projects" className="py-16 bg-black text-white project-section">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="absolute top-0 left-0 w-full h-full z-[-1]">
          <video
            autoPlay
            loop
            className="w-full h-full object-cover"
            controls
          >
            <source src="/videos/background.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="text-center mb-8 project-header">
          <h2 className="text-4xl font-extrabold text-white">My Projects</h2>
          <p className="mt-2 text-lg font-semibold text-white">
            Explore the projects I've worked on across different fields.
          </p>
        </div>

        <div className="flex justify-center space-x-6 mb-8">
          <button
            onClick={() => setFilter("All")}
            className={`filter-button ${
              filter === "All"
                ? "bg-gradient-to-r from-purple-600 to-blue-600"
                : "bg-gray-800"
            } text-white text-lg px-6 py-3 rounded-full transform transition-all duration-300 hover:scale-105`}
          >
            All
          </button>
          <button
            onClick={() => setFilter("Programming")}
            className={`filter-button ${
              filter === "Programming"
                ? "bg-gradient-to-r from-purple-400 to-purple-500"
                : "bg-gray-800"
            } text-white text-lg px-6 py-3 rounded-full transform transition-all duration-300 hover:scale-105`}
          >
            Programming
          </button>
          <button
            onClick={() => setFilter("Creative")}
            className={`filter-button ${
              filter === "Creative"
                ? "bg-gradient-to-r from-blue-500 to-indigo-600" 
                : "bg-gray-800"
            } text-white text-lg px-6 py-3 rounded-full transform transition-all duration-300 hover:scale-105`}
          >
            Creative
          </button>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {filteredProjects.map((project, index) => (
            <a
              key={index}
              href={project.link || "#"}
              target={project.link ? "_blank" : "_self"} 
              rel="noopener noreferrer"
              className={`bg-black bg-opacity-60 rounded-lg overflow-hidden shadow-lg hover:scale-105 transform transition-all duration-300 project-item ${
                project.link ? "linked" : ""
              }`} 
            >
              <Image
                src={project.image}
                alt={project.title}
                width={500}
                height={300}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <p className="text-sm text-gray-400">{project.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;
