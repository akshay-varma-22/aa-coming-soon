import React, { useState, useRef } from 'react'
<<<<<<< HEAD
import { Routes, Route } from 'react-router-dom'
=======
>>>>>>> 9c0bee4a49ee0cefaf73b394e7a926ca915efc8d
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import About from './components/About'
import Quote from './components/Quote'
<<<<<<< HEAD
import PrivacyPolicy from './components/PrivacyPolicy'

const HomePage = () => {
  const [showWaitlistPopup, setShowWaitlistPopup] = useState(false)
  const aboutRef = useRef(null)

  const handleJoinWaitlistClick = () => {
    setShowWaitlistPopup(true)
  }

  const handleClosePopup = () => {
    setShowWaitlistPopup(false)
  }

  const scrollToAbout = () => {
    aboutRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
  }
=======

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
>>>>>>> 9c0bee4a49ee0cefaf73b394e7a926ca915efc8d

  return (
    <main className='relative min-h-screen w-screen overflow-x-hidden'>
      <Navbar onJoinWaitlistClick={handleJoinWaitlistClick} />
<<<<<<< HEAD
      <Hero
        showWaitlistPopup={showWaitlistPopup}
=======
      <Hero 
        showWaitlistPopup={showWaitlistPopup} 
>>>>>>> 9c0bee4a49ee0cefaf73b394e7a926ca915efc8d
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

<<<<<<< HEAD
const App = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/privacypolicy" element={<PrivacyPolicy />} />
    </Routes>
  )
}

=======
>>>>>>> 9c0bee4a49ee0cefaf73b394e7a926ca915efc8d
export default App