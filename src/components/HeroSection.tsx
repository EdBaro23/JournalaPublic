"use client"
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from '@/styles/HeroSection.module.css';

const fonts = [
  "'Courier New', serif",
  "Roboto, sans-serif",
  "Franklin Gothic, serif",
  "'Garamond', Times, serif",
  "'Montserrat', sans-serif",
];

const max_loop = 21

export default function Hero() {
  const [fadeIn, setFadeIn] = useState(false);


  // Trigger the fade-in effect when the component mounts
  useEffect(() => {
    const timer = setTimeout(() => setFadeIn(true), 100); // Delay to ensure smooth effect
    return () => clearTimeout(timer); // Cleanup on unmount
  }, []);

  const [currentFont, setCurrentFont] = useState(fonts[0]);
  const [iteration, setIteration] = useState(0); // Tracks the number of iterations
  const [intervalTime, setIntervalTime] = useState(50); // Initial interval time (1 second)

  useEffect(() => {
    if (iteration >= max_loop) return; // Stop after 20 iterations

    const interval = setInterval(() => {
      setIteration((prevIteration) => prevIteration + 1); // Increment iteration

      setCurrentFont((prevFont) => {
        const currentIndex = fonts.indexOf(prevFont);
        const nextIndex = (currentIndex + 1) % fonts.length; // Cycle through fonts
        return fonts[nextIndex];
      });

      setIntervalTime((prevTime) => prevTime * 1.1); // Increase interval time by 20%
    }, intervalTime);

    return () => clearInterval(interval); // Cleanup interval on unmount or update
  }, [intervalTime, iteration]);

  return (
    <header className={`${styles.hero} ${fadeIn ? styles.fadeIn : ''}`}>
      <div className={styles.heroText}>
        <h1 style={{ fontFamily: currentFont }}>Wish you had kept a diary?</h1>
        <p>We&apos;ve got you covered</p>
        <Link href="/browse" className={styles.ctaButton}>
          Create Account
        </Link>
      </div>
    </header>
  );
}
