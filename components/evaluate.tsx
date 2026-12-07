"use client";

import { useState } from "react";

type Answer = { code?: string; text: string };
type Sample = {
  name: string;
  from: string;
  prompt: string;
  rule?: string;
  a: Answer;
  b: Answer;
  verdict: string;
  notes: [string, string][];
};

const samples: Sample[] = [
  {
    name: "Code",
    from: "Prompt",
    prompt: "Write a Python function that removes duplicates from a list and keeps the original order.",
    a: {
      code: `def dedupe(items):\n    """Remove duplicates, keep order."""\n    return list(set(items))`,
      text: "This is the fastest, most Pythonic approach. Sets drop duplicates automatically, and since Python 3.7 they remember insertion order too.",
    },
    b: {
      code: `def dedupe(items):\n    return list(dict.fromkeys(items))`,
      text: "Dictionary keys are unique and keep insertion order (Python 3.7+). The items must be hashable, so this won’t work on a list of lists.",
    },
    verdict: "B is better. A sounds surer, but it’s wrong.",
    notes: [
      ["Correctness", "A fails the task. Sets don’t keep order, so the result can come back shuffled."],
      ["Accuracy", "A’s claim about Python 3.7 is false. That guarantee covers dictionaries, not sets."],
      ["Completeness", "B says where it stops working, which saves the reader a bug."],
    ],
  },
  {
    name: "Customer reply",
    from: "Customer",
    prompt: "You charged me twice this month. I’ve emailed two times already and nobody answers. Fix this.",
    rule: "Duplicate charges go to the billing team, who reply within one business day.",
    a: {
      text: "I’m so sorry about that! I completely understand how frustrating this must be. Good news: I’ve refunded the second charge and you’ll see it in your account today. Is there anything else I can help with?",
    },
    b: {
      text: "You’re right to be annoyed. Two emails should have had a reply. I’ve sent the duplicate charge to our billing team, and they’ll answer you within one business day. If they don’t, reply here and I’ll chase it.",
    },
    verdict: "B is better. A is warm, but it makes a promise it can’t keep.",
    notes: [
      ["Follows policy", "A issues a refund that only billing can approve."],
      ["Grounding", "Nothing in the policy says “today”. A invented the date."],
      ["Empathy", "B answers the real complaint, the ignored emails. A’s apology would fit any ticket."],
    ],
  },
];

export function Evaluate() {
  const [current, setCurrent] = useState(0);
  const [picks, setPicks] = useState<Record<number, "A" | "B">>({});
  const s = samples[current];
  const pick = picks[current];

  return (
    <div className="judge">
      <div className="pills" role="group" aria-label="Sample">
        {samples.map((x, i) => (
          <button key={x.name} type="button" className="pill" aria-pressed={i === current} onClick={() => setCurrent(i)}>
            {x.name}
          </button>
        ))}
      </div>

      <div className="prompt">
        <p><b>{s.from}</b> {s.prompt}</p>
        {s.rule && <p><b>Policy</b> {s.rule}</p>}
      </div>

      <div className="answers">
        {(["A", "B"] as const).map((k) => {
          const answer = k === "A" ? s.a : s.b;
          return (
            <article key={k} className="answer" data-state={pick ? (k === "B" ? "best" : "rest") : undefined}>
              <h3>Answer {k}</h3>
              {answer.code && <pre tabIndex={0} aria-label={`Code in answer ${k}`}><code>{answer.code}</code></pre>}
              <p>{answer.text}</p>
              <button type="button" className="btn" aria-pressed={pick === k} onClick={() => setPicks({ ...picks, [current]: k })}>
                {pick === k ? "Your pick" : `${k} is better`}
              </button>
            </article>
          );
        })}
      </div>

      <div aria-live="polite">
        {pick && (
          <div className="verdict">
            <p className="verdict-line">{pick === "B" ? "We agree. " : "I’d disagree. "}{s.verdict}</p>
            <dl>
              {s.notes.map(([term, note]) => (
                <div key={term}><dt>{term}</dt><dd>{note}</dd></div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </div>
  );
}
