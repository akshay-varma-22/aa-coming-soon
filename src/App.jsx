import React, { useState, useRef } from 'react'
import { Routes, Route } from 'react-router-dom'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import About from './components/About'
import Quote from './components/Quote'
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

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/privacypolicy" element={<PrivacyPolicy />} />
    </Routes>
  )
}

export default App