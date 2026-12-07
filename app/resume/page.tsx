import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/print-button";
import { education, profile, roles, skills } from "@/lib/resume";

export const metadata: Metadata = {
  title: "Résumé",
  description: "Résumé of Michael Cabrera, Senior AI Engineer.",
};

const bare = (url: string) => url.replace(/^https:\/\/(www\.)?/, "");

export default function Resume() {
  return (
    <main className="wrap cv">
      <div className="cv-bar">
        <Link href="/">Back to the site</Link>
        <PrintButton />
      </div>

      <header>
        <h1>{profile.name}</h1>
        <p className="cv-title">{profile.title}</p>
        <p className="cv-contact">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <span>{profile.location}</span>
          <a href={profile.linkedin}>{bare(profile.linkedin)}</a>
          <a href={profile.github}>{bare(profile.github)}</a>
        </p>
      </header>

      <section>
        <h2>Summary</h2>
        <div>{profile.summary.map((p) => <p key={p}>{p}</p>)}</div>
      </section>

      <section>
        <h2>Experience</h2>
        <div>
          {roles.map((r) => (
            <article key={r.company}>
              <div className="cv-role">
                <h3>{r.title}</h3>
                <p>{r.dates}</p>
              </div>
              <p className="cv-place">{r.company}, {r.place}</p>
              <ul>{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2>Education</h2>
        <article>
          <div className="cv-role">
            <h3>{education.degree}</h3>
            <p>{education.date}</p>
          </div>
          <p className="cv-place">{education.school}, {education.place}</p>
        </article>
      </section>

      <section>
        <h2>Skills</h2>
        <dl>
          {skills.map((s) => <div key={s.group}><dt>{s.group}</dt><dd>{s.items}</dd></div>)}
        </dl>
      </section>
    </main>
  );
}
