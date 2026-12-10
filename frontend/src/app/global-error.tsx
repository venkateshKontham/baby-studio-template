"use client";

/** Last-resort boundary for errors in the root layout. Renders its own <html>, so it avoids app CSS dependencies. */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en-IN">
      <body
        style={{
          fontFamily: "system-ui, sans-serif",
          display: "grid",
          placeItems: "center",
          minHeight: "100dvh",
          margin: 0,
        }}
      >
        <main style={{ textAlign: "center", padding: 24 }}>
          <h1 style={{ fontSize: 28 }}>Something went wrong</h1>
          <p>Please try again in a moment.</p>
          <button
            type="button"
            onClick={reset}
            style={{ padding: "10px 20px", borderRadius: 999, border: "1px solid #999" }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
