import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "../../content/civil-judge";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Thank You! | VLS Law Academy",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <main className={styles.page}>
      <div className={styles.panel}>
        <Image
          className={styles.logo}
          src="/images/brand/logo.png"
          alt={site.name}
          width={78}
          height={78}
        />
        <h1>Thank You!</h1>
        <p>Your enquiry has been submitted successfully. Our academic team will get in touch with you shortly.</p>
        <Link className="button" href="/">Back to Home</Link>
      </div>
    </main>
  );
}
