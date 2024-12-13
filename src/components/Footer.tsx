// components/Footer.js

import React from 'react';
import styles from '@/styles/Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>Over 1 million top performers and teams trust Motion</p>
      <div className={styles.logos}>
        <img src="/resources/logo1.jpg" alt="Y Combinator" />
        <img src="/resources/logo2.webp" alt="On Deck" />
        <img src="/resources/logo3.jpg" alt="Efficient App" />
      </div>
    </footer>
  );
}