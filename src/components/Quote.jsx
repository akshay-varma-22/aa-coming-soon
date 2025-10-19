/* eslint-disable no-unused-vars */
import React from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const Quote = () => {
  const { scrollYProgress } = useScroll();
  
  // Div 1: Right to left (starting from right: 1000px to 0px)
  const x1 = useTransform(scrollYProgress, [0, 0.2], [1000, 0]);
  
  // Div 2: Left to right (starting from left: -1000px to 0px)
  const x2 = useTransform(scrollYProgress, [0.1, 0.3], [-1000, 0]);
  
  // Div 3: Right to left (starting from right: 1000px to 0px)
  const x3 = useTransform(scrollYProgress, [0.2, 0.4], [1000, 0]);

  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col overflow-hidden bg-#ece9de"
    >
      <motion.div 
        className="relative h-[50vh] bg-black clip-top flex items-center justify-center text-white text-5xl font-kugile"
        style={{
          color: 'white',
          zIndex: 1,
          margin: 0,
          whiteSpace: 'nowrap',
          marginTop: 'auto',
          transition: 'all 2s cubic-bezier(0.165, 0.84, 0.44, 1)'
        }}
      >
        <motion.p
          style={{ x: x1 }}
        >
          Display
        </motion.p>
      </motion.div>
      
      <motion.div 
        className="relative h-[18vh] clip-top flex items-center justify-center text-black text-5xl font-kugile"
        style={{
          color: 'black',
          zIndex: 1,
          margin: 0,
          whiteSpace: 'nowrap',
          marginTop: 'auto',
          transition: 'all 2s cubic-bezier(0.165, 0.84, 0.44, 1)'
        }}
      >
        <motion.p
          style={{ x: x2 }}
        >
          The
        </motion.p>
      </motion.div>
      
      <motion.div 
        className="relative h-[50vh] bg-black clip-top flex items-center justify-center text-white text-5xl font-kugile"
        style={{
          color: 'white',
          zIndex: 1,
          margin: 0,
          whiteSpace: 'nowrap',
          marginTop: 'auto',
          transition: 'all 2s cubic-bezier(0.165, 0.84, 0.44, 1)'
        }}
      >
        <motion.p
          style={{ x: x3 }}
        >
          Arts
        </motion.p>
      </motion.div>

      <style jsx>{`
        .clip-top {
          clip-path: polygon(0 30%, 100% 0, 100% 100%, 0 70%);
        }
        .clip-middle {
          clip-path: polygon(0 20%, 100% 0, 100% 80%, 0 100%);
        }
        .clip-bottom {
          clip-path: polygon(0 30%, 100% 0, 100% 100%, 0 70%);
        }
      `}</style>
    </section>
  )
}

export default Quote