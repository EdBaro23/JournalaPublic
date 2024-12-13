// components/PlaceholderGrid.tsx
import React from 'react';
import styles from '@/styles/PlaceholderGrid.module.css';

export default function PlaceholderGrid() {
  const placeholders = Array(12).fill(0); // Generate 12 placeholder items

  return (
    <div className={styles.grid}>
      {placeholders.map((_, index) => (
        <div key={index} className={styles.card}>
          <img
            src={`https://via.placeholder.com/150?text=Image+${index + 1}`}
            alt={`Placeholder ${index + 1}`}
            className={styles.image}
          />
          <p className={styles.caption}>Placeholder {index + 1}</p>
        </div>
      ))}
    </div>
  );
}
