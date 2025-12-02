"use client";
import React, { useState, useEffect } from "react";
import { init, send } from "emailjs-com";  
import { gsap } from "gsap"; 
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger); 


const ContactSection = () => {
  const [formData, setFormData] = useState({
    email: "",
    subject: "",
    message: "",
  });
  const [isSending, setIsSending] = useState(false);
  const [isClient, setIsClient] = useState(false); 

 
  useEffect(() => {
    setIsClient(true);
    init("EpKgc16r0CqRYo3ZD"); 

    
    gsap.fromTo(
      ".contact-header",
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-header",
          start: "top 80%",
        },
      }
    );

    
    gsap.fromTo(
      ".contact-form input, .contact-form textarea",
      { opacity: 0, x: -50 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.3,
        scrollTrigger: {
          trigger: ".contact-form",
          start: "top 80%",
        },
      }
    );

    
    gsap.fromTo(
      ".contact-form button",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-form button",
          start: "top 80%",
        },
      }
    );
  }, []); 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);

    
    send("service_4ou67jv", "template_2v0aspo", formData) 
      .then((response) => {
        alert("Message sent successfully!");
        setFormData({ email: "", subject: "", message: "" });
        setIsSending(false);
      })
      .catch((error) => {
        alert("Failed to send message.");
        setIsSending(false);
      });
  };

  
  if (!isClient) {
    return null;
  }

  return (
    <section id="contact" className="bg-black text-white py-16 contact-section">
      <div className="max-w-screen-xl mx-auto px-4 flex flex-col md:flex-row items-center">
       
        <div className="space-y-6 max-w-xl mx-auto contact-form w-full md:w-1/2">
         
          <div className="text-center mb-8 contact-header">
            <h2 className="text-4xl font-semibold">Let's Connect</h2>
            <p className="mt-4 text-lg text-gray-400">
              I'm currently looking for new opportunities, my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
          </div>
        
          <form onSubmit={handleSubmit}>
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-400">
                Your email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="mt-2 w-full p-3 bg-gray-800 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-purple-600"
              />
            </div>

           
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-400">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="mt-2 w-full p-3 bg-gray-800 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-purple-600"
              />
            </div>

          
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-400">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="4"
                className="mt-2 w-full p-3 bg-gray-800 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-purple-600"
              ></textarea>
            </div>

           
            <div className="flex justify-center">
              <button
                type="submit"
                disabled={isSending}
                className="w-full py-3 mt-4 bg-purple-600 text-white text-lg rounded-md hover:bg-purple-700 transition-all"
              >
                {isSending ? "Sending..." : "Send message"}
              </button>
            </div>
          </form>
        </div>

       
        <div className="mt-8 md:mt-0 md:ml-12 flex flex-col items-center md:items-start">
          <h3 className="text-lg font-medium text-gray-400 mb-4">You can also connect with me on:</h3>
          <div className="flex space-x-4">
            <a href="https://github.com/Rafianto34" target="_blank" rel="noopener noreferrer">
              <img src="/images/githubicon.svg" alt="GitHub Icon" width={30} height={30} />
            </a>
            <a href="https://www.linkedin.com/in/rafiantotriaushaf/" target="_blank" rel="noopener noreferrer">
              <img src="/images/linkedinicon.svg" alt="LinkedIn Icon" width={30} height={30} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
