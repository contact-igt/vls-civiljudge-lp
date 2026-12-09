import { site } from "../content/civil-judge";
import { Icon } from "./icons";
import styles from "./contact-rail.module.css";

const channels = [
  { icon: "phone", label: `Call ${site.phones[0].label}`, href: site.phones[0].href },
  { icon: "whatsapp", label: `WhatsApp ${site.phones[0].label}`, href: "https://wa.me/919500207811" },
  ...site.social.map(({ icon, label, href }) => ({ icon, label: `${site.name} on ${label}`, href })),
] as const;

export function ContactRail() {
  return (
    <nav className={styles.rail} aria-label="Contact and social links">
      {channels.map(({ icon, label, href }) => (
        <a key={icon} className={styles[icon]} href={href} aria-label={label}>
          <Icon name={icon} />
        </a>
      ))}
    </nav>
  );
}
