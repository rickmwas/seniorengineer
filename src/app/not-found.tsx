import Link from "next/link";

export default function NotFound() {
  return (
    <section
      className="container"
      style={{ paddingBlock: "var(--space-20)" }}
    >
      <p className="mono-label">404</p>
      <h1
        style={{
          fontSize: "var(--text-h1)",
          lineHeight: "var(--leading-tight)",
          marginTop: "var(--space-3)",
          maxWidth: "36rem",
        }}
      >
        Page not found.
      </h1>
      <p
        style={{
          marginTop: "var(--space-4)",
          maxWidth: "var(--reading-max)",
          color: "var(--color-text-muted)",
        }}
      >
        This route is not available yet or the URL may be incorrect.
      </p>
      <div
        style={{
          display: "flex",
          gap: "var(--space-6)",
          marginTop: "var(--space-6)",
          fontSize: "var(--text-supporting)",
        }}
      >
        <Link href="/">Return home</Link>
        <Link href="/work/totoafya">View TotoAfya case study</Link>
      </div>
    </section>
  );
}
