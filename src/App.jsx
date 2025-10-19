import React, { useState, useRef } from 'react'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import About from './components/About'
import Quote from './components/Quote'

const App = () => {
  const [showWaitlistPopup, setShowWaitlistPopup] = useState(false);
  const aboutRef = useRef(null);

  const handleJoinWaitlistClick = () => {
    setShowWaitlistPopup(true);
  };

  const handleClosePopup = () => {
    setShowWaitlistPopup(false);
  };

  const scrollToAbout = () => {
    aboutRef.current?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  };

  return (
    <main className='relative min-h-screen w-screen overflow-x-hidden'>
      <Navbar onJoinWaitlistClick={handleJoinWaitlistClick} />
      <Hero 
        showWaitlistPopup={showWaitlistPopup} 
        onClosePopup={handleClosePopup}
        onScrollToAbout={scrollToAbout}
      />
      <div ref={aboutRef}>
        <Quote onJoinWaitlistClick={handleJoinWaitlistClick} />
      </div>
      <div ref={aboutRef}>
        <About onJoinWaitlistClick={handleJoinWaitlistClick} />
      </div>
    </main>
  )
}

export default App