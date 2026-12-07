"use client";

import { useMemo, useState } from "react";
import { highlight, search, tokenize } from "@/lib/search";
import { profile } from "@/lib/resume";

const suggestions = [
  "Have you built RAG systems?",
  "Which databases do you know?",
  "How good is your customer support?",
  "Where did you study?",
];

export function Ask() {
  const [q, setQ] = useState("");
  const hits = useMemo(() => search(q), [q]);
  const asked = tokenize(q).length > 0;

  return (
    <div className="ask">
      <form role="search" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="q" className="sr">Your question</label>
        <input id="q" type="text" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Do you work with Python?" autoComplete="off" enterKeyHint="search" maxLength={160} />
        {q && <button type="button" className="clear" onClick={() => setQ("")}>Clear</button>}
      </form>

      <div className="pills" role="group" aria-label="Example questions">
        {suggestions.map((s) => (
          <button key={s} type="button" className="pill" aria-pressed={q === s} onClick={() => setQ(s)}>{s}</button>
        ))}
      </div>

      <div aria-live="polite">
        {hits.length > 0 && (
          <ul className="hits">
            {hits.map((h) => (
              <li key={h.source + h.text}>
                <p>{highlight(h.text, q).map((x, i) => (x.hit ? <mark key={i}>{x.part}</mark> : x.part))}</p>
                <small>{h.source}</small>
              </li>
            ))}
          </ul>
        )}
        {asked && hits.length === 0 && (
          <p className="none">
            My résumé doesn’t mention that. Try a tool or a company name, or <a href={`mailto:${profile.email}`}>email me</a>.
          </p>
        )}
      </div>
    </div>
  );
}
