// components/Navbar.js

import React from 'react';
import Link from 'next/link';
import styles from '@/styles/Navbar.module.css';


export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>journal.io</div>
      <ul className={styles.navLinks}>
        <li><a href="#">Features</a></li>
        <li><a href="#">Pricing</a></li>
        <li><a href="#">Contact</a></li>
        <li><a href="#">Careers</a></li>
        <li><Link href="#" className={styles.login}>Log in</Link></li>
        <li><Link href="/signup" className={styles.ctaButton}>Start for free</Link></li>
      </ul>
    </nav>
  );
}

