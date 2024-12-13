// components/featuresSection.js
"use client"
import React, { useState, useEffect } from 'react';
import styles from '@/styles/FeaturesSection.module.css';


export default function Features() {
  const [fadeIn, setFadeIn] = useState(false);


  // Trigger the fade-in effect when the component mounts
  useEffect(() => {
    const timer = setTimeout(() => setFadeIn(true), 800); // Delay to ensure smooth effect
    return () => clearTimeout(timer); // Cleanup on unmount
  }, []);

  return (
    <section className={`${styles.featuredSection} ${fadeIn ? styles.fadeIn : ''}`}>
      <h2>Automatically plan your day based on your tasks and priorities</h2>
      <img src="resources/logo1.jpg" alt="Calendar feature" />
    </section>
  );
}