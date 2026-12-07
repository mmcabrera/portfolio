import { education, profile, roles, skills } from "./resume";

// A small BM25 search over résumé lines. No model, no network.

type Doc = { text: string; source: string; keywords: string };
export type Hit = { text: string; source: string };

const docs: Doc[] = [
  ...profile.summary.map((text) => ({ text, source: "Summary", keywords: "about who" })),
  ...roles.flatMap((r) =>
    r.points.map((text) => ({
      text,
      source: `${r.title}, ${r.company}`,
      keywords: `${r.company} ${r.title} ${r.keywords ?? ""}`,
    })),
  ),
  ...skills.map((s) => ({
    text: s.items,
    source: `Skills: ${s.group}`,
    keywords: `${s.group} skills ${s.keywords ?? ""}`,
  })),
  {
    text: `${education.degree}, ${education.school}, ${education.place}, ${education.date}`,
    source: "Education",
    keywords: "education school college degree study studied graduate graduated education school study",
  },
  {
    text: `Email ${profile.email}, or find me on LinkedIn and GitHub.`,
    source: "Contact",
    keywords: "contact hire reach email contact hire talk interview available",
  },
  {
    text: `Based in ${profile.location}. Current role is remote.`,
    source: "Location",
    keywords: "where live located location remote office relocate city based",
  },
];

const STOP = new Set(
  "a an and or of in on at for to with is are was were be been do does did you your i me my he his him she her they their it this that have has had what which when who how much many any can could would know use used using work worked working experience michael cabrera tell about some there from by as the s got get ever so far good built build systems".split(" "),
);

function stem(t: string) {
  if (t.length > 4) return t.replace(/ies$/, "y").replace(/(ing|ed|es|s)$/, "");
  if (t.length === 4) return t.replace(/s$/, "");
  return t;
}

export function tokenize(s: string) {
  return (s.toLowerCase().match(/[a-z0-9][a-z0-9#+]*/g) ?? []).filter((t) => !STOP.has(t)).map(stem);
}

const index = docs.map((d) => {
  const tokens = [...tokenize(d.text), ...tokenize(d.keywords)];
  return { doc: d, tokens };
});
const avgLen = index.reduce((n, d) => n + d.tokens.length, 0) / index.length;

const matches = (token: string, q: string) =>
  token === q ? 1 : q.length >= 4 && token.startsWith(q) ? 0.7 : 0;

export function search(query: string, limit = 4): Hit[] {
  const terms = [...new Set(tokenize(query))];
  if (!terms.length) return [];

  const scores = index.map(() => 0);
  for (const q of terms) {
    const tf = index.map((d) => d.tokens.reduce((n, t) => n + matches(t, q), 0));
    const df = tf.filter((n) => n > 0).length;
    if (!df) continue;
    const idf = Math.log(1 + (index.length - df + 0.5) / (df + 0.5));
    tf.forEach((n, i) => {
      if (!n) return;
      const norm = 1.2 * (0.4 + (0.6 * index[i].tokens.length) / avgLen);
      scores[i] += (idf * n * 2.2) / (n + norm);
    });
  }

  const ranked = index
    .map((d, i) => ({ doc: d.doc, score: scores[i] }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);
  const floor = (ranked[0]?.score ?? 0) * 0.4;
  return ranked
    .filter((r) => r.score >= floor)
    .slice(0, limit)
    .map(({ doc }) => ({ text: doc.text, source: doc.source }));
}

/** Splits text into plain and matched runs so the UI can mark what was found. */
export function highlight(text: string, query: string) {
  const terms = tokenize(query);
  return text.split(/([A-Za-z0-9][A-Za-z0-9#+]*)/).map((part) => {
    const [t] = tokenize(part);
    return { part, hit: !!t && terms.some((q) => matches(t, q) > 0) };
  });
}
