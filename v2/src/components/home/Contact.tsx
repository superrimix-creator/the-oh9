import { Container } from "@/components/layout/Container";
import { SectionTitle } from "@/components/layout/SectionTitle";
import { Wordmark } from "@/components/layout/Wordmark";
import styles from "./Contact.module.css";

const socialLinks = [
  { label: "INSTAGRAM", href: "https://www.instagram.com/", external: true },
  { label: "EMAIL", href: "mailto:contact@theoh9.com", external: false },
];

export function Contact() {
  return (
    <footer className={styles.contact} id="contact" aria-labelledby="contact-title">
      <Container>
        <SectionTitle className={styles.label} number="06" muted>
          CONTACT
        </SectionTitle>

        <div className={styles.main}>
          <h2 id="contact-title">CONTACT</h2>
          <p>
            For media inquiries,
            <br />
            commercial partnerships
            <br />
            and business opportunities.
          </p>
        </div>

        <div className={styles.links}>
          <a className={styles.email} href="mailto:contact@theoh9.com">
            contact@theoh9.com
          </a>
          <div className={styles.socials}>
            {socialLinks.map((link) => (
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
