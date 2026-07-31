import { Wordmark } from "./Wordmark";
import styles from "./Navigation.module.css";

const navigation = [
  { label: "ABOUT", href: "#about" },
  { label: "CAREER", href: "#career" },
  { label: "EDITORIAL", href: "#gallery" },
  { label: "STORIES", href: "#stories" },
  { label: "CONTACT", href: "#contact" },
];

export function Navigation() {
  return (
    <header className={styles.header}>
      <a className={styles.brand} href="#top" aria-label="THE OH9 홈">
        <Wordmark light />
      </a>

      <nav aria-label="주요 메뉴">
        <ul className={styles.menu}>
          {navigation.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
