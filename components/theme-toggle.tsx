"use client";

export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "evening" ? "day" : "evening";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  // CSS shows whichever label applies, so server and client markup match.
  return (
    <button type="button" className="theme" onClick={toggle}>
      <span className="to-evening"><span className="sr">Switch to </span>Evening</span>
      <span className="to-day"><span className="sr">Switch to </span>Day</span>
    </button>
  );
}
