import { About } from "@/components/home/About";
import { Career } from "@/components/home/Career";
import { Hero } from "@/components/home/Hero";
import { Manifesto } from "@/components/home/Manifesto";
import { Navigation } from "@/components/layout/Navigation";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.page}>
      <Navigation />
      <Hero />
      <About />
      <Manifesto />
      <Career />
    </main>
  );
}
