import { Container } from "@/components/layout/Container";
import { Wordmark } from "@/components/layout/Wordmark";
import styles from "./Contact.module.css";

const actionLinks = [
  { label: "INSTAGRAM", href: "https://www.instagram.com/", external: true },
  { label: "EMAIL", href: "mailto:contact@theoh9.com", external: false },
];

export function Contact() {
  return (
    <footer className={styles.contact} id="contact" aria-labelledby="contact-title">
      <Container>
        <div className={styles.main}>
          <h2 id="contact-title">CONTACT</h2>
          <a className={styles.email} href="mailto:contact@theoh9.com">
            contact@theoh9.com
          </a>
          <p>
            For media inquiries, commercial partnerships and business
            opportunities.
          </p>
          <div className={styles.actions}>
            {actionLinks.map((link) => (
              <a
                href={link.href}
                key={link.label}
                rel={link.external ? "noreferrer" : undefined}
                target={link.external ? "_blank" : undefined}
              >
                {link.label}
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>

        <div className={styles.footer}>
          <Wordmark light />
          <p>© {new Date().getFullYear()} THE OH9</p>
        </div>
      </Container>
    </footer>
  );
}
