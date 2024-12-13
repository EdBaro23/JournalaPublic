import styles from '@/styles/Home.module.css'
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import FeaturesSection from '@/components/FeaturesSection';
import Footer from '@/components/Footer';
import Calendar from '@/components/Calendar/Calendar';

export default function Home() {
  return (
    <div className={styles.container}>
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <Calendar/>
      <Footer />
    </div>
  );
}