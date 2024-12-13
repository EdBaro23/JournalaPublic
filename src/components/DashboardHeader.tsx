// components/DashboardHeader.tsx
import React from 'react';
import styles from '@/styles/DashboardHeader.module.css';

interface DashboardHeaderProps {
  userName: string;
}

export default function DashboardHeader({ userName }: DashboardHeaderProps) {
  return (
    <div className={styles.header}>
      <h1 className={styles.greeting}>Welcome, <span className={styles.userName}>{userName}</span>!</h1>
      <p className={styles.subheading}>Here&apos;s your personalized dashboard.</p>
    </div>
  );
}
