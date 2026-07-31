import { About } from "@/components/home/About";
import { Career } from "@/components/home/Career";
import { Hero } from "@/components/home/Hero";
import { Media } from "@/components/home/Media";
import { Photos } from "@/components/home/Photos";
import { Navigation } from "@/components/layout/Navigation";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.page}>
      <Navigation />
      <Hero />
      <About />
      <Career />
      <Photos />
      <Media />
    </main>
  );
}
