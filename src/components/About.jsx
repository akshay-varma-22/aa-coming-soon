/* eslint-disable no-irregular-whitespace */
import React, { useState, useEffect } from 'react'

const About = ({ onJoinWaitlistClick }) => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const aboutSection = document.getElementById('about')
      if (aboutSection) {
        const rect = aboutSection.getBoundingClientRect()
        // Trigger animation when about section enters the viewport
        if (rect.top < window.innerHeight * 0.8) {
          setIsVisible(true)
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    // Check on mount in case the section is already in view
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <section id="about" className="relative bg-ece9de min-h-screen flex items-center justify-center overflow-hidden py-24 lg:pb-[250px]">
      {/* Background Pattern or Elements (optional) */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 bg-black rounded-full"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-black rounded-full"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-black rounded-full"></div>
        <div className="absolute bottom-40 right-10 w-12 h-12 bg-black rounded-full"></div>
      </div>

      {/* Main Content */}
      <div className={`relative z-10 w-full max-w-4xl mx-auto px-6 transition-all duration-1000 ease-out transform ${
        isVisible 
          ? 'translate-y-0 opacity-100' 
          : '-translate-y-20 opacity-0'
      }`}>
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-kugile text-black mb-4">
            About Us
          </h2>
          <div className="w-24 h-1 bg-[#016367] mx-auto"></div>
        </div>

        {/* Why We Build ART & ARTIST */}
        <div className="mb-16">
          <h3 className="text-2xl lg:text-4xl font-wasted-vindey text-[#016367] mb-6">
            Why I Built Art & Artist
          </h3>
          <div className="space-y-4 text-black">
            <p className="text-lg lg:text-xl font-Georgia leading-relaxed opacity-90">
              Art has always been more than just expression - it’s a language that connects souls. But somewhere along the way, I noticed that many talented artists struggled to find their space in the world - not because they lacked skill or passion, but because they lacked connection.
            </p>
            <p className="text-lg lg:text-xl font-Georgia  leading-relaxed opacity-90">
              I met painters who couldn’t find galleries, filmmakers who couldn’t find crews, actors who didn’t know where to start, and countless creators who felt unseen. That’s when I realized - talent needs a home, not just a platform.
            </p>
            <p className="text-lg lg:text-xl font-Georgia  leading-relaxed opacity-90">
              So I built Art & Artist - a place where creativity meets opportunity. A community where artists can be discovered, collaborate, and grow together.
            </p>
            <p className="text-lg lg:text-xl font-Georgia  leading-relaxed opacity-90">
              This platform is my way of giving back to the art world - to create a digital ecosystem where every artist, from any corner of India or the world, can share their story, find their tribe, and turn their passion into purpose.
            </p>
            <p className="text-lg lg:text-xl font-Georgia  leading-relaxed opacity-90">
              Because art deserves more than applause - it deserves connection, recognition, and love.
            </p>
          </div>
        </div>

        {/* The Problem */}
        <div className="mb-16">
          <h3 className="text-2xl lg:text-4xl font-wasted-vindey text-[#016367] mb-6">
            The Problem
          </h3>
          <div className="space-y-4 text-black">
            <p className="text-lg lg:text-xl font-Georgia leading-relaxed opacity-90">
              Every artist carries a story, a dream, and a spark that deserves to be seen.
            </p>
            <p className="text-lg lg:text-xl font-Georgia  leading-relaxed opacity-90">
              But too often, that spark fades in silence.
            </p>
            <p className="text-lg lg:text-xl font-Georgia  leading-relaxed opacity-90">
              Many artists - painters, filmmakers, actors, designers, and musicians - struggle to find the right people, the right projects, or even the right space to express their art.
            </p>
            <p className="text-lg lg:text-xl font-Georgia  leading-relaxed opacity-90">
              I saw this everywhere: talented individuals with incredible potential, but no platform that truly understood them.
            </p>
            <p className="text-lg lg:text-xl font-Georgia  leading-relaxed opacity-90">
              Not just a lack of visibility - a lack of connection.
            </p>
          </div>
        </div>

        {/* The Vision */}
        <div className="mb-16">
          <h3 className="text-2xl lg:text-4xl font-wasted-vindey text-[#016367] mb-6">
            The Vision
          </h3>
          <div className="space-y-4 text-black">
            <p className="text-lg lg:text-xl font-Georgia  leading-relaxed opacity-90">
              That's when I decided to build Art & Artist - a home for creativity.
            </p>
            <p className="text-lg lg:text-xl font-Georgia  leading-relaxed opacity-90">
              A place where art isn't lost in the noise, but celebrated.
            </p>
            <p className="text-lg lg:text-xl font-Georgia  leading-relaxed opacity-90">
              A place where every creator, no matter where they come from, can connect, collaborate, and grow.
            </p>
            <p className="text-lg lg:text-xl font-Georgia  leading-relaxed opacity-90">
              Art & Artist is more than just a platform - it's a movement to bring together the creative community under one roof.
            </p>
            <p className="text-lg lg:text-xl font-Georgia  leading-relaxed opacity-90">
              It's where portfolios become stories, projects become collaborations, and connections become lifelong partnerships.
            </p>
          </div>
        </div>

        {/* The Journey */}
        <div className="mb-16">
          <h3 className="text-2xl lg:text-4xl font-wasted-vindey text-[#016367] mb-6">
            The Journey
          </h3>
          <div className="space-y-4 text-black">
            <p className="text-lg lg:text-xl font-Georgia  leading-relaxed opacity-90">
              Art & Artist was born from a simple belief:
            </p>
            <p className="text-lg lg:text-xl font-Georgia  leading-relaxed opacity-90 italic">
              that art deserves more than applause - it deserves recognition, opportunity, and love.
            </p>
            <p className="text-lg lg:text-xl font-Georgia  leading-relaxed opacity-90">
              Through this platform, I wanted to give artists the space to showcase their work, find like-minded people, and build meaningful careers.
            </p>
            <p className="text-lg lg:text-xl font-Georgia  leading-relaxed opacity-90">
              What started as an idea has now grown into a vision - to make the art world more open, inclusive, and connected.
            </p>
            <p className="text-lg lg:text-xl font-Georgia  leading-relaxed opacity-90">
              Because when artists come together, something magical happens.
            </p>
            <p className="text-lg lg:text-xl font-Georgia  leading-relaxed opacity-90">
              And that magic is what Art & Artist is all about.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12 pt-8 border-t border-gray-700">
          <button 
            onClick={onJoinWaitlistClick}
            className="bg-[#F2FF99] text-black px-8 py-3 font-Georgia  font-medium text-lg hover:bg-black hover:text-white hover:scale-105 transition-all duration-300 rounded-md"
          >
            Join Our Community
          </button>
        </div>
      </div>
    </section>
  )
}

export default About