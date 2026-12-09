import Image from "next/image";
import { ContactRail } from "../components/contact-rail";
import { Header } from "../components/site-chrome";
import { Footer, PhoneLinks } from "../components/footer";
import { EnquiryForm } from "../components/enquiry-form";
import { Icon } from "../components/icons";
import { TrainingGallery } from "../components/training-gallery";
import { Reveal } from "../components/reveal";
import { admission, closing, faqs, hero, mentors, programme, revision, site, teaching } from "../content/civil-judge";
import styles from "./page.module.css";

const stageIcons = ["write", "gavel", "people"] as const;
const revisionIcons = ["book", "write", "layers"] as const;

function BatchLink() {
  return <a className={`button ${styles.batchButton}`} href="#enquiry">{site.cta}<span aria-hidden="true">↗</span></a>;
}

export default function Home() {
  return (
    <>
      <a className="skipLink" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={`container ${styles.heroGrid}`}>
            <div className={styles.heroCopy}>
              <p className={`eyebrow ${styles.heroEyebrow}`}>{hero.eyebrow}</p>
              <h1 id="hero-title">{hero.title} <span>{hero.titleContinuation}</span></h1>
              <p className={styles.heroDescription}>{hero.description}</p>
              <div className={styles.heroActions}>
                <BatchLink />
                <a className={`button ${styles.secondary}`} href="#programme">{hero.secondary}<span aria-hidden="true">↓</span></a>
              </div>
            </div>
          </div>
          <div className={styles.heroPhoto}>
            <Image src="/images/gallery/classroom-7.webp" alt="An instructor discussing civil procedure with students at VLS Law Academy" fill sizes="(max-width: 800px) 100vw, 68vw" fetchPriority="high" loading="eager" />
          </div>
        </section>
        <ul className={`container ${styles.hours}`}>
          {programme.stages.map((stage) => (
            <li key={stage.name}>
              <Icon name={stage.name === "Viva Voce" ? "people" : "book"} />
              <span><strong>{stage.hours} hours</strong>{" "}<span>of {stage.name} preparation</span></span>
            </li>
          ))}
        </ul>

        <section className={styles.programme} id="programme" aria-labelledby="programme-title">
          <div className={`container section ${styles.programmeInner}`}>
            <h2 id="programme-title" data-reveal>{programme.title}</h2>
            <div className={styles.stageGrid}>
              {programme.stages.map((stage, index) => (
                <article className={styles.stage} key={stage.name} data-reveal>
                  <Icon name={stageIcons[index]} />
                  <div>
                    <h3>{stage.name} <span>|</span> <span className={styles.stageHours}>{stage.hours} hours</span></h3>
                    <p>{stage.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="how-youll-learn" aria-labelledby="teaching-title">
          <div className={`container section ${styles.teachingGrid}`}>
            <div className={styles.teachingIntro} data-reveal>
              <h2 id="teaching-title">{teaching.title}</h2>
              <p>{teaching.introduction}</p>
            </div>
            <div className={styles.teachingPhoto} data-reveal>
              <Image src="/images/brand/gavel.webp" alt="A gavel on a courtroom desk" fill sizes="(max-width: 700px) 88vw, (max-width: 1200px) 37vw, 455px" />
            </div>
            <div className={styles.example} data-reveal>
              <blockquote>{teaching.question}</blockquote>
              <ol>{teaching.steps.map(({ title, description }) => (
                <li key={title}><h3>{title}</h3><p>{description}</p></li>
              ))}</ol>
            </div>
          </div>
        </section>

        <section className={styles.revision} aria-labelledby="revision-title">
          <div className={`container section ${styles.revisionGrid}`}>
            <h2 id="revision-title" data-reveal>{revision.title}</h2>
            <div className={styles.revisionPhoto} data-reveal>
              <Image src="/images/gallery/session-9235.webp" alt="VLS Law Academy students working on class material" fill sizes="(max-width: 700px) 86vw, (max-width: 1300px) 44vw, 570px" />
            </div>
            <div className={styles.topics}>
              {revision.topics.map(({ title, description }, index) => (
                <article className={styles.topic} data-reveal key={title}>
                  <Icon name={revisionIcons[index]} />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <TrainingGallery />

        <section className={`container section ${styles.mentors}`} id="mentors" aria-labelledby="mentors-title">
          <h2 id="mentors-title" data-reveal>{mentors.title}</h2>
          <div className={styles.mentorGrid}>
            {mentors.people.map(({ name, portrait, bio }) => (
              <article className={styles.mentor} data-reveal key={name}>
                <div className={styles.mentorPhoto}>
                  <Image src={portrait} alt={name} fill sizes="(max-width: 380px) 55vw, (max-width: 820px) 36vw, (max-width: 959px) 20vw, (max-width: 1380px) 22vw, 300px" />
                </div>
                <div className={styles.mentorBio}><h3>{name}</h3><p>{bio}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.faq} id="faqs" aria-labelledby="faq-title">
          <div className={`container section ${styles.faqGrid}`}>
            <h2 id="faq-title" data-reveal>Frequently asked questions</h2>
            <div className={styles.faqList} data-reveal>
              {faqs.map(({ question, answer }) => (
                <details key={question} className={styles.faqItem}>
                  <summary>{question}<span aria-hidden="true" /></summary>
                  <div><p>{answer}</p></div>
                </details>
              ))}
            </div>
            <aside className={styles.closing} aria-labelledby="closing-title" data-reveal>
              <h2 id="closing-title">{closing.title}</h2>
              <p>{closing.description}</p>
              <BatchLink />
              <p className={styles.callLine}>Prefer to call? <PhoneLinks /></p>
            </aside>
          </div>
        </section>

        <section className={styles.enquiry} aria-labelledby="admission-title">
          <div className={`container section ${styles.admissionGrid}`}>
            <div className={styles.admissionIntro} data-reveal>
              <div className={styles.admissionCopy}>
                <p className="eyebrow">{admission.eyebrow}</p>
                <h2 id="admission-title">
                  {admission.titlePrefix}{" "}
                  <span className={styles.admissionHighlight}>{admission.titleHighlight}</span>
                </h2>
                <p className={styles.admissionDescription}>{admission.description}</p>
              </div>
              <div className={styles.admissionPhoto}>
                <Image
                  src="/images/gallery/session-9237.webp"
                  alt="A VLS Law Academy instructor leading a classroom discussion with aspirants"
                  fill
                  sizes="(max-width: 959px) 88vw, (max-width: 1350px) 42vw, 550px"
                />
              </div>
              <ul className={styles.admissionHighlights} aria-label="Civil Judge programme highlights">
                {admission.highlights.map((item) => (
                  <li key={item}><span>{item}</span></li>
                ))}
              </ul>
            </div>
            <EnquiryForm />
          </div>
        </section>
      </main>
      <Footer />
      <ContactRail />
      <Reveal />
    </>
  );
}
