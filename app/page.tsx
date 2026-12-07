import Link from "next/link";
import { Ask } from "@/components/ask";
import { CopyEmail } from "@/components/copy-email";
import { Evaluate } from "@/components/evaluate";
import { Header } from "@/components/header";
import { Silk } from "@/components/silk";
import { Swatch } from "@/components/swatch";
import { education, profile, roles, skills, work, type Work } from "@/lib/resume";

function Plate({ item, seed, lead }: { item: Work; seed: number; lead?: boolean }) {
  return (
    <article className={lead ? "piece lead" : "piece"}>
      <div className={`plate ${item.tone}`}>
        <Swatch tone={item.tone} seed={seed} scale={lead ? 1.1 : 1.35} />
        <p className="figure">{item.figure}</p>
        <p className="caption">{item.caption}</p>
      </div>
      <div className="piece-text">
        <div>
          <h3>{item.title}</h3>
          <p className="where">{item.company}</p>
        </div>
        <div className="piece-body">
          {item.body.map((p) => <p key={p}>{p}</p>)}
          <p className="tools">{item.tools}</p>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  const [first, ...rest] = work;

  return (
    <>
      <a href="#work" className="skip">Skip to work</a>
      <Header />
      <main id="top">
        <section className="hero">
          <Silk />
          <div className="wrap hero-in">
            <h1><span>Michael </span><span>Cabrera</span></h1>
            <div className="hero-foot">
              <p>Senior AI engineer. I build LLM agents, test them until they hold up, and know the job of the person answering the customer.</p>
              <div className="actions">
                <a href="#contact" className="btn solid">Get in touch</a>
                <Link href="/resume" className="btn">View résumé</Link>
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="wrap block">
          <h2>Selected work</h2>
          <Plate item={first} seed={1.2} lead />
          <div className="pieces">
            {rest.map((item, i) => <Plate key={item.title} item={item} seed={2.1 + i * 1.37} />)}
          </div>
        </section>

        <section id="evaluation" className="band">
          <div className="wrap block">
            <div className="head">
              <h2>Which answer is better?</h2>
              <p>I evaluate AI-written code and replies: find the errors, check the claims, score them against a rubric. Here are two samples to try.</p>
            </div>
            <Evaluate />
          </div>
        </section>

        <section id="ask" className="wrap block">
          <div className="head">
            <h2>Ask my résumé</h2>
            <p>Type a question to find the lines that answer it. It runs in your browser and only quotes what’s written, so it can’t make anything up.</p>
          </div>
          <Ask />
        </section>

        <section id="experience" className="wrap block ruled">
          <div className="head">
            <h2>Experience</h2>
            <p><Link href="/resume">Read the full résumé</Link></p>
          </div>
          <ol className="roles">
            {roles.map((r) => (
              <li key={r.company}>
                <h3>{r.title}</h3>
                <p>{r.company}<br /><span>{r.place}</span></p>
                <p className="dates">{r.dates}</p>
              </li>
            ))}
            <li>
              <h3>{education.degree}</h3>
              <p>{education.school}<br /><span>{education.place}</span></p>
              <p className="dates">{education.date}</p>
            </li>
          </ol>
        </section>

        <section id="skills" className="wrap block ruled">
          <h2>Skills</h2>
          <dl className="skills">
            {skills.map((s) => (
              <div key={s.group}><dt>{s.group}</dt><dd>{s.items}</dd></div>
            ))}
          </dl>
        </section>

        <section id="contact" className="contact lilac">
          <Swatch tone="lilac" seed={5.3} scale={1.6} />
          <div className="wrap contact-in">
            <h2>Let’s talk</h2>
            <p>I work remotely from {profile.location}. Email is the best way to reach me.</p>
            <a className="email" href={`mailto:${profile.email}`}>{profile.email}</a>
            <div className="actions">
              <CopyEmail email={profile.email} />
              <a className="btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
