import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap lost">
      <h1>This page doesn’t exist</h1>
      <p>The link may be old or mistyped.</p>
      <Link href="/" className="btn">Go to the home page</Link>
    </main>
  );
}
