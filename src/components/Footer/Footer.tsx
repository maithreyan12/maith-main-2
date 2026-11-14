import { AUTHOR } from "../../data/portfolio";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        {/* Left Column: Copyright */}
        <div className={styles.brandCol}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} <strong>{AUTHOR.name}</strong>. All rights reserved.
          </p>
        </div>

        {/* Right Column: Social Links */}
        <div className={styles.socials}>
          <a
            href={`mailto:${AUTHOR.email}`}
            aria-label="Email Maithreyan D"
            target="_blank"
            rel="noopener noreferrer"
            title="Send Email to Maithreyan D"
          >
            <img src="/assets/email.webp" alt="Email Maithreyan D" loading="lazy" decoding="async" />
          </a>
          <a
            href={AUTHOR.linkedin}
            aria-label="Maithreyan D LinkedIn Profile"
            target="_blank"
            rel="me noopener noreferrer"
            title="Maithreyan D LinkedIn Profile"
          >
            <img src="/assets/linkedin.webp" alt="Maithreyan D LinkedIn" loading="lazy" decoding="async" />
          </a>
          <a
            href={AUTHOR.github}
            aria-label="Maithreyan D GitHub Profile"
            target="_blank"
            rel="me noopener noreferrer"
            title="Maithreyan D GitHub Profile"
          >
            <img src="/assets/github.webp" alt="Maithreyan D GitHub" loading="lazy" decoding="async" />
          </a>
          <a
            href={AUTHOR.instagram}
            aria-label="Maithreyan D Instagram Profile"
            target="_blank"
            rel="me noopener noreferrer"
            title="Maithreyan D Instagram Profile"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={styles.svgIcon}
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
