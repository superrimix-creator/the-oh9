"use client";

import { useEffect, useState } from "react";
import { Wordmark } from "./Wordmark";
import styles from "./Navigation.module.css";

const navigation = [
  { label: "ABOUT", href: "#about" },
  { label: "CAREER", href: "#career" },
  { label: "PHOTOS", href: "#photos" },
  { label: "MEDIA", href: "#media" },
  { label: "CONTACT", href: "#contact" },
];

export function Navigation() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`${styles.header} ${open ? styles.open : ""}`}>
      <a className={styles.brand} href="#top" aria-label="THE OH9 홈">
        <Wordmark light />
      </a>

      <button
        aria-controls="primary-navigation"
        aria-expanded={open}
        aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
        className={styles.toggle}
        onClick={() => setOpen((value) => !value)}
        type="button"
      >
        <span />
        <span />
      </button>

      <nav aria-label="주요 메뉴" id="primary-navigation">
        <ul className={styles.menu}>
          {navigation.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
