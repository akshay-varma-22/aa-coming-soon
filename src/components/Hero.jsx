import React, { useState, useEffect } from 'react'
import { motion } from "framer-motion"

const images = [
  { src: "/images/IMG_0083.JPG", className: "top-[5%] left-[35%] w-36 h-[190px] animate-float" },
  { src: "/images/IMG_0082.JPG", className: "top-[15%] left-[30%] w-32 h-32 animate-float-slow" },
  { src: "/public/images/cb8c0a0b-7172-4841-9ce8-6792c1c44802.jpeg", className: "top-[15%] right-[25%] w-40 h-40 animate-float-reverse" },
  { src: "/public/images/4e38db82-bdb1-46bd-ad21-127e0802fa09.jpeg", className: "top-[55%] right-[10%] w-32 h-32 animate-float-slow" },
  { src: "/images/IMG_0089.JPG", className: "bottom-[48%] left-[-2%] w-32 h-30 animate-float-slow" },
  { src: "/images/99bf32b8-2cfc-45ab-a944-74cfa631892e.jpeg", className: "bottom-[25%] left-[5%] w-36 h-30 animate-float-slow" },
  { src: "/images/IMG_0087.JPG", className: "bottom-[19%] right-[3%] w-32 h-32 animate-float" },
  { src: "/images/IMG_0110.JPG", className: "bottom-[15%] right-[53%] w-48 h-36 animate-float-reverse" },
  { src: "/images/IMG_0091.JPG", className: "top-[30%] right-[-2%] w-32 h-30 animate-float-slow" },
  { src: "/public/images/Raja Ravi Varma Kadambari Rolled Canvas ReprintΓÇª.jpeg", className: "top-[8%] left-[5%] w-[200px] h-[150px] animate-float" },
  { src: "/images/IMG_0096.JPG", className: "bottom-[-5%] left-[15%] w-[180px] h-[190px] animate-float-slow" },
  { src: "/images/IMG_0100.JPG", className: "top-[25%] left-[50%] w-28 h-28 animate-float-reverse" },
  { src: "/images/IMG_0099.JPG", className: "bottom-[5%] right-[25%] w-[190px] h-[150px] animate-float" },
  { src: "/public/images/IMG_0101.JPG", className: "top-[5%] right-[10%] w-[135px] h-[115px] animate-float-slow" },
];

// ⚙️ Replace this with your own deployed Google Apps Script Web App URL
const WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbxdz4EjfSeiKafL0zhVAWNWvn87gcsh7okCVuQQRvZx0vCJFlpBInAjnNCtoe7_nzL3/exec';

const Hero = ({ showWaitlistPopup, onClosePopup, onScrollToAbout }) => {
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    preferredDevice: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);
  const [showScrollIndicator, setShowScrollIndicator] = useState(true);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);

    const handleScroll = () => {
      setShowScrollIndicator(window.scrollY <= 50);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    let timer;
    if (showSuccess) {
      timer = setTimeout(() => {
        handleClosePopup();
      }, 2000);
    }
    return () => clearTimeout(timer);
  }, [showSuccess]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // ✅ Step 4 — Send form data to Google Sheets via Apps Script
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.preferredDevice) {
      alert('Please fill all fields.');
      return;
    }

    try {
      await fetch(WEB_APP_URL, {
        method: 'POST',
        mode: 'no-cors', // prevents CORS errors (response can’t be read, but data is sent)
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      console.log('Form sent to Google Sheets:', formData);
      setShowSuccess(true);
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('There was an error submitting the form.');
    }
  };

  const handleClosePopup = () => {
    setFormData({ name: '', email: '', preferredDevice: '' });
    setShowSuccess(false);
    onClosePopup();
  };

  const closePopup = () => handleClosePopup();

  return (
    <main className="relative flex flex-col items-center justify-center h-screen bg-[#ece9de] overflow-hidden text-center px-4 cursor-none">
      
      {/* Red Dot Cursor */}
      <div 
        className={`fixed w-3 h-3 bg-red-500 rounded-full transform -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[9999] transition-opacity duration-200 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ left: cursorPosition.x, top: cursorPosition.y }}
      />

      {/* Floating Images */}
      {images.map((img, idx) => (
        <motion.img
          key={idx}
          initial={{ y:25, opacity:0}}
          animate={{ y:0, opacity:1}}
          transition={{ duration:1, ease:"easeInOut"}}
          src={img.src}
          alt=""
          className={`absolute rounded-lg object-cover shadow-md ${img.className}`}
        />
      ))}

      {/* Main Text */}
      <motion.h1 
        initial={{ y:25, opacity:0}}
        animate={{ y:0, opacity:1}}
        transition={{ duration:1, ease:"easeInOut"}}
        className="text-5xl lg:text-[90px] font-kugile mb-6 mx-6 lg:mx-[250px] z-10">
        Art meets Opportunity
      </motion.h1>
      
      <motion.h2 
        className="text-4xl lg:text-[50px] font-semibold font-kugile mt-6 z-10"
        initial={{ y:25, opacity:0}}
        animate={{ y:0, opacity:1}}
        transition={{ duration:1, ease:"easeInOut"}}>
        Coming Soon...
      </motion.h2>

      {/* Scroll Down Indicator */}
      {showScrollIndicator && (
        <button
          onClick={onScrollToAbout}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-gray-600 hover:text-black transition-all duration-300 z-20 cursor-none group"
        >
          <span className="font-courier-regular text-sm mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Discover More
          </span>
          <div className="animate-bounce">
            <svg 
              className="w-6 h-6 transform group-hover:scale-110 transition-transform duration-300" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </button>
      )}

      {/* Waitlist Popup */}
      {showWaitlistPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 cursor-none">
          <div 
            className="bg-white rounded-lg p-6 w-full max-w-md relative cursor-none"
          >
            
            {!showSuccess && (
              <button
                onClick={closePopup}
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-2xl cursor-none"
              >
                ×
              </button>
            )}
            
            {showSuccess ? (
              <div className="text-center py-8 cursor-none">
                <h3 className="text-2xl font-kugile mb-4 text-gray-800">
                  Thanks for showing interest!
                </h3>
                <p className="text-gray-600">
                  We'll be in touch soon.
                </p>
                <button
                  onClick={handleClosePopup}
                  className="mt-6 bg-[#F2FF99] text-black py-2 px-6 font-courier-regular font-medium hover:bg-black hover:text-white transition-all duration-300 rounded-md cursor-none"
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-wasted-vindey mb-6 text-gray-800">
                  ART & ARTIST
                </h3>
                
                <form onSubmit={handleSubmit} className="space-y-4 cursor-none">
                  <div>
                    <label htmlFor="name" className="block text-left text-sm font-medium text-gray-700 mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#F2FF99] focus:border-transparent"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-left text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#F2FF99] focus:border-transparent"
                      placeholder="Enter your email"
                    />
                  </div>

                  <div>
                    <label className="block text-left text-sm font-medium text-gray-700 mb-2">
                      Preferred Device
                    </label>
                    <div className="flex space-x-4">
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="preferredDevice"
                          value="android"
                          checked={formData.preferredDevice === 'android'}
                          onChange={handleInputChange}
                          required
                          className="mr-2"
                        />
                        Android
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="preferredDevice"
                          value="ios"
                          checked={formData.preferredDevice === 'ios'}
                          onChange={handleInputChange}
                          required
                          className="mr-2"
                        />
                        iOS
                      </label>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#F2FF99] text-black py-3 px-4 font-courier-regular font-medium hover:bg-black hover:text-white transition-all duration-300 rounded-md"
                  >
                    SUBMIT
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  )
}

export default Hero
