import React, { useState, useEffect } from 'react';
import { motion as Motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import About from "./components/About";
import { SocialMedia } from './components/SocialMedia';
import Experience from "./components/Experience.jsx";
import ExperienceTimeline from "./components/ExperienceTimeline.jsx";

import { Contect } from './components/Contect';
import { Footer } from './components/Footer';
import { Projects } from './components/Projects';
import SplashCursor from './components/SplashCursor';
import './App.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <>
      <SplashCursor
        DENSITY_DISSIPATION={3.5}
        VELOCITY_DISSIPATION={2}
        PRESSURE={0.1}
        CURL={3}
        SPLAT_RADIUS={0.2}
        SPLAT_FORCE={6000}
        COLOR_UPDATE_SPEED={10}
        SHADING
        RAINBOW_MODE={true}
      />
      <div className="relative z-10">
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        <About darkMode={darkMode} />
        <SocialMedia darkMode={darkMode} />

        {/* Skills with animation */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: window.innerWidth < 768 ? 0.1 : 0.3 }}
          variants={sectionVariants}
        >
          <Experience darkMode={darkMode} />
        </Motion.div>

        <ExperienceTimeline />

        <Projects darkMode={darkMode} />


        {/* Contact with animation */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          variants={sectionVariants}
        >
          <Contect darkMode={darkMode} />
        </Motion.div>

        <Footer darkMode={darkMode} />
      </div>
    </>
  );
}

export default App;
