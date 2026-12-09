import Image from "next/image";
import { site } from "../content/civil-judge";
import { Icon } from "./icons";
import styles from "./site-chrome.module.css";

export function PhoneLinks() {
  return (
    <>
      <a href={site.phones[0].href}>{site.phones[0].label}</a>
      {" or "}
      <a href={site.phones[1].href}>{site.phones[1].label}</a>
    </>
  );
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerInner}`}>
        <section className={styles.footerBrand} aria-label="Academy">
          <Image src="/images/brand/logo.png" alt="" width={78} height={78} />
          <h2>{site.name}</h2>
        </section>
        <nav aria-labelledby="footer-explore">
          <h2 id="footer-explore">Explore</h2>
          <ul>{site.footer.map(({ label, href }) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
        </nav>
        <nav aria-labelledby="footer-social">
          <h2 id="footer-social">Follow us on</h2>
          <ul className={styles.footerSocial}>
            {site.social.map(({ icon, label, href }) => <li key={icon}><a href={href}><Icon name={icon} />{label}</a></li>)}
          </ul>
        </nav>
        <section aria-labelledby="footer-contact">
          <h2 id="footer-contact">Contact Us</h2>
          <address className={styles.footerContact}>
            <div><Icon name="location" /><span>{site.address}</span></div>
            <div><Icon name="phone" /><ul>{site.phones.map(({ label, href }) => <li key={href}><a href={href}>{label}</a></li>)}</ul></div>
          </address>
        </section>
      </div>
      <div className={`container ${styles.footerBottom}`}>
        <p>{site.copyright}</p>
        <nav className={styles.footerLegal} aria-label="Legal">
          <a href={site.terms}>Terms</a>
          <a href={site.privacy}>Privacy Policy</a>
        </nav>
      </div>
    </footer>
  );
}
